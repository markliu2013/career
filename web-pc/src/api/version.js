export async function getVersion() {
  const response = await fetch('/api/version')

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  const body = await response.json()
  if (!body.success) {
    throw new Error(body.message || '请求失败')
  }

  return body.data
}
