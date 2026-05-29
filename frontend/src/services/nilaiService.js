import httpClient from '../api/httpClient'

export function getNilais(params = {}) {
  return httpClient.get('/nilais', { params })
}

export function createNilai(payload) {
  return httpClient.post('/nilais', payload)
}

export function updateNilai(id, payload) {
  return httpClient.put(`/nilais/${id}`, payload)
}

export function deleteNilai(id) {
  return httpClient.delete(`/nilais/${id}`)
}
