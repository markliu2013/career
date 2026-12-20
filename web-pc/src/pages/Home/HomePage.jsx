import { useEffect, useState } from 'react'
import { getVersion } from '../../api/version.js'
import { Card, Logo, Tag } from '../../design-system/index.js'
import './HomePage.css'

export default function HomePage() {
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
    <main className="home">
      <div className="home__inner">
        <Logo size={32} />
        <p className="text-eyebrow home__eyebrow">Personal Career OS</p>
        <h1 className="text-display home__title">
          先记录，
          <br />
          需要时再生成<span className="home__dot">。</span>
        </h1>
        <p className="text-body-lg home__lead">
          Career 是一个长期积累的职业资产账户。简历只是某个岗位的输出视图，不是职业信息的载体。
        </p>

        <Card className="home__version" padding="sm">
          <div className="home__version-row">
            <div className="home__version-meta">
              <p className="text-small home__version-label">后端版本</p>
              <p className="text-caption home__version-api">GET /api/version</p>
            </div>
            {error ? (
              <Tag tone="danger" dot>
                未连接
              </Tag>
            ) : (
              <span className="text-mono home__version-value">{version ?? '加载中…'}</span>
            )}
          </div>
          {error && <p className="text-caption home__error">加载失败：{error}</p>}
        </Card>

        <p className="text-small home__hint">
          设计系统已就位：<a href="#/design-system">打开 Design System Playground →</a>
        </p>
      </div>
    </main>
  )
}
