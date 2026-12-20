/**
 * 断点的 JS 镜像，仅用于 matchMedia 等运行时判断。
 * CSS 媒体查询无法读取自定义属性，样式里请直接写数值（见 tokens/layout.css）。
 */
export const breakpoints = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  '2xl': 1440
}

/** 生成 min-width 媒体查询字符串：matchMedia(mq('lg')).matches */
export function mq(key) {
  const value = breakpoints[key]
  if (value == null) throw new Error(`Unknown breakpoint: ${key}`)
  return `(min-width: ${value}px)`
}
