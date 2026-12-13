import { useEffect, useState } from 'react'
import { getVersion } from '../api/version.js'

/**
 * 登录页角落的版本号。纯装饰信息，取不到就不显示，不打断登录流程。
 */
export default function VersionBadge() {
  const [version, setVersion] = useState(null)

  useEffect(() => {
    let cancelled = false

    getVersion()
      .then((data) => {
        if (!cancelled) setVersion(data.version)
      })
      .catch(() => {
        // 版本号缺失不影响任何功能，这里不提示也不重试
      })

    return () => {
      cancelled = true
    }
  }, [])

  return <span className="auth__version">{version ? `v${version}` : ''}</span>
}
