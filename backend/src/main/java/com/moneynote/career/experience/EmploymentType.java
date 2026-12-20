package com.moneynote.career.experience;

import lombok.Getter;

/**
 * 工作性质。数据库存储数字编码（见 {@link EmploymentTypeConverter}），展示文案取 label。
 */
@Getter
public enum EmploymentType {

    FULL_TIME(1, "全职"),
    PART_TIME(2, "兼职"),
    INTERNSHIP(3, "实习"),
    CONTRACT(4, "合同制"),
    FREELANCE(5, "自由职业"),
    OTHER(9, "其他");

    private final int code;
    private final String label;

    EmploymentType(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public static EmploymentType fromCode(int code) {
        for (EmploymentType type : values()) {
            if (type.code == code) {
                return type;
            }
        }
        throw new IllegalArgumentException("Unknown employment type code: " + code);
    }
}
