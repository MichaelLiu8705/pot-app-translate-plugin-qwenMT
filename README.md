## 千问 QWEN-MT 翻译模型插件 version1.0
本项目是多功能软件pot-app的非官方翻译插件，源项目地址：[pot-app---github](https://github.com/pot-app/pot-desktop)
### 主要功能

- 支持QWEN专用的翻译模型`QWEN-MT-PLUS`/`QWEN-MT-FLASH`/`QWEN-MT-TURBO`
- 支持96种语言翻译
- 翻译流畅，价格便宜
- 配置简单

### 安装方法

1. 下载最新的.potext文件
1. 在pot-app中导入插件
1. 配置API密钥即可使用

### 使用须知

- 请在百联模型控制台申请秘钥并且充值后使用，本插件不收费，但由API服务造成的费用损失请自行承担
- API地址：[百炼大模型-阿里](https://bailian.console.aliyun.com/)  

- mt翻译模型存在以下限制，因此和普通的QWEN模型存在不兼容的问题，使用QWEN-PLUS等模型可能不适配本插件，请自行修改源文件
  - **仅支持单轮翻译**：模型专为翻译任务设计，不支持多轮对话。
  - **不支持设置 System Message**：不支持通过 `system` 角色的消息来设定全局行为。翻译配置通过 `translation_options` 中定义。


