/**
 * 登录后的工作区。当前只保留外壳，内容区留空，后续按能力域填充。
 */
export default function HomePage({ user, onLogout }) {
  return (
    <div className="app">
      <header className="topbar">
        <span className="topbar__brand">CAREER</span>
        <div className="topbar__right">
          <span className="topbar__user">{user.username}</span>
          <button className="btn btn--ghost" type="button" onClick={onLogout}>
            退出登录
          </button>
        </div>
      </header>

      <main className="workspace">
        <p className="workspace__empty">这里还是空的</p>
      </main>
    </div>
  )
}
