package com.moneynote.career.common.response;

/**
 * 单个字段的校验违规信息，前端据此定位输入框。
 * 不携带 {@code rejectedValue}：密码等凭据不应被服务端原样回显。
 */
public record Violation(String fieldName, String message) {
}
