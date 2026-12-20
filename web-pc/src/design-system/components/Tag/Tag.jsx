import { cx } from '../../utils/cx.js'
import './Tag.css'

/**
 * Tag · 标签
 * tone: neutral | primary | accent | success | warning | danger | info
 * size: sm (20px) | md (24px)
 * 圆角使用 radius-sm（小控件 / 标签），不使用胶囊化圆角；dot 用于状态点。
 */
export default function Tag({ tone = 'neutral', size = 'md', dot = false, className, children, ...rest }) {
  return (
    <span className={cx('ds-tag', `ds-tag--${tone}`, `ds-tag--${size}`, className)} {...rest}>
      {dot && <span className="ds-tag__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
