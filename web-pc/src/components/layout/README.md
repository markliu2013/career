# components/layout

业务布局组件（只做结构，不做业务逻辑），必须使用 `design-system` 的 Token 与通用组件。

计划中的组件：

- `AppShell`：侧栏（`--layout-sidebar-width` 240 / 收起 64）+ 顶栏（`--layout-header-height` 56）+ 内容区
- `Sidebar`：档案目录式导航
- `Header`：页眉 / 面包屑 / 主题切换

当前为空，页面级布局先写在各自 `src/pages/*` 内；出现第二处复用时再抽到这里。
