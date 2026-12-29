const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

async function handleResponse(response) {
  let payload
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message =
      payload?.message ||
      `Request failed with status ${response.status}`
    throw new Error(message)
  }

  return payload
}

export async function getItems(filters = {}) {
  const params = new URLSearchParams()

  if (filters.search && filters.search.trim()) {
    params.set('search', filters.search.trim())
  }
  if (filters.reportType && filters.reportType !== 'All') {
    params.set('reportType', filters.reportType)
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category)
  }
  if (filters.status && filters.status !== 'All') {
    params.set('status', filters.status)
  }

  const query = params.toString()
  const url = `${API_BASE}/api/items${query ? `?${query}` : ''}`
  const response = await fetch(url)
  return handleResponse(response)
}

export async function getItemById(id) {
  const response = await fetch(`${API_BASE}/api/items/${encodeURIComponent(id)}`)
  return handleResponse(response)
}

export async function createItem(itemData) {
  const response = await fetch(`${API_BASE}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  })
  return handleResponse(response)
}

export async function updateItem(id, updates) {
  const response = await fetch(`${API_BASE}/api/items/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  return handleResponse(response)
}

export async function deleteItem(id) {
  const response = await fetch(`${API_BASE}/api/items/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  return handleResponse(response)
}
