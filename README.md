# AI 聊天助手（网页版）

一个纯前端的 AI 聊天网页，单文件实现，无任何构建依赖，直接双击 `index.html` 就能用。

## 功能

- 流式输出，像打字一样逐字显示回复
- 多轮对话，自动记住上下文，可随时「新对话」清空
- 支持任何 OpenAI 兼容接口（DeepSeek、OpenAI、通义千问、Kimi、硅基流动等）
- API Key 只保存在浏览器本地（localStorage），不会上传到任何服务器
- 自动跟随系统的深色 / 浅色模式
- 移动端自适应

## 使用方法

1. 用浏览器打开 `index.html`
2. 首次打开会自动弹出设置窗口，填入：
   - **API Key**：你的密钥（比如从 [DeepSeek 开放平台](https://platform.deepseek.com) 获取）
   - **接口地址**：保持默认 `https://api.deepseek.com/v1` 即可
   - **模型**：保持默认 `deepseek-chat` 即可
3. 开始聊天

## 切换其他服务商

在设置里改成对应的地址和模型即可：

| 服务商 | 接口地址 | 模型示例 |
| --- | --- | --- |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o-mini` |
| 通义千问 | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen-plus` |
| 月之暗面 Kimi | `https://api.moonshot.cn/v1` | `moonshot-v1-8k` |
| 硅基流动 | `https://api.siliconflow.cn/v1` | `deepseek-ai/DeepSeek-V3` |

## 注意

页面会直接从浏览器请求大模型接口。如果遇到跨域（CORS）报错，说明该服务商不允许浏览器直连，可以改用服务商提供的代理地址，或使用本项目配套的 `ai-chatbot` 命令行工具。
