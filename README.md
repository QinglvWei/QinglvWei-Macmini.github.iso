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

### 依赖关系

```
index.html
  ├── style.css
  └── js/script.js
        ├── js/hero.js
        │     └── js/utils.js
        └── js/rain.js
              ├── js/config.js
              └── js/utils.js
                    └── js/config.js
```

## 模块职责

| 文件 | 职责 |
|------|------|
| `index.html` | 定义页面 DOM：`<canvas>` 背景、中央 `#heroText`、底部 `#textInput`；引入 CSS 与 JS 入口。 |
| `style.css` | 全屏黑色背景、输入框样式、中央大字样式（含粉色爱心 `.heart`）与轻微呼吸动画。 |
| `js/script.js` | **入口模块**。初始化中央大字，创建并启动数字雨，不包含具体业务实现。 |
| `js/config.js` | **配置模块**。导出 `FONT_SIZE`、`DENSITY`、`RAIN_CHARS` 等常量，集中管理雨滴外观参数。 |
| `js/utils.js` | **工具模块**。提供爱心字符判断 `isHeartChar`、按字形切分 `toChars`、随机雨字符 `randomRainChar`、生成雨丝字符流 `makeStream`。 |
| `js/hero.js` | **展示文案模块**。监听输入框，把文字渲染到中央大字区域；爱心单独包成粉色 `<span class="heart">`；同步更新 `document.title`。输入内容**不会**进入数字雨字符池。 |
| `js/rain.js` | **数字雨模块**。基于 Canvas 绘制 Matrix 风格雨丝：列初始化、拖尾淡出、白色高亮头部、字符闪烁、每条雨末尾粉色 ♥；处理窗口 `resize` 与点击重置。 |

## 如何运行

本项目使用 ES modules，请用本地静态服务打开（直接用 `file://` 打开可能因浏览器模块策略失败）：

```bash
# 在项目根目录执行，任选其一
npx serve .
# 或
python3 -m http.server 8000
```

然后在浏览器访问提示的地址（例如 `http://localhost:3000` 或 `http://localhost:8000`）。

## 自定义

- 改默认大字：编辑 `index.html` 里输入框的 `value`
- 调雨滴大小 / 密度 / 字符集：编辑 `js/config.js`
