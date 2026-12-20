import { cx } from '../../utils/cx.js'
import './Logo.css'

/**
 * Logo ·「年轮 / 阶梯」品牌标记（docs/视觉定位.md §6.1）
 * 三条由下至上逐渐变短的横杠 + 右上方一颗琥珀圆点；
 * 单色可读，小尺寸成立，不拉伸、不加投影 / 渐变 / 发光。
 */
export default function Logo({ size = 28, wordmark = true, className, ...rest }) {
  return (
    <span className={cx('ds-logo', className)} {...rest}>
      <svg
        className="ds-logo__mark"
        width={size}
        height={size}
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="9" y="31" width="30" height="5" rx="2.5" fill="currentColor" />
        <rect x="9" y="22" width="22" height="5" rx="2.5" fill="currentColor" opacity="0.72" />
        <rect x="9" y="13" width="14" height="5" rx="2.5" fill="currentColor" opacity="0.46" />
        <circle cx="35" cy="15.5" r="3.6" fill="var(--color-accent)" />
      </svg>
      {wordmark && <span className="ds-logo__wordmark">Career</span>}
    </span>
  )
}
