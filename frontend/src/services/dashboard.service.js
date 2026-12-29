const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export async function getDashboardStats() {
  const response = await fetch(`${API_BASE}/api/dashboard`)
  let payload
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    throw new Error(
      payload?.message || `Failed to load dashboard stats (${response.status})`
    )
  }

  return payload
}
