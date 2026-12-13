import VersionBadge from './VersionBadge.jsx'

/**
 * 登录 / 注册共用的版式：左侧品牌区（窄屏隐藏），右侧表单区。
 */
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth">
      <aside className="auth__brand">
        <div>
          <span className="auth__logo">CAREER</span>
          <p className="auth__tagline">
            记录职业经历，
            <br />
            积累个人价值。
          </p>
          <ul className="auth__points">
            <li>持续记录，不再从零写简历</li>
            <li>按目标职位输出定制简历</li>
            <li>职业数据归你所有，可随时导出</li>
          </ul>
        </div>
        <VersionBadge />
      </aside>

      <main className="auth__panel">
        <div className="auth__card">
          <h1 className="auth__title">{title}</h1>
          <p className="auth__subtitle">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  )
}
