package com.moneynote.career.common.exception;

import com.moneynote.career.common.response.MessageResponse;
import com.moneynote.career.common.response.ValidationErrorResponse;
import com.moneynote.career.common.response.Violation;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;

/**
 * 全局异常出口：业务异常原样透出可展示文案，系统异常记日志后返回通用文案。
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<MessageResponse> handleBusiness(BusinessException e) {
        return respond(e.getStatus(), e.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ValidationErrorResponse> handleInvalidBody(MethodArgumentNotValidException e) {
        List<Violation> violations = e.getBindingResult().getFieldErrors().stream()
                .map(this::toViolation)
                .toList();
        ValidationErrorResponse body = new ValidationErrorResponse(
                "提交内容有误，请检查后重试", HttpStatus.BAD_REQUEST.value());
        body.setViolations(violations);
        return ResponseEntity.badRequest().body(body);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<MessageResponse> handleUnreadableBody(HttpMessageNotReadableException e) {
        return respond(HttpStatus.BAD_REQUEST, "请求内容格式不正确");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<MessageResponse> handleUnexpected(Exception e) {
        log.error("未处理的服务器异常", e);
        return respond(HttpStatus.INTERNAL_SERVER_ERROR, "服务暂时不可用，请稍后重试");
    }

    private Violation toViolation(FieldError error) {
        String message = error.getDefaultMessage() == null ? "输入不合法" : error.getDefaultMessage();
        return new Violation(error.getField(), message);
    }

    private ResponseEntity<MessageResponse> respond(HttpStatus status, String message) {
        return ResponseEntity.status(status).body(new MessageResponse(message, status.value()));
    }
}
