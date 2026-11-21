import { useEffect, useState } from 'react'
import { getVersion } from './api/version.js'

export default function App() {
  const [version, setVersion] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    getVersion()
      .then((data) => {
        if (!cancelled) setVersion(data.version)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="page">
      <h1>Career</h1>
      <p className="subtitle">个人职业资产与求职管理平台</p>

      <section className="version-card">
        <span className="label">后端版本</span>
        {error ? (
          <span className="error">加载失败：{error}</span>
        ) : (
          <strong className="value">{version ?? '加载中…'}</strong>
        )}
      </section>
    </main>
  )
}
