package com.moneynote.career.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.Optional;

public interface UserSessionRepository extends JpaRepository<UserSession, Long> {

    Optional<UserSession> findByToken(String token);

    long deleteByToken(String token);

    long deleteByExpiresAtBefore(Instant time);
}
