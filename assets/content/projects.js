/* ============================================================
   作品内容配置（可拆分单独修改）
   ------------------------------------------------------------
   · 改文字：直接修改下面每个项目的引号内容
   · 增删作品：复制一整段 { ... }，注意项目之间用逗号隔开
   · 封面：
       1) 默认用代码生成的几何封面，改 cover 字段：
          "arch" | "orbit" | "prism" | "type" | "wave" | "blocks"
       2) 换成真实图片：把图片放进 assets/images/，
          然后加一行  coverImage: "assets/images/你的图.jpg",
   · metrics / gallery 可留空数组 []，对应模块会自动隐藏
   ============================================================ */

window.PROJECTS = [
  {
    id: "float-in-motion",
    index: "01",
    title: "FLOAT IN MOTION",
    titleCn: "漂浮于动",
    category: "品牌视觉 / 动效",
    year: "2026",
    role: "视觉系统 · 动效设计",
    cover: "arch",
    summary: "为一间家居品牌建立的动态视觉语言，让纸张、几何与光影在屏幕上缓慢呼吸。",
    paragraphs: [
      "我们以「纸的重量与漂浮感」为核心概念，把品牌的几何标识延伸为一套可生长的动效系统：静态海报、网页首屏与短视频共用同一组形状、节奏与缓动曲线。",
      "项目覆盖标识优化、视觉规范、官网首屏动效与六支社交短片。所有动画遵循统一的时间标尺，使品牌在不同媒介上保持一致的克制与温度。"
    ],
    services: ["品牌识别", "动态视觉系统", "官网首屏开发"],
    metrics: [
      { value: "+42%", label: "首屏平均停留时长" },
      { value: "6 支", label: "社交动态短片" },
      { value: "1 套", label: "可复用动效规范" }
    ],
    gallery: ["orbit", "blocks"]
  },
  {
    id: "a-quieter-space",
    index: "02",
    title: "A QUIETER SPACE",
    titleCn: "安静的空间",
    category: "空间视觉 / 展览",
    year: "2025",
    role: "展览主视觉 · 导视设计",
    cover: "orbit",
    summary: "一次关于「留白」的家具展视觉，用同心圆与哑光材质模拟空间中的安静秩序。",
    paragraphs: [
      "展览主视觉从展厅的拱形门洞与圆形装置中提取几何元素，以低对比的纸色、墨灰与单一朱砂色贯穿海报、导视与现场屏幕。",
      "导视系统采用超大编号与极细说明文字，让观众在空间中先识别方向，再阅读信息；动态版本仅在关键节点使用缓慢的弧形位移。"
    ],
    services: ["展览主视觉", "导视系统", "现场屏幕内容"],
    metrics: [
      { value: "1200㎡", label: "展陈空间视觉" },
      { value: "38 件", label: "导视与物料" },
      { value: "0.4s", label: "屏幕动效基准时长" }
    ],
    gallery: ["arch", "wave"]
  },
  {
    id: "form-follows-feeling",
    index: "03",
    title: "FORM FOLLOWS FEELING",
    titleCn: "形式追随感受",
    category: "数字产品 / 网页",
    year: "2025",
    role: "界面设计 · 前端动效",
    cover: "prism",
    summary: "为独立设计工具打造的官网与交互原型，用圆形遮罩转场串联作品浏览体验。",
    paragraphs: [
      "我们相信工具类产品的官网不必喧闹。页面以大留白、超细正文与清晰的字号层级组织信息，把色彩预算集中在主要操作与选中状态。",
      "作品详情采用从卡片位置展开的圆形遮罩转场，配合卡片悬浮时的轻微抬起与图片放大，让浏览路径具有明确的空间连续性。"
    ],
    services: ["官网设计与开发", "交互原型", "动效实现"],
    metrics: [
      { value: "98", label: "Lighthouse 性能分" },
      { value: "−31%", label: "跳出率" },
      { value: "AA", label: "无障碍对比度达标" }
    ],
    gallery: ["prism", "type"]
  },
  {
    id: "silent-type",
    index: "04",
    title: "SILENT TYPE",
    titleCn: "静默的字体",
    category: "编辑设计 / 排版",
    year: "2025",
    role: "刊物排版 · 字体编排",
    cover: "type",
    summary: "一本关于城市夜间影像的独立刊物，用严格的网格与极端字号对比建立阅读节奏。",
    paragraphs: [
      "刊物采用双栏基线网格，标题使用超粗无衬线、正文使用细字重，黑白灰之外仅以朱砂色标注章节编号与图注。",
      "电子版在网页中复刻纸质翻页节奏，并为长文阅读提供跟随目录与阅读进度提示，兼顾印刷质感与屏幕可读性。"
    ],
    services: ["刊物版式", "电子阅读页", "封面设计"],
    metrics: [
      { value: "168 页", label: "印刷刊物" },
      { value: "12 期", label: "连续专栏编排" },
      { value: "2 种", label: "使用字体家族" }
    ],
    gallery: ["type", "blocks"]
  },
  {
    id: "north-shore",
    index: "05",
    title: "NORTH SHORE",
    titleCn: "北岸潮汐",
    category: "网页体验 / 品牌",
    year: "2024",
    role: "品牌官网 · 滚动叙事",
    cover: "wave",
    summary: "为海岸民宿品牌构建的滚动叙事官网，以分层弧线与缓慢视差模拟潮汐节奏。",
    paragraphs: [
      "页面以一天的光线变化为线索：从清晨的纸白到黄昏的暖灰，朱砂色仅用于预订入口与关键提示，避免破坏海岸主题的安静氛围。",
      "滚动动画全部基于原生滚动位置与 GSAP 时间轴，并尊重系统的「减弱动态效果」设置，在低端设备上自动降级为静态呈现。"
    ],
    services: ["品牌官网", "滚动叙事", "预订入口设计"],
    metrics: [
      { value: "+57%", label: "预订转化率" },
      { value: "1.2s", label: "首屏可交互时间" },
      { value: "4.9/5", label: "用户主观评分" }
    ],
    gallery: ["wave", "orbit"]
  },
  {
    id: "paper-ritual",
    index: "06",
    title: "PAPER RITUAL",
    titleCn: "纸的仪式",
    category: "包装设计 / 产品",
    year: "2024",
    role: "包装结构 · 视觉物料",
    cover: "blocks",
    summary: "一套以再生纸为基材的茶包装，用几何色块与压凹工艺呈现开箱的仪式感。",
    paragraphs: [
      "包装系统以六种几何构成对应六种茶品，仅用墨灰、纸色与朱砂印章区分，避免依赖复杂印刷工艺。",
      "外盒采用可完全回收的单一纸材结构，内部留白让产品本身成为视觉主角；配套卡片与网页沿用同一套网格与图形语言。"
    ],
    services: ["包装结构", "印刷工艺", "产品摄影方向"],
    metrics: [
      { value: "100%", label: "可回收纸材" },
      { value: "6 款", label: "SKU 视觉系统" },
      { value: "3 项", label: "包装设计提名" }
    ],
    gallery: ["blocks", "arch"]
  }
];
