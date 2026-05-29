const BASE = 'http://localhost:5000/api'

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.errors?.join(', ') || data.message || 'Request failed')
  return data
}

export const nominationsApi = {
  submit: (body) => request(`${BASE}/nominations`, { method: 'POST', body: JSON.stringify(body) }),
  getAll: ()     => request(`${BASE}/nominations`),
  remove: (id)   => request(`${BASE}/nominations/${id}`, { method: 'DELETE' }),
}

export const mkiApi = {
  submit: (body) => request(`${BASE}/mki`, { method: 'POST', body: JSON.stringify(body) }),
  getAll: ()     => request(`${BASE}/mki`),
  remove: (id)   => request(`${BASE}/mki/${id}`, { method: 'DELETE' }),
}

export const mcaApi = {
  submit: (body) => request(`${BASE}/mca`, { method: 'POST', body: JSON.stringify(body) }),
  getAll: ()     => request(`${BASE}/mca`),
  remove: (id)   => request(`${BASE}/mca/${id}`, { method: 'DELETE' }),
}
