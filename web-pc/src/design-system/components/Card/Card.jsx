import { cx } from '../../utils/cx.js'
import './Card.css'

/**
 * Card · 容器卡片（边框为主，轻微阴影）
 * padding: sm (16px) | md (24px) | lg (32px)
 * 结构：可选 header（title / subtitle / extra）+ children + 可选 footer
 */
export default function Card({
  as: Root = 'section',
  title,
  subtitle,
  extra,
  footer,
  padding = 'md',
  className,
  children,
  ...rest
}) {
  const hasHeader = Boolean(title || subtitle || extra)

  return (
    <Root className={cx('ds-card', `ds-card--${padding}`, className)} {...rest}>
      {hasHeader && (
        <header className="ds-card__header">
          <div className="ds-card__heading">
            {title && <h3 className="ds-card__title">{title}</h3>}
            {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
          </div>
          {extra && <div className="ds-card__extra">{extra}</div>}
        </header>
      )}
      {children}
      {footer && <footer className="ds-card__footer">{footer}</footer>}
    </Root>
  )
}
