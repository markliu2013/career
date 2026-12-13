package com.moneynote.career.user;

import com.moneynote.career.common.WebUtils;
import com.moneynote.career.common.response.DataResponse;
import com.moneynote.career.common.response.SimpleResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 用户与会话。登录态由 Authorization 头承载，不使用 Cookie / Session。
 */
@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public DataResponse<LoginResult> register(@Valid @RequestBody RegisterForm form) {
        return new DataResponse<>(userService.register(form));
    }

    @PostMapping("/login")
    public DataResponse<LoginResult> login(@Valid @RequestBody LoginForm form) {
        return new DataResponse<>(userService.login(form));
    }

    /**
     * 登出：作废当前 token。前端无论此接口成败都应清除本地 token。
     */
    @PostMapping("/logout")
    public SimpleResponse logout(HttpServletRequest request) {
        userService.logout(WebUtils.resolveToken(request));
        return new SimpleResponse(true);
    }

    /**
     * 刷新页面时用于恢复登录态。
     */
    @GetMapping("/me")
    public DataResponse<UserInfo> me() {
        return new DataResponse<>(userService.getCurrentUser());
    }
}
