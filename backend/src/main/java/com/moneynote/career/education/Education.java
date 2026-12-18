package com.moneynote.career.education;

import com.moneynote.career.user.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

/**
 * 教育经历，一条记录代表一段教育经历。
 */
@Entity
@Table(name = "t_education")
@Getter
@Setter
public class Education {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属用户 */
    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /** 学校 */
    @Column(length = 255, nullable = false)
    private String school;

    /** 学历 */
    @Convert(converter = DegreeConverter.class)
    @Column(nullable = false)
    private Degree degree;

    /** 专业 */
    @Column(length = 255)
    private String major;

    /** 入学年份，如 2016 */
    @Column(name = "start_year", nullable = false)
    private Integer startYear;

    /** 毕业年份，如 2020；为空表示在读 / 至今 */
    @Column(name = "end_year")
    private Integer endYear;

    /** 补充描述 */
    @Column(columnDefinition = "TEXT")
    private String description;

    /** 排序 */
    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;
}
