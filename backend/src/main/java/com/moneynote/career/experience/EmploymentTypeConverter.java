package com.moneynote.career.experience;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * EmploymentType 与数据库数字编码互转。
 */
@Converter
public class EmploymentTypeConverter implements AttributeConverter<EmploymentType, Integer> {

    @Override
    public Integer convertToDatabaseColumn(EmploymentType type) {
        return type == null ? null : type.getCode();
    }

    @Override
    public EmploymentType convertToEntityAttribute(Integer code) {
        return code == null ? null : EmploymentType.fromCode(code);
    }
}
