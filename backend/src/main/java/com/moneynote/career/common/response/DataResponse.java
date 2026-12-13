package com.moneynote.career.common.response;

/**
 * 携带业务数据的成功响应。前端统一从 {@code data} 取载荷。
 *
 * @param <T> data 的类型
 */
public class DataResponse<T> extends SimpleResponse {

    private T data;

    public DataResponse(T data) {
        super(true);
        this.data = data;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}
