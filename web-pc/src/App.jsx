import { useEffect, useState } from 'react'
import { getCurrentUser, logout } from './api/auth.js'
import { clearToken, getToken } from './api/http.js'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

export default function App() {
  // 本地有 token 时先校验再决定进哪个界面，避免刷新时闪一下登录页
  const [status, setStatus] = useState(() => (getToken() ? 'checking' : 'guest'))
  const [user, setUser] = useState(null)
  const [view, setView] = useState('login')

  useEffect(() => {
    if (!getToken()) return

    let cancelled = false
    getCurrentUser()
      .then((current) => {
        if (cancelled) return
        setUser(current)
        setStatus('authed')
      })
      .catch(() => {
        // token 失效或后端不可用都退回登录页；token 在本地清除
        if (cancelled) return
        clearToken()
        setStatus('guest')
      })

    return () => {
      cancelled = true
    }
  }, [])

  function handleAuthed(result) {
    setUser(result.user)
    setStatus('authed')
  }

  async function handleLogout() {
    try {
      await logout()
    } catch {
      // 登出接口失败不该把用户困在页面里，本地 token 已由 logout 清除
    }
    setUser(null)
    setView('login')
    setStatus('guest')
  }

  if (status === 'checking') {
    return <div className="splash">正在恢复登录状态…</div>
  }

  if (status === 'authed') {
    return <HomePage user={user} onLogout={handleLogout} />
  }

  if (view === 'register') {
    return <RegisterPage onAuthed={handleAuthed} onSwitch={() => setView('login')} />
  }

  return <LoginPage onAuthed={handleAuthed} onSwitch={() => setView('register')} />
}
