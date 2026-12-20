import { useEffect, useState } from 'react'
import HomePage from './pages/Home/index.js'
import DesignSystemPage from './pages/DesignSystem/index.js'

/**
 * 极简 hash 路由（不引入路由库）：
 *   #/                首页
 *   #/design-system   Design System Playground
 * 使用 hash 是因为生产环境由 Spring Boot 托管静态资源，无需为 SPA 配置 history fallback。
 */
function getRoute() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash === '/design-system' ? 'design-system' : 'home'
}

export default function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route === 'design-system' ? <DesignSystemPage /> : <HomePage />
}
