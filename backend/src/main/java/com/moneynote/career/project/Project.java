package com.moneynote.career.project;

import com.moneynote.career.user.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

/**
 * 项目经历，一条记录代表一个项目。
 * <p>
 * 只保留最小结构化骨架（名称、起止年月），项目角色与描述性内容统一保存在
 * {@code content} 的 Markdown 正文中，不再拆分背景/职责/技术栈/成果等字段，
 * 也不与工作经历建立关联。
 */
@Entity
@Table(name = "t_project")
@Getter
@Setter
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 所属用户（当前阶段等价于职业档案归属） */
    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /** 项目名称 */
    @Column(length = 255, nullable = false)
    private String name;

    /** 开始年份，如 2018 */
    @Column(name = "start_year", nullable = false)
    private Integer startYear;

    /** 开始月份，1-12 */
    @Column(name = "start_month", nullable = false)
    private Integer startMonth;

    /** 结束年份，为空表示进行中 / 至今 */
    @Column(name = "end_year")
    private Integer endYear;

    /** 结束月份，1-12；进行中时为空 */
    @Column(name = "end_month")
    private Integer endMonth;

    /**
     * 项目正文，Markdown 格式。
     * 只保存正文（项目背景、职责、成果等），不重复写入项目名称、角色与起止时间，
     * 展示时由前端拼装标题。
     */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    /** 排序 */
    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;
}
