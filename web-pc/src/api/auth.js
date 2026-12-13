import { clearToken, request, setToken } from './http.js'

export async function login({ username, password }) {
  const result = await request('/api/auth/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  })
  setToken(result.accessToken)
  return result
}

export async function register({ username, password }) {
  const result = await request('/api/auth/register', {
    method: 'POST',
    body: { username, password },
    auth: false,
  })
  setToken(result.accessToken)
  return result
}

export function getCurrentUser() {
  return request('/api/auth/me')
}

export async function logout() {
  try {
    await request('/api/auth/logout', { method: 'POST' })
  } finally {
    // 无论服务端是否成功作废，本地登录态都必须清掉
    clearToken()
  }
}
