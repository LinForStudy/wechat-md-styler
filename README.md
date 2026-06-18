# 轻松排
一个纯前端、无 token、可开源部署的公众号 Markdown 排版工具。适合作为免费开源小工具，分享给公众号作者和 Markdown 写作者直接使用。

[![Live demo](https://img.shields.io/badge/Live%20Demo-Open-blue)](https://developerlin.github.io/)

> 在线体验地址： https://developerlin.github.io/ （已发布到你的 GitHub Pages 仓库）

## 功能

- Markdown 实时转公众号富文本
- 七套主题：微信清爽风、技术极简风、杂志卡片风、墨色札记风、蓝图说明风、暖色专栏风、重点卡片风
- 支持标题、加粗、引用、列表、分割线、代码块、链接、图片、表格
- 预览区可直接微调文字
- 一键复制富文本，粘贴到微信公众号后台
- 导出 HTML
- 内容默认只在浏览器本地处理，不上传服务器，不需要 AI API Key

## 本地运行

```bash
npm install
npm run dev
```

## 打包部署

```bash
npm run build
```

生成的 `dist/` 可以部署到 GitHub Pages、Gitee Pages、Vercel、Netlify 或任意静态站点服务。

## GitHub Pages 部署

1. 将项目推送到 GitHub 仓库 `wechat-md-styler`。
2. 在仓库 Settings → Pages 中选择 GitHub Actions 或 `gh-pages` 分支发布。
3. 如果使用 GitHub Actions，可在后续添加自动构建工作流，将 `npm run build` 生成的 `dist/` 发布出去。

## GitHub MCP 配置

项目已内置 VS Code 项目级 MCP 配置：`.vscode/mcp.json`。

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}
```

使用步骤：

1. 使用 VS Code 1.101 或更新版本，并安装 GitHub Copilot 插件。
2. 打开命令面板，执行 `MCP: List Servers`。
3. 找到 `github` 并启动，按提示跳转浏览器完成 GitHub OAuth 授权。
4. 授权完成后，将 Copilot Chat 切换到 Agent 模式，即可调用 GitHub MCP 工具。

## 设计原则

第一版不接 AI，不做登录，不做后端。目标是让普通公众号作者点开即可使用，把 Markdown 快速变成适合微信公众平台的富文本排版。
