# Career UI

项目的前端界面（浏览器端）。产品背景见仓库根目录 `docs/项目背景.md`。

## 技术栈

- Vite + React 19，纯 JavaScript（`.jsx`），**不引入任何 UI 框架**。
- 样式使用原生 CSS，不引入组件库 / CSS 框架。
- 接口请求放 `src/api/<feature>.js`，数据结构以后端返回为准。

## 目录

- `src/api/version.js`：版本接口请求函数。
- `src/App.jsx`：版本展示页面。
- `src/styles.css`：全局样式。
- `vite.config.js`：开发服务器 `:5173`，`/api` 代理到 `http://localhost:8080`。

## 常用命令

```bash
npm install
npm run dev      # 开发
npm run build    # 构建
```
