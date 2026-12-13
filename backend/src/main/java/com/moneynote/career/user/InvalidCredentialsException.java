package com.moneynote.career.user;

import com.moneynote.career.common.exception.BusinessException;
import org.springframework.http.HttpStatus;

/**
 * 用户名或密码错误（401）。不区分「用户不存在」和「密码错误」，避免泄露账号是否存在。
 */
public class InvalidCredentialsException extends BusinessException {

    public InvalidCredentialsException() {
        super("用户名或密码错误", HttpStatus.UNAUTHORIZED);
    }
}
