/** 拼接 className，过滤掉假值 */
export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}
