package com.moneynote.career.user;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import com.moneynote.career.common.WebUtils;
import com.moneynote.career.common.exception.UnauthorizedException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.time.Instant;

/**
 * Bearer token 认证：解析 token → 查会话 → 校验有效期 → 写入 {@link CurrentUserHolder}。
 * 只拦截 /api/** 中需要登录的路径，放行规则见 WebConfig。
 */
@Component
public class AuthInterceptor implements HandlerInterceptor {

    private final UserSessionRepository sessionRepository;

    public AuthInterceptor(UserSessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String token = WebUtils.resolveToken(request);
        if (token == null) {
            throw new UnauthorizedException("请先登录");
        }

        UserSession session = sessionRepository.findByToken(token)
                .orElseThrow(() -> new UnauthorizedException("登录已失效，请重新登录"));

        if (session.getExpiresAt().isBefore(Instant.now())) {
            sessionRepository.delete(session);
            throw new UnauthorizedException("登录已过期，请重新登录");
        }

        CurrentUserHolder.set(session.getUserId());
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        CurrentUserHolder.clear();
    }
}
