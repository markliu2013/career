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

    @Column(length = 16, unique = true, nullable = false)
    private  String username;

    @Column(length = 128, nullable = false)
    private String password;

    // 包含简历的个人基本信息
    @Column(length = 16, unique = false, nullable = true)
    private String fullName; //简历显示的名字

    @Column(length = 16, unique = false, nullable = true)
    private String email;

    @Column(length = 16, unique = false, nullable = true)
    private String phone;

    @Column(length = 16, unique = false, nullable = true)
    private String city; //所在城市

    @Column(length = 16, unique = false, nullable = true)
    private String website;

    @Column(length = 16, unique = false, nullable = true)
    private String linkedin;

    @Column(length = 16, unique = false, nullable = true)
    private String github;


}
