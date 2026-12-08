# Wheel of Fruits — 技术支持网站

英文静态技术支持页面，原生 HTML/CSS，无外部 CDN、无 JavaScript、无后端依赖。

## 文件结构

- `index.html`：技术支持首页、游戏截图、FAQ、联系支持。
- `style.css`：响应式页面、复古果园风格。
- `assets/lobby.webp`、`assets/gameplay.webp`：用户提供的原始游戏截图。
- `assets/mark.svg`、`assets/sprig.svg`：网页标识和植物装饰（独立 SVG 矢量资源）。
- `.nojekyll`：GitHub Pages 静态资源处理设置。

## 本地预览

解压后直接双击 `index.html`，或在目录运行 `python -m http.server 8000`，打开 http://localhost:8000。

## GitHub Pages 部署

1. 将本目录中的文件（而非外层目录）上传到用于支持网站的 GitHub 仓库根目录，提交到 `main` 分支。
2. 在仓库 Settings → Pages 中，选择 Deploy from a branch → main → / (root)，保存。
3. 部署成功后，使用 GitHub Pages 给出的实际 URL。
4. 在 App Store Connect 对应应用版本的 Support URL（技术支持网址）填写部署后的 HTTPS 地址。

联系邮箱为 support@wheeloffruits.com；按钮通过 mailto 打开用户邮件客户端。网站不包含表单后端、统计脚本、Cookie 或额外数据收集代码。请在上架前确认邮箱可以正常收件，以及 FAQ 中的游戏规则与实际版本一致。未提供隐私政策或开发者法定名称，因此没有编造这些内容；如果需要 Privacy Policy URL，应另行提供真实隐私政策。
