package com.moneynote.career.user;

/**
 * 当前请求的登录用户 ID。由 {@link AuthInterceptor} 写入，请求结束时清理，
 * 仅在已通过认证的请求线程内可用。
 */
public final class CurrentUserHolder {

    private static final ThreadLocal<Long> USER_ID = new ThreadLocal<>();

    private CurrentUserHolder() {
    }

    public static void set(Long userId) {
        USER_ID.set(userId);
    }

    public static Long get() {
        return USER_ID.get();
    }

    public static void clear() {
        USER_ID.remove();
    }
}
