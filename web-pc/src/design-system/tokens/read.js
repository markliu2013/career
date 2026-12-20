/**
 * 读取当前生效的 CSS Token 值（例如 Playground 展示真实色值）。
 * 必须在 <html data-theme="..."> 已应用后调用；返回值已 trim。
 */
export function readToken(name) {
  if (typeof window === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export function readTokens(names) {
  if (typeof window === 'undefined') return {}
  const styles = getComputedStyle(document.documentElement)
  return Object.fromEntries(names.map((name) => [name, styles.getPropertyValue(name).trim()]))
}
