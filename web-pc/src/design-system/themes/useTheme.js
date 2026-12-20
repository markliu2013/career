import { useCallback, useEffect, useState } from 'react'
import { getThemeSnapshot, setThemeMode, subscribeTheme } from './theme.js'

/**
 * 读取 / 切换主题：
 *   const { mode, resolved, setMode } = useTheme()
 * mode 为用户选择（light / dark / system），resolved 为实际生效主题（light / dark）。
 */
export function useTheme() {
  const [snapshot, setSnapshot] = useState(getThemeSnapshot)

  useEffect(() => subscribeTheme(setSnapshot), [])

  const setMode = useCallback((next) => setThemeMode(next), [])

  return { mode: snapshot.mode, resolved: snapshot.resolved, setMode }
}
