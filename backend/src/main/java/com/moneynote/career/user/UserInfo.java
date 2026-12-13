package com.moneynote.career.user;

/**
 * 当前用户对外视图。不暴露 Entity，也不含密码等敏感字段。
 */
public record UserInfo(Long id, String username) {
}
