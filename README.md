# 从铁中到贸大

写给沈阳铁路实验中学学弟学妹的对外经济贸易大学指南：学校介绍、培养特色、校园风光、毕业去向，以及 2026 年辽宁录取数据。

**在线访问：<https://ryanruan0817.github.io/tiezhong-to-uibe/>**

纯静态单页网站，无构建步骤、无外部框架依赖，直接打开 `index.html` 即可预览。

## 本地预览

```bash
# 在项目目录下启动任意静态服务器即可，例如：
python3 -m http.server 8787
# 然后打开 http://127.0.0.1:8787/
```

也可以直接用浏览器打开 `index.html`。

## 目录结构

```
index.html                 页面结构、全部文案
assets/css/style.css       蓝白主题、响应式样式
assets/js/content.js       数据（辽宁投档分、近三年分数），改分数只改这里
assets/js/main.js          交互（导航、滚动动画、录取表筛选/搜索、近三年卡片）
assets/img/                校园图片（webp）与微信二维码
.nojekyll                  让 GitHub Pages 不做 Jekyll 处理
```

## 如何更新内容

- **改分数 / 专业 / 往年数据**：编辑 `assets/js/content.js`，字段含义见文件内注释。
- **改文案 / 新增 FAQ**：编辑 `index.html`。
- **换二维码**：用同名图片覆盖 `assets/img/wechat-qr.png`（建议正方形、白底）。
- **换主题色**：修改 `assets/css/style.css` 顶部的 CSS 变量（`--blue-*`）。
- **改联系微信号**：搜索 `Ryanruan0817` 替换即可。

## 数据与素材来源

- 录取分数：辽宁招生考试之窗 2026 年辽宁省普通类本科批投档最低分（官方发布）
- 学校信息：对外经济贸易大学本科招生网、招生章程、2026 年招生政策发布
- 校园图片：对外经济贸易大学官网「影像贸大」，仅用于个人非官方经验分享
- 铁中信息：沈阳铁路实验中学中招简章

本站为 2026 届铁中毕业生个人制作，非对外经济贸易大学或沈阳铁路实验中学官方站点。所有招生政策与分数请以官方发布为准。

## 部署（GitHub Pages）

仓库推送到 GitHub 后，在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存后等待约 1 分钟即可通过 <https://ryanruan0817.github.io/tiezhong-to-uibe/> 访问。
