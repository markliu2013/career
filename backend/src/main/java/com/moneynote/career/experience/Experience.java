package com.moneynote.career.experience;

import com.moneynote.career.user.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

/**
 * 工作经历，一条记录代表在一家公司的一个任职阶段。
 * <p>
 * 同一用户在同一家公司担任过多个职位时，按任职阶段拆成多条记录（company_name + position + 起止时间），
 * 不对 (user_id, company_name) 做唯一约束；展示层如需合并公司，按 company_name 分组即可。
 */
@Entity
@Table(name = "t_experience")
@Getter
@Setter
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属用户 */
    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /** 公司名称 */
    @Column(name = "company_name", length = 255, nullable = false)
    private String companyName;

    /** 公司行业 */
    @Column(name = "company_industry", length = 100)
    private String companyIndustry;

    /** 职位 */
    @Column(length = 255, nullable = false)
    private String position;

    /** 部门 */
    @Column(length = 255)
    private String department;

    /** 工作性质 */
    @Convert(converter = EmploymentTypeConverter.class)
    @Column(name = "employment_type")
    private EmploymentType employmentType;

    /** 工作城市 */
    @Column(length = 100)
    private String city;

    /** 入职年份，如 2019 */
    @Column(name = "start_year", nullable = false)
    private Integer startYear;

    /** 入职月份，1-12 */
    @Column(name = "start_month", nullable = false)
    private Integer startMonth;

    /** 离职年份，为空表示在职 / 至今 */
    @Column(name = "end_year")
    private Integer endYear;

    /** 离职月份，1-12；在职时为空 */
    @Column(name = "end_month")
    private Integer endMonth;

    /** 是否在职 */
    @Column(name = "is_current", nullable = false)
    private Boolean isCurrent = false;

    /** 工作描述 */
    @Column(columnDefinition = "TEXT")
    private String description;

    /** 排序 */
    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;
}
