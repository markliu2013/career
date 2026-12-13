package com.moneynote.career.common.exception;

import org.springframework.http.HttpStatus;

/**
 * 资源冲突（409），例如用户名已被占用。
 */
public class ConflictException extends BusinessException {

    public ConflictException(String message) {
        super(message, HttpStatus.CONFLICT);
    }
}
