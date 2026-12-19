# 亏本机场推荐（kuibenjichang.mom）纯静态站点说明

本项目采用 **纯 HTML + 原生 CSS**（辅以极简原生 JS 实现移动端菜单与离线/在线可用的站内搜索）构建，不依赖任何构建工具或外部前端框架。

全站所有 CSS、JS、图片及站内跳转链接均严格使用**标准相对路径**（如 `css/style.css`、`../css/style.css`、`brands/xingyun-cloud.html`、`../index.html`），不使用以 `/` 开头的根绝对路径，**既可直接在本地双击 `index.html`（`file://` 协议）浏览，也可直接上传部署到 `https://kuibenjichang.mom`**。

## 目录结构

```text
├── index.html                    # 首页
├── 404.html                      # 404 页面
├── robots.txt                    # 搜索引擎抓取规则
├── sitemap.xml                   # XML 站点地图
├── favicon.svg                   # 站点图标
├── css/
│   └── style.css                 # 原生响应式样式表
├── js/
│   ├── main.js                   # 移动端导航折叠交互
│   ├── search-data.js            # 站内搜索静态数据（兼容 file:// 与 https://）
│   └── search.js                 # 站内搜索逻辑
├── images/                       # 本地轻量 SVG 配图
├── brands/                       # 机场品牌栏目及品牌详情页
├── recommendations/              # 机场推荐专题页
├── rankings/                     # 机场排行对照页
├── reviews/                      # 机场测评栏目页
├── knowledge/                    # 知识库栏目页
├── tutorials/                    # 使用教程栏目页
├── blog/                         # 博客文章归档（含分页）与全部文章详情页
├── tags/                         # 全站标签索引页
├── search/                       # 站内搜索页
├── about/                        # 关于页面
├── contact/                      # 联系页面
├── privacy/                      # 隐私说明页面
└── templates/                    # 可复制的纯 HTML 品牌/文章模板
    ├── brand-template.html
    └── article-template.html
```

## 页面与访问路径清单

| 栏目 / 页面 | 相对路径 | 线上地址 |
| :--- | :--- | :--- |
| 首页 | `index.html` | `https://kuibenjichang.mom/` |
| 机场品牌列表 | `brands/index.html` | `https://kuibenjichang.mom/brands/index.html` |
| 机场品牌详情 | `brands/<slug>.html` | `https://kuibenjichang.mom/brands/<slug>.html` |
| 机场推荐 | `recommendations/index.html` | `https://kuibenjichang.mom/recommendations/index.html` |
| 机场排行 | `rankings/index.html` | `https://kuibenjichang.mom/rankings/index.html` |
| 机场测评 | `reviews/index.html` | `https://kuibenjichang.mom/reviews/index.html` |
| 知识库 | `knowledge/index.html` | `https://kuibenjichang.mom/knowledge/index.html` |
| 使用教程 | `tutorials/index.html` | `https://kuibenjichang.mom/tutorials/index.html` |
| 博客文章（含分页） | `blog/index.html`、`blog/page-2.html` | `https://kuibenjichang.mom/blog/index.html` |
| 文章详情 | `blog/<slug>.html` | `https://kuibenjichang.mom/blog/<slug>.html` |
| 标签索引 | `tags/index.html` | `https://kuibenjichang.mom/tags/index.html` |
| 站内搜索 | `search/index.html` | `https://kuibenjichang.mom/search/index.html` |
| 关于页面 | `about/index.html` | `https://kuibenjichang.mom/about/index.html` |
| 联系页面 | `contact/index.html` | `https://kuibenjichang.mom/contact/index.html` |
| 隐私说明 | `privacy/index.html` | `https://kuibenjichang.mom/privacy/index.html` |
| 404 页面 | `404.html` | `https://kuibenjichang.mom/404.html` |

## 本地预览与上线部署

- **本地双击预览**：直接双击根目录 `index.html` 即可在浏览器中通过 `file://` 协议完整打开全站，所有样式、图片、导航与站内搜索均可正常使用。
- **本地 HTTP 预览（可选）**：在目录中执行 `npx serve .` 或 `python -m http.server 8080`。
- **部署到 `kuibenjichang.mom`**：无需任何构建步骤，直接将整个项目文件夹上传至 Cloudflare Pages、Vercel、GitHub Pages 或 Nginx/Caddy 站点根目录即可。
