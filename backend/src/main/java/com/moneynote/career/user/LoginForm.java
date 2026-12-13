package com.moneynote.career.user;

import jakarta.validation.constraints.NotBlank;

/**
 * 登录入参。这里不校验格式，避免把「用户名不存在」与「用户名不合法」区分开。
 */
public record LoginForm(

        @NotBlank(message = "请输入用户名")
        String username,

        @NotBlank(message = "请输入密码")
        String password
) {
}
