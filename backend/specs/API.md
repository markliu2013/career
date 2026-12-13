# API

> 通用约定见 `backend/docs/api-conventions.md`。

## 已实现接口

| 方法 | 路径 | 响应 | 说明 |
| --- | --- | --- | --- |
| GET | `/api/version` | `{"version":"0.1.2"}` | 后端版本号，来自 `app.version` 配置 |
| POST | `/api/auth/register` | `{"success":true,"data":{"accessToken":"...","user":{"id":1,"username":"..."}}}` | 注册，成功即登录 |
| POST | `/api/auth/login` | 同上 | 登录，返回 Bearer token |
| POST | `/api/auth/logout` | `{"success":true}` | 作废当前 token |
| GET | `/api/auth/me` | `{"success":true,"data":{"id":1,"username":"..."}}` | 当前用户，用于刷新页面恢复登录态 |

认证约定：除 `/api/version`、`/api/auth/register`、`/api/auth/login` 外，`/api/**` 均需
`Authorization: Bearer <accessToken>`；缺失或失效返回 401，前端据此退回登录页。

## 规划中的资源

| 资源 | 目录 | 说明 |
| --- | --- | --- |
| 用户 / 会话 | `user` | 登录、注册、当前用户 |
| 职业档案 | `profile` | 基本信息、职业定位 |
| 工作经历 | `experience` | 工作记录 |
| 项目经历 | `project` | 项目记录 |
| 技能 | `skill` | 技术技能与专业能力 |
| 工作成果 | `achievement` | 成果与贡献 |
| 教育 / 证书 | `education` / `certificate` | 教育与证书 |
| 经历记录 | `careerlog` | 自然语言 / 文档 / 旧简历导入 |
| 简历 | `resume` | 多版本、按岗位生成、导出 |
| 职位 / 公司 | `job` / `company` | 职位信息与公司信息 |
| 投递 | `application` | 投递记录与状态 |
| 面试 | `interview` | 安排、反馈、复盘 |
| 目标 | `goal` | 求职目标与偏好 |
| 匹配 | `match` | 简历与职位匹配辅助 |
| AI 会话 | `chat` | 多 Agent、SSE 流式 |
| 模型配置 | `llm` | 按用户隔离的模型配置 |
