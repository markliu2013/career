import { forwardRef } from 'react'
import { cx } from '../../utils/cx.js'
import './Button.css'

/**
 * Button · 基础按钮
 * variant: primary | secondary | danger | text
 * size:    sm (28px) | md (36px) | lg (44px)
 * 状态：default / hover / active / focus-visible / disabled / loading
 * 规则：一屏只允许一个实心主按钮（docs/视觉定位.md §4.1）
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        loading && 'is-loading',
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="ds-button__spinner" aria-hidden="true" />}
      <span className="ds-button__label">{children}</span>
    </button>
  )
})

export default Button
