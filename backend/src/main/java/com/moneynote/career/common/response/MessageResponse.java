package com.moneynote.career.common.response;

/**
 * 失败响应：{@code success = false} + 可展示文案 + 业务/HTTP 码。
 * 由 {@code GlobalExceptionHandler} 统一构造，Controller 正常路径不使用。
 */
public class MessageResponse extends SimpleResponse {

    private String message;

    private Integer code;

    public MessageResponse(String message, Integer code) {
        super(false);
        this.message = message;
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Integer getCode() {
        return code;
    }

    public void setCode(Integer code) {
        this.code = code;
    }
}
