package com.moneynote.career.user;

/**
 * 注册 / 登录成功后的出参：前端拿到 {@code accessToken} 放进
 * {@code Authorization: Bearer <token>} 头即可访问受保护接口。
 */
public record LoginResult(String accessToken, UserInfo user) {
}
