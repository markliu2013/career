package com.moneynote.career.common.response;

import java.util.ArrayList;
import java.util.List;

/**
 * 参数校验失败响应，在 {@link MessageResponse} 基础上携带逐字段明细。
 */
public class ValidationErrorResponse extends MessageResponse {

    private List<Violation> violations = new ArrayList<>();

    public ValidationErrorResponse(String message, Integer code) {
        super(message, code);
    }

    public List<Violation> getViolations() {
        return violations;
    }

    public void setViolations(List<Violation> violations) {
        this.violations = violations;
    }
}
