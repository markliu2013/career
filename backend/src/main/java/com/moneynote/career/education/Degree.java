package com.moneynote.career.education;

import lombok.Getter;

/**
 * 学历层次。数据库存储数字编码（见 {@link DegreeConverter}），展示文案取 label。
 */
@Getter
public enum Degree {

    HIGH_SCHOOL(1, "高中/中专及以下"),
    ASSOCIATE(2, "大专"),
    BACHELOR(3, "本科"),
    MASTER(4, "硕士"),
    DOCTOR(5, "博士"),
    OTHER(6, "其他");

    private final int code;
    private final String label;

    Degree(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public static Degree fromCode(int code) {
        for (Degree degree : values()) {
            if (degree.code == code) {
                return degree;
            }
        }
        throw new IllegalArgumentException("Unknown degree code: " + code);
    }
}
