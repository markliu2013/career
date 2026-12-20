# web-pc Design System

视觉规范的权威来源是 `docs/视觉定位.md`（Modern Archive / Calm Ledger）。本目录是它在
Vite + React 19 + 原生 CSS 工程里的落地，不引入任何 UI 框架或 CSS 框架。

可视化验收台：`#/design-system`（`src/pages/DesignSystem`），直接读取真实 Token 与真实组件。

## 分层与依赖

```text
docs/视觉定位.md（Design Principles）
        ↓
Design Tokens（tokens/ + themes/）
        ↓
Components（components/）
        ↓
Pages（src/pages/，只做布局与交互）
```

颜色严格三层，层层引用：

| 层 | 位置 | 例子 |
|---|---|---|
| Primitive 原始色阶 | `tokens/primitives.css` | `--pine-600`、`--stone-50`、`--brass-500` |
| Semantic 语义色 | `themes/light.css`、`themes/dark.css` | `--color-bg-page`、`--color-text-primary`、`--color-primary` |
| Component 组件变量 | `tokens/components.css`、`themes/*.css` | `--button-primary-bg`、`--input-border`、`--card-radius` |

组件与页面只允许引用 Semantic / Component Token，**禁止直接引用色阶或写死色值**。
Light / Dark 映射不同的颜色（主按钮、危险按钮）放在 `themes/*.css`；尺寸、圆角、内边距、字重等
与主题无关的组件变量放在 `tokens/components.css`。

## 目录

```text
design-system/
├── index.css            入口样式：tokens → themes → styles（main.jsx 引入一次）
├── index.js             出口：组件 + 主题 API + readToken + breakpoints
├── tokens/
│   ├── primitives.css   原始色阶
│   ├── typography.css   安全字体栈（Web Safe Fonts，无 @font-face）、字号 / 行高 / 字重 / 字距
│   ├── spacing.css      4px 基数间距
│   ├── radius.css       圆角
│   ├── shadows.css      阴影（浅色默认值）
│   ├── motion.css       时长、缓动、transition 片段
│   ├── layout.css       侧栏 / 顶栏 / 内容宽度 / 阅读列宽 / 断点
│   ├── z-index.css      层级
│   ├── components.css   组件级变量
│   ├── breakpoints.js   断点的 JS 镜像（仅 matchMedia 用）
│   ├── read.js          readToken / readTokens：读取当前生效值
│   └── index.css        tokens 汇总
├── themes/
│   ├── light.css        语义色 · 浅色「纸与墨」
│   ├── dark.css         语义色 · 深色「夜读」
│   ├── theme.js         模式存取 / 解析 / 应用 / 订阅（light | dark | system）
│   ├── useTheme.js      React Hook：{ mode, resolved, setMode }
│   └── index.js
├── styles/
│   ├── reset.css        最小化重置
│   ├── global.css       body、链接、焦点、标题、.text-* 工具类、reduced-motion
│   └── index.css
├── components/          Button / Input / Card / Tag / Logo（各含 .jsx、.css、index.js）
└── utils/cx.js          className 拼接
```

`src/components/layout` 与 `src/components/business` 放业务侧组件（AppShell、CareerAssetCard 等），
不要与 `design-system/components` 的通用 UI 组件混放。

## 使用

```jsx
import { Button, Card, Input, Tag, useTheme, readToken } from '../design-system/index.js'

<Card title="项目经历" extra={<Tag tone="accent" dot>里程碑</Tag>}>
  <Input label="项目名称" placeholder="请输入项目名称" />
  <Button loading={saving}>保存</Button>
</Card>
```

主题：`main.jsx` 启动时调用 `initTheme()`；`index.html` 内联脚本在首屏渲染前写入 `data-theme`
避免闪烁。切换主题用 `useTheme().setMode('light' | 'dark' | 'system')`，组件无需感知主题。

## 规则

- 页面不新增颜色、字体、字号、间距、圆角、阴影；需要新值时先在 `docs/视觉定位.md` 定稿，再加 Token。
- 字体只使用 `--font-sans` / `--font-serif` / `--font-mono` 三个安全字体栈（系统预装字体）；不引入 Web Font、`@font-face` 或第三方字体 CDN。
- 文字使用 `global.css` 的 `.text-*` 工具类（`text-display` / `text-h1` / `text-title` / `text-body` / `text-small` / `text-caption` / `text-eyebrow` / `text-mono` / `text-numeric`）。
- 一屏只允许一个实心主按钮；琥珀色面积 ≤ 5%，不做主按钮、不做大面积背景。
- 颜色不能是唯一的信息载体，状态必须同时有图标或文字。
- 新组件放在 `components/<Name>/`：`Name.jsx` + `Name.css` + `index.js`，样式只引用 Component Token，并在 `components/index.js` 导出。
