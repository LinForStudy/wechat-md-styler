# 轻松排

一个纯前端、无 token、可开源部署的公众号 Markdown 排版工具。适合作为免费开源小工具，分享给公众号作者和 Markdown 写作者直接使用。

> 在线体验地址：发布到 GitHub Pages 后补充。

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

## 设计原则

第一版不接 AI，不做登录，不做后端。目标是让普通公众号作者点开即可使用，把 Markdown 快速变成适合微信公众平台的富文本排版。
