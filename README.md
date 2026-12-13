# Career

AI 驱动的个人职业资产与求职管理平台。

简历不应该是职业经历的起点，而应该是职业资产的输出结果。平台帮助求职者持续记录、整理、管理职业经历，并在需要求职时完成职位分析、简历生成、求职过程管理与面试准备。

## 文档

- 产品背景与第一阶段范围：`docs/项目背景.md`
- 商业化路线：`docs/商业化路线.md`
- 开发约定与 AI 协作入口：`CLAUDE.md`
- 目录结构说明：`backend/docs/file-structure.md`

## 项目结构

```
/backend   后端服务
/web-pc    前端应用（浏览器端）
/flutter   手机应用
/docs      项目背景、开发经验与编程规范
/help      用户使用文档
```

## 当前状态

已完成最小可运行骨架与账号体系：

- `backend/`：Spring Boot 3.4.3 / Java 21，`GET /api/version` 返回 `{"version":"0.1.2"}`；注册、登录、登出、当前用户接口已实现，Bearer token + JPA 会话表，密码 BCrypt 存储。
- `web-pc/`：Vite + React（无 UI 框架），登录 / 注册页 + 登录后的空工作区，刷新页面可恢复登录态。
- 数据默认落 H2 文件库 `backend/data/`（已 gitignore），生产可用 `SPRING_DATASOURCE_*` 覆盖为 MySQL / PostgreSQL。

启动方式：

```bash
cd backend && ./mvnw spring-boot:run    # 后端 :8080
cd web-pc && npm install && npm run dev # 前端 :5173，/api 代理到后端
```
