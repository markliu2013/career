import { forwardRef, useId } from 'react'
import { cx } from '../../utils/cx.js'
import './Input.css'

/**
 * Input · 基础输入框（自带 label / hint / error 的字段结构）
 * size: sm (28px) | md (36px) | lg (44px)
 * 状态：default / hover / focus / invalid(error) / disabled
 */
const Input = forwardRef(function Input(
  {
    label,
    hint,
    error,
    size = 'md',
    id,
    className,
    disabled = false,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId()
  const inputId = id || autoId
  const message = error || hint
  const messageId = message ? `${inputId}-message` : undefined
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cx('ds-field', className)}>
      {label && (
        <label className="ds-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={cx('ds-input', `ds-input--${size}`, error && 'is-invalid')}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {message && (
        <p id={messageId} className={cx('ds-field__message', error && 'is-error')}>
          {message}
        </p>
      )}
    </div>
  )
})

export default Input
