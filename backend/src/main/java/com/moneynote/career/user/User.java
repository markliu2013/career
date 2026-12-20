package com.moneynote.career.user;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "t_user")
@Getter
@Setter
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 64, unique = true, nullable = false)
    private String username;

    /** 存储密码哈希（如 BCrypt），不落明文 */
    @Column(length = 128, nullable = false)
    private String password;

    // 包含简历的个人基本信息
    @Column(length = 64)
    private String fullName; //简历显示的名字

    @Column(length = 254, unique = true)
    private String email;

    @Column(length = 32)
    private String phone;

    @Column(length = 100)
    private String city; //所在城市

    @Column(length = 512)
    private String website;

    @Column(length = 255)
    private String linkedin;

    @Column(length = 128)
    private String github;

}
