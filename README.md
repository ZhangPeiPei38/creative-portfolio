# STUDIO N — 创意工作室作品集

纯 HTML + CSS + 原生 JavaScript 静态站点，动效使用本地 GSAP，无构建步骤，
双击 `index.html` 即可预览，也可直接部署到 GitHub Pages。

## 目录结构（按模块拆分，可单独修改）

```
index.html                     页面结构与所有固定文案（导航/首屏/关于/联系/页脚）
assets/
├─ content/
│  └─ projects.js              【最常改】作品数据：名称、类别、年份、详情、封面
├─ css/
│  ├─ tokens.css               设计令牌：颜色、字号、圆角、阴影、字体
│  ├─ base.css                 重置、纸张噪点、排版、滚动入场基础
│  ├─ nav.css                  顶部导航与移动端菜单
│  ├─ hero.css                 首屏排版、纸雕场景、滚动提示
│  ├─ works.css                作品网格、hover 抬起与细线动效
│  ├─ sections.css             关于 / 能力 / 联系 / 页脚
│  └─ detail.css               项目详情圆形遮罩层
├─ js/
│  ├─ cover-art.js             代码生成的几何封面与首屏纸雕场景
│  ├─ intro.js                 标题逐字上浮（错落 50ms）
│  ├─ reveal.js                滚动淡入 + 位移
│  ├─ works.js                 作品网格渲染
│  ├─ detail.js                圆形遮罩详情转场、焦点与键盘支持
│  └─ main.js                  导航、移动端菜单、滚动高亮
├─ vendor/gsap.min.js          GSAP（已本地化，不依赖 CDN）
├─ fonts/                      自托管 Archivo 可变字体
└─ images/                     真实作品封面图（自行放入）
```

## 常见修改

### 1. 改品牌名 / 首屏文案 / 联系方式

直接编辑 `index.html`，搜索对应中文即可。联系邮箱搜索 `mailto:` 替换。

### 2. 增删改作品

编辑 `assets/content/projects.js`：

- `title` / `titleCn`：英文大标题与中文副标题
- `category` / `year` / `role`：类别、年份、角色
- `paragraphs`：详情正文（每段一个引号字符串）
- `services` / `metrics` / `gallery`：服务标签、数据指标、详情配图变体
- `cover`：代码封面样式，可选
  `arch`、`orbit`、`prism`、`type`、`wave`、`blocks`
- 换成真实封面：把图片放入 `assets/images/`，在该项目中加一行：

```js
coverImage: "assets/images/你的封面.jpg",
```

新增作品时复制一整段 `{ ... }`，注意段落之间的逗号，`id` 保持唯一。

### 3. 改强调色 / 质感

编辑 `assets/css/tokens.css` 顶部的颜色变量。全站只有一个强调色
`--accent`（深朱砂 `#9E3527`），替换后所有按钮、线条、高亮自动更新。

### 4. 本地预览

直接双击 `index.html` 即可（脚本均为普通脚本，支持 `file://`）。

如需手机同局域网预览，可在本目录启动静态服务：

```bash
python -m http.server 8000
# 手机访问 http://电脑局域网IP:8000
```

## 已实现的交互

- 首屏标题逐字拆分上浮，错落 50ms
- 平滑锚点滚动、滚动进入淡入与轻微位移
- 作品卡片 hover：微抬起、封面缓慢放大至 1.05、底部细线生长
- 点击卡片：从封面位置圆形遮罩展开详情；支持 Esc、关闭按钮、浏览器后退
- 移动端全屏菜单、44px 以上触控区域、键盘焦点环
- 尊重系统「减弱动态效果」设置；对比度符合 WCAG AA

## 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库（例如 `creative-portfolio`）
2. 推送本目录全部文件到 `main` 分支
3. 仓库 **Settings → Pages → Source** 选择 `main` 分支根目录
4. 等待约 1 分钟，通过 `https://<用户名>.github.io/<仓库名>/` 访问
