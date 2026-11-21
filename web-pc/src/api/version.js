export async function getVersion() {
  const response = await fetch('/api/version')

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }

  return response.json()
}
