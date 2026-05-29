import httpClient from '../api/httpClient'

export function getMahasiswas(params = {}) {
  return httpClient.get('/mahasiswas', { params })
}

export function createMahasiswa(payload) {
  return httpClient.post('/mahasiswas', payload)
}

export function updateMahasiswa(id, payload) {
  return httpClient.put(`/mahasiswas/${id}`, payload)
}

export function deleteMahasiswa(id) {
  return httpClient.delete(`/mahasiswas/${id}`)
}
