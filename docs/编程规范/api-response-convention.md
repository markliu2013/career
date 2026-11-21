# API 响应约定

> 通用约定；实现阶段按实际接口补充示例。

- 所有接口统一 JSON 响应。
- 成功：`{ "success": true, "data": ... }`
- 失败：`{ "success": false, "message": "...", "code": ... }`
- 分页：`data` 内固定包含 `list` / `total` / `page` / `size`。
- 前端只依据 `success` 判断结果，不依据 HTTP 状态以外的隐式约定。
- 错误文案面向用户可读，不暴露堆栈与内部实现细节。
