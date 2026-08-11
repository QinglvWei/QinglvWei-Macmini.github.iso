# WQL ❤️ Matrix Rain

黑客帝国风格数字雨页面。背景是经典 Matrix 雨丝，每条雨末尾带粉色 ♥；中间大字由输入框控制，可随意修改。

## 功能

- 黑客帝国风格数字雨（半角片假名 + 数字/符号）
- 每条雨末尾固定粉色 ♥
- 底部输入框：文字单独显示在屏幕中央，字号大于数字雨
- 输入中的 ❤️ 会以粉色心形展示
- 窗口自适应；点击画面可重置雨滴布局

## 项目结构

```
simpleHTML/
├── index.html       # HTML 页面骨架（canvas、中央大字、输入框）
├── style.css        # 全局样式与布局
├── js/
│   ├── script.js    # 应用入口
│   ├── config.js    # 数字雨常量配置
│   ├── utils.js     # 通用工具函数
│   ├── hero.js      # 中央大字 / 输入框逻辑
│   └── rain.js      # Canvas 数字雨引擎
└── README.md
```

### 依赖关系（按 script 加载顺序）

```
index.html
  ├── style.css
  └── scripts（顺序加载，挂到 window.Matrix）
        ├── js/config.js
        ├── js/utils.js      ← 依赖 config
        ├── js/hero.js       ← 依赖 utils
        ├── js/rain.js       ← 依赖 config、utils
        └── js/script.js     ← 入口，调用 hero + rain
```

## 模块职责

| 文件 | 职责 |
|------|------|
| `index.html` | 定义页面 DOM：`<canvas>` 背景、中央 `#heroText`、底部 `#textInput`；按顺序引入 CSS 与各 JS 文件。 |
| `style.css` | 全屏黑色背景、输入框样式、中央大字样式（含粉色爱心 `.heart`）与轻微呼吸动画。 |
| `js/config.js` | **配置模块**。在 `Matrix` 上设置 `FONT_SIZE`、`DENSITY`、`RAIN_CHARS` 等常量。 |
| `js/utils.js` | **工具模块**。提供 `isHeartChar`、`toChars`、`randomRainChar`、`makeStream`。 |
| `js/hero.js` | **展示文案模块**。监听输入框，渲染中央大字；爱心用粉色 `.heart`；同步 `document.title`。输入内容**不会**进入数字雨。 |
| `js/rain.js` | **数字雨模块**。Canvas 绘制 Matrix 雨丝：拖尾、白头绿身、字符闪烁、末尾粉色 ♥；处理 resize 与点击重置。 |
| `js/script.js` | **入口模块**。调用 `initHeroText` 与 `createMatrixRain(...).start()`。 |

## 如何运行

直接用浏览器打开 `index.html` 即可（已改为普通 script，支持本地 `file://`）。

也可以用本地静态服务：

```bash
npx serve .
# 或
python3 -m http.server 8000
```

## 自定义

- 改默认大字：编辑 `index.html` 里输入框的 `value`
- 调雨滴大小 / 密度 / 字符集：编辑 `js/config.js`
