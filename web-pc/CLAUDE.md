# Career UI

项目的前端界面（浏览器端）。产品背景见仓库根目录 `docs/项目背景.md`，视觉规范见 `docs/视觉定位.md`。

## 技术栈

- Vite + React 19，纯 JavaScript（`.jsx`），**不引入任何 UI 框架**。
- 样式使用原生 CSS，不引入组件库 / CSS 框架。
- 接口请求放 `src/api/<feature>.js`，数据结构以后端返回为准。

## 目录

- `src/design-system/`：设计系统模块（Token、主题、通用组件、全局样式），说明见 `src/design-system/README.md`。
- `src/pages/Home/`：首页（版本展示）。
- `src/pages/DesignSystem/`：`#/design-system` Playground，直接读取真实 Token 与真实组件。
- `src/components/layout/`、`src/components/business/`：业务布局 / 业务组件（待建）。
- `src/api/version.js`：版本接口请求函数。
- `src/App.jsx`：极简 hash 路由（`#/` 首页、`#/design-system` 设计系统）。
- `src/main.jsx`：入口，引入 `design-system/index.css` 并调用 `initTheme()`。
- `vite.config.js`：开发服务器 `:5173`，`/api` 代理到 `http://localhost:8083`。

## 样式约定

- 页面与组件只使用 `design-system` 的 Token 与 `.text-*` 工具类，不写死颜色 / 字号 / 间距 / 圆角 / 阴影。
- 改视觉先改 `docs/视觉定位.md`，再改 `src/design-system/tokens/` 或 `themes/`。
- 生产环境由 Spring Boot 托管 `dist`，路由使用 hash，不依赖 history fallback。

## 常用命令

```bash
npm install
npm run dev      # 开发
npm run build    # 构建
```
