async function translate(text, from, to, options) {
    const { config, utils } = options;
    const { tauriFetch: fetch } = utils;
    
    // 获取配置，如果没有选择模型，默认使用 qwen-mt-flash
    let { apiKey, model = "qwen-mt-flash" } = config;
    
    if (!apiKey) {
        throw "请先在设置中配置 DashScope API Key";
    }

    // 阿里云百炼兼容 OpenAI 的接口地址
    const requestPath = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
    
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
    };
    
    // 构建请求体
    // 注意：根据 Qwen MT 的要求，翻译指令不在 system prompt 中，
    // 而是通过 translation_options 参数传递源语言和目标语言。
    const body = {
        model: model,
        messages: [
            {
                "role": "user",
                "content": text
            }
        ],
        // 专门针对 Qwen MT 模型的翻译配置
        translation_options: {
            "source_lang": from, // 对应 info.json 中映射后的代码
            "target_lang": to    // 对应 info.json 中映射后的代码
        },
        // 其他参数可按需调整，翻译任务通常不需要太高的随机性
        temperature: 0.1,
        top_p: 0.8
    };
    
    // 发送请求
    let res = await fetch(requestPath, {
        method: 'POST',
        url: requestPath,
        headers: headers,
        body: {
            type: "Json",
            payload: body
        }
    });
    
    // 处理结果
    if (res.ok) {
        let result = res.data;
        // 检查返回结构是否符合预期
        if (result.choices && result.choices.length > 0 && result.choices[0].message) {
            return result.choices[0].message.content.trim();
        } else {
             // 某些错误情况下虽然 HTTP 200，但 API 可能返回错误信息
            throw `API Response Format Error: ${JSON.stringify(result)}`;
        }
    } else {
        // 抛出详细错误信息，方便调试
        throw `Http Request Error\nHttp Status: ${res.status}\nResponse: ${JSON.stringify(res.data)}`;
    }
}