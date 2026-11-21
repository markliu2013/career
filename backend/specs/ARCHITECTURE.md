# 架构设计

> 框架阶段占位，实现阶段补充。

## 分层

```
Controller  →  Service  →  Repository  →  Database
                 ↓
              Agent / LLM  →  prompts/
```

## 关键设计点（待展开）

- AI 会话：一条 Agent 一条时间线，SSE 流式返回；消息内可携带结构化块。
- Agent 按 code 注册与分发；system prompt 从 `resources/prompts/<agent>/system.md` 加载。
- 职业资产以用户为单位组织，简历是按岗位从资产中「输出」的视图，不是独立数据源。
- 职位 / 投递 / 面试形成求职过程状态链。
