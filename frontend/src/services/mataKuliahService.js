import httpClient from '../api/httpClient'

export function getMataKuliahs(params = {}) {
  return httpClient.get('/mata-kuliahs', { params })
}

export function createMataKuliah(payload) {
  return httpClient.post('/mata-kuliahs', payload)
}

export function updateMataKuliah(id, payload) {
  return httpClient.put(`/mata-kuliahs/${id}`, payload)
}

export function deleteMataKuliah(id) {
  return httpClient.delete(`/mata-kuliahs/${id}`)
}
