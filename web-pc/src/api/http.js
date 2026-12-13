const TOKEN_KEY = 'career.accessToken'

/**
 * 统一的接口失败异常：优先使用后端返回的可读文案，其次回退到 HTTP 状态。
 */
export class ApiError extends Error {
  constructor(message, status, violations) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.violations = violations ?? []
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

/**
 * 请求封装：注入 Bearer token，按统一响应约定解包。
 * 成功返回 data；失败抛 ApiError（携带 status 与逐字段校验明细）。
 */
export async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {}
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  const token = auth ? getToken() : null
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    // fetch 只有网络层失败才会 reject，没有 HTTP 响应可读
    throw new ApiError('网络连接失败，请检查网络后重试', 0)
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    // 空响应体或非 JSON（例如反向代理返回的 HTML 错误页），保持 payload 为 null
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(
      payload?.message ?? `请求失败（HTTP ${response.status}）`,
      response.status,
      payload?.violations,
    )
  }

  return payload?.data
}
