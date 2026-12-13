package com.moneynote.career.user;

import com.moneynote.career.common.exception.ConflictException;
import com.moneynote.career.common.exception.UnauthorizedException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserSessionRepository sessionRepository;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final Duration sessionTtl;

    public UserService(UserRepository userRepository,
                       UserSessionRepository sessionRepository,
                       @Value("${app.auth.session-ttl-days:30}") long sessionTtlDays) {
        this.userRepository = userRepository;
        this.sessionRepository = sessionRepository;
        this.sessionTtl = Duration.ofDays(sessionTtlDays);
    }

    /**
     * 注册成功即登录：返回的 token 与登录接口同构，前端可直接进入应用。
     */
    @Transactional
    public LoginResult register(RegisterForm form) {
        String username = form.username().trim();
        if (userRepository.existsByUsername(username)) {
            throw new ConflictException("该用户名已被注册");
        }

        User user = new User();
        user.setUsername(username);
        user.setPasswordHash(passwordEncoder.encode(form.password()));
        try {
            // saveAndFlush：把唯一索引冲突暴露在事务方法内，才能在这里转成可读文案
            userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e) {
            throw new ConflictException("该用户名已被注册");
        }

        return createSession(user);
    }

    @Transactional
    public LoginResult login(LoginForm form) {
        User user = userRepository.findByUsername(form.username().trim())
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(form.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException();
        }

        return createSession(user);
    }

    /**
     * 只作废当前 token 对应的会话，其它端登录态不受影响。
     */
    @Transactional
    public void logout(String token) {
        sessionRepository.deleteByToken(token);
    }

    @Transactional(readOnly = true)
    public UserInfo getCurrentUser() {
        Long userId = CurrentUserHolder.get();
        if (userId == null) {
            throw new UnauthorizedException("请先登录");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UnauthorizedException("登录已失效，请重新登录"));
        return toUserInfo(user);
    }

    private LoginResult createSession(User user) {
        Instant now = Instant.now();
        // 登录是低频操作，顺手清理过期会话，省掉定时任务
        sessionRepository.deleteByExpiresAtBefore(now);

        UserSession session = new UserSession();
        session.setToken(UUID.randomUUID().toString().replace("-", ""));
        session.setUserId(user.getId());
        session.setCreatedAt(now);
        session.setExpiresAt(now.plus(sessionTtl));
        sessionRepository.save(session);

        return new LoginResult(session.getToken(), toUserInfo(user));
    }

    private UserInfo toUserInfo(User user) {
        return new UserInfo(user.getId(), user.getUsername());
    }
}
