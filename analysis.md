# Entity Class Design Analysis

Based on the project codebase and documentation, here's an analysis of design issues in the current entity classes.

## 1. User.java - Field Length Constraints Too Restrictive

| Field | Current Length | Issue |
|-------|---------------|-------|
| `username` | 16 | **Too short** for typical usernames; may truncate valid choices |
| `email` | 16 | **Way too short** (RFC 5321 allows up to 254 chars); also marked `unique = false` but email should typically be unique per user |
| `phone` | 16 | May be too short for international phone numbers with country codes |
| `city` | 16 | **Too short** for most city names; many Chinese cities alone exceed 16 chars |
| `website` | 16 | **Way too short** for URLs; typical websites are 20-50+ chars |
| `linkedin` | 16 | **Too short** for LinkedIn profile paths/URLs |
| `github` | 16 | **Too short** for GitHub usernames (can be up to 39 chars) |
| `password` | 128 | Acceptable, but stored as plain text (expected for test-phase dev) |

**Recommendation**: Increase lengths significantly:
- username: 64 or 128
- email: 254 (or at least 128)
- phone: 32 or 64 (international format friendly)
- city: 100 or 255
- website: 512 or 1024
- linkedin: 255
- github: 128

## 2. Missing Entity/DTO Separation

The `backend/CLAUDE.md` code convention states:
> "Entity / DTO 分离：请求用 `*Form`，列表项用 `*ListItem`，详情用 `*Details`，不直接把 Entity 暴露给前端。"

**Current state**: Only entities (`Experience`, `Education`, `User`) and response DTOs (`DataResponse`, `SimpleResponse`, etc.) exist. No `*Form`, `*ListItem`, or `*Details` DTOs are present.

**Impact**: When API endpoints are implemented, entities may be directly exposed to the frontend, violating the separation principle and making future field-level control difficult.

## 3. Business Rule Not Enforced at Entity Level

**Rule** (from `docs/后端经验.md` Education/Experience entries):
> "isCurrent=true 时 endYear/endMonth 应为空"

This is a domain business rule currently only documented and enforced at the Service/Form validation level. There's no database-level constraint or annotation to prevent inconsistent state (e.g., `isCurrent=true` with `endYear` set).

**Recommendation**: Add `@AssertFalse` with a custom constraint, or document that this rule is purely application-layer enforced.

## 4. No Audit Fields (createdAt/updatedAt)

Neither `User`, `Experience`, nor `Education` entities have `@CreationTimestamp` or `@UpdateTimestamp` fields. This means the system cannot track record creation/modification times without additional columns or application logic.

## 5. Email Not Marked as Unique

In `User.java`:
```java
@Column(length = 16, unique = false, nullable = true)
private String email;
```

Email is marked `unique = false`, but typically each user should have a unique email address. This may be intentional (supporting multiple accounts per email), but it's worth being explicit about the design intent.

## 6. Inconsistent TEXT Column Declaration

- `Experience.description`: Uses `@Column(columnDefinition = "TEXT")`
- `Education.description`: No `columnDefinition` specified (defaults to VARCHAR)

This inconsistency could lead to different schema generation depending on the JPA provider.

## 7. Year/Month Storage Design

Using separate `Integer startYear`, `startMonth`, `endYear`, `endMonth` fields rather than a date range is a valid design choice for simplifying queries, but it means:
- No native date validation (e.g., ensuring `endYear >= startYear` when both are set)
- No validation that `startMonth` is 1-12
- Business rules (like `isCurrent=true → endYear/endMonth` must be null) must be enforced in service layer

## Overall Assessment

**For the current development stage** ("当前为开发阶段，数据均为测试数据，暂不考虑老数据兼容"):

- The entity designs are **functional and consistent** with the documented conventions
- Most issues are **length constraints** that will cause problems when real user data is ingested
- The **Entity/DTO separation gap** is the most significant structural issue — it will need addressing when implementing actual API endpoints
- The **business rule around `isCurrent`** needs to be consciously enforced at the appropriate layer

**For production readiness**:

1. Fix field lengths in `User.java` (especially email, city, website, linkedin, github)
2. Add `*Form`/`*ListItem`/`*Details` DTO classes per the code convention
3. Add audit fields or document that they'll be added later
4. Ensure business rules have corresponding validation (even if at the service layer only for now)
5. Consider making email unique if that's the design intent
