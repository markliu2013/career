package com.moneynote.career.common.exception;

import org.springframework.http.HttpStatus;

/**
 * 未登录或登录态失效（401）。
 */
public class UnauthorizedException extends BusinessException {

    public UnauthorizedException(String message) {
        super(message, HttpStatus.UNAUTHORIZED);
    }
}
