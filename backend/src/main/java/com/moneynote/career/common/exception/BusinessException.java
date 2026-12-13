package com.moneynote.career.common.exception;

import org.springframework.http.HttpStatus;

/**
 * 业务异常基类：消息面向用户可读，状态码由子类或构造时指定。
 */
public class BusinessException extends RuntimeException {

    private final HttpStatus status;

    public BusinessException(String message) {
        this(message, HttpStatus.BAD_REQUEST);
    }

    public BusinessException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}
