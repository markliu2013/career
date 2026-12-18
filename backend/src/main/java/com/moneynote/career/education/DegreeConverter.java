package com.moneynote.career.education;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * Degree 与数据库数字编码互转。
 */
@Converter
public class DegreeConverter implements AttributeConverter<Degree, Integer> {

    @Override
    public Integer convertToDatabaseColumn(Degree degree) {
        return degree == null ? null : degree.getCode();
    }

    @Override
    public Degree convertToEntityAttribute(Integer code) {
        return code == null ? null : Degree.fromCode(code);
    }
}
