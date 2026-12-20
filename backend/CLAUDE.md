## 项目概览

Career 后端服务：个人职业资产与求职管理。产品背景见仓库根目录 `docs/项目背景.md`，动手前先读。

## 技术栈

- Java 21、Spring Boot 3.4.3、Maven Wrapper（当前已落地最小 Web 骨架）
- 开发阶段：Spring Data JPA / Hibernate + 内置 H2 文件库（`backend/data/`，`MODE=MySQL`），`ddl-auto=update`，H2 控制台 `/h2-console`；生产规划 MySQL / PostgreSQL。需保持**多数据库兼容**：不使用方言专属 SQL，JPA 自动建表。
- 规划中：Spring AI。大模型配置按用户隔离，配置存数据库；Agent 的 system prompt 放在 `src/main/resources/prompts/<agent>/system.md`，缺失即启动失败。
- 规划中：Bearer Token 认证，当前用户通过 ThreadLocal 传递。

## 后端驱动开发

- 以后端为开发主导：先实现 Controller / Service / Entity / DTO。
- 前端同步更新 `web-pc/src/api/<feature>.js` 中的请求函数与类型定义。
- 后端是数据模型的唯一事实来源，前端数据结构以后端返回结构为准。

## 项目结构

- 完整目录说明：`docs/file-structure.md`
- 编码规范：`docs/code-convention.md`，另见仓库根 `docs/编程规范/`
- 产品 / 架构 / API 规格：`specs/PRD.md`、`specs/SPEC.md`、`specs/ARCHITECTURE.md`、`specs/API.md`

Java 包根：`com.moneynote.career`（用户指定，优先于早期文档中的 `com.career`）。业务按「能力域」分目录（profile / experience / project / resume / job / application / interview ...），与背景文档第 7 节对应；基础能力放 `common`。

## 常用命令

```bash
./mvnw clean package      # 打包
./mvnw spring-boot:run    # 本地运行（:8083）
./mvnw test               # 跑测试
```

Docker 相关文件统一放仓库根目录。

## 已实现接口

- `GET /api/version` → `{"success":true,"data":{"version":"0.1.3"}}`（`DataResponse` 统一封装）。

## 当前开发状态

最小骨架已落地：`pom.xml`、Maven Wrapper、`Application`、版本接口；开发库已接入内置 H2（`h2` + `spring-boot-h2console`，配置在 `application.properties`）。认证、AI 尚未引入；统一响应封装等基础层随第一个业务接口一起设计。每完成一个任务，把对后续有价值的内容写入 `后端经验.md`。
