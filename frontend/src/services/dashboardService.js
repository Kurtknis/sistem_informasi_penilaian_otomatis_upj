import httpClient from '../api/httpClient'

export function getDashboardStats() {
  return httpClient.get('/dashboard/stats')
}
