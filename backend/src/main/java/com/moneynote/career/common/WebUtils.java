package com.moneynote.career.common;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpHeaders;
import org.springframework.util.StringUtils;

/**
 * Web 层零散工具方法。
 */
public final class WebUtils {

    private static final String BEARER_PREFIX = "Bearer ";

    private WebUtils() {
    }

    /**
     * 从 {@code Authorization: Bearer <token>} 中取 token，缺失或格式不符返回 {@code null}。
     */
    public static String resolveToken(HttpServletRequest request) {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (StringUtils.hasText(header) && header.startsWith(BEARER_PREFIX)) {
            String token = header.substring(BEARER_PREFIX.length()).trim();
            return StringUtils.hasText(token) ? token : null;
        }
        return null;
    }
}
