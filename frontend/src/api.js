const json = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

async function request(url, opts) {
  const res = await fetch(url, opts)
  if (!res.ok) {
    const detail = await res.json().catch(() => ({}))
    throw new Error(detail.detail || `Erro ${res.status}`)
  }
  return res.json()
}

export const api = {
  getState: () => request('/api/state'),
  saveSettings: (settings) => request('/api/settings', json('PUT', settings)),
  geocode: (q) => request(`/api/geocode?q=${encodeURIComponent(q)}`),
  createProgram: (program) => request('/api/programs', json('POST', program)),
  deleteProgram: (id) => request(`/api/programs/${id}`, { method: 'DELETE' }),
  addToDay: (item) => request('/api/schedule', json('POST', item)),
  patchItem: (id, patch) => request(`/api/schedule/${id}`, json('PATCH', patch)),
  removeItem: (id) => request(`/api/schedule/${id}`, { method: 'DELETE' }),
}

/** Distância em linha reta (km) — fórmula de Haversine. */
export function haversineKm(a, b) {
  const rad = (d) => (d * Math.PI) / 180
  const R = 6371
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export const fmtKm = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`)
