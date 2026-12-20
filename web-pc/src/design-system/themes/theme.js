/**
 * 主题模式管理：Light / Dark / System 三模式。
 * - 用户选择（mode）存 localStorage：'light' | 'dark' | 'system'
 * - 实际生效主题（resolved）写到 <html data-theme="light|dark">，CSS 只感知 resolved
 * - System 模式跟随 prefers-color-scheme 实时变化
 */
const STORAGE_KEY = 'career-theme'
const DEFAULT_MODE = 'system'

export const THEME_MODES = ['light', 'dark', 'system']

const listeners = new Set()
let initialized = false
let currentMode = DEFAULT_MODE

function isMode(value) {
  return THEME_MODES.includes(value)
}

function getDarkMediaQuery() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return null
  return window.matchMedia('(prefers-color-scheme: dark)')
}

export function getStoredMode() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isMode(stored) ? stored : DEFAULT_MODE
  } catch {
    return DEFAULT_MODE
  }
}

/** 把模式解析成实际生效主题：'light' | 'dark' */
export function resolveTheme(mode) {
  if (mode === 'dark') return 'dark'
  if (mode === 'light') return 'light'
  const media = getDarkMediaQuery()
  return media && media.matches ? 'dark' : 'light'
}

/** 把解析后的主题写到 <html data-theme>，返回实际生效主题 */
export function applyTheme(mode) {
  const resolved = resolveTheme(mode)
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolved)
  }
  return resolved
}

export function getThemeMode() {
  return initialized ? currentMode : getStoredMode()
}

export function getThemeSnapshot() {
  const mode = getThemeMode()
  return { mode, resolved: resolveTheme(mode) }
}

function notify() {
  const snapshot = getThemeSnapshot()
  listeners.forEach((listener) => listener(snapshot))
}

/** 切换主题模式并持久化（供 UI 调用） */
export function setThemeMode(mode) {
  if (!isMode(mode)) return
  currentMode = mode
  try {
    window.localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    /* 隐私模式下写入失败时忽略，仅本次会话生效 */
  }
  applyTheme(mode)
  notify()
}

/**
 * 应用启动时调用一次（main.jsx）：
 * 读取本地偏好 → 应用主题 → 监听系统主题变化与跨标签页同步。
 */
export function initTheme() {
  currentMode = getStoredMode()
  applyTheme(currentMode)

  if (initialized || typeof window === 'undefined') return
  initialized = true

  const media = getDarkMediaQuery()
  if (media) {
    const onSystemChange = () => {
      if (currentMode !== 'system') return
      applyTheme('system')
      notify()
    }
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onSystemChange)
    } else if (typeof media.addListener === 'function') {
      media.addListener(onSystemChange)
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return
    currentMode = getStoredMode()
    applyTheme(currentMode)
    notify()
  })
}

/** 订阅主题变化，返回取消订阅函数 */
export function subscribeTheme(listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
