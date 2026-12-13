package com.moneynote.career.common.response;

/**
 * 所有 API 响应的基类，只携带 {@code success} 标志。
 * 接口成功且无数据可返回时直接使用本类型。
 */
public class SimpleResponse {

    private boolean success = true;

    public SimpleResponse() {
    }

    public SimpleResponse(boolean success) {
        this.success = success;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }
}
