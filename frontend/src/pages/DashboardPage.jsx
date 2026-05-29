import { useEffect, useState } from 'react'
import httpClient from '../api/httpClient'
import StatusBadge from '../components/StatusBadge'
import { getDashboardStats } from '../services/dashboardService'

const defaultStats = {
  total_mahasiswa: 0,
  total_mata_kuliah: 0,
  total_nilai: 0,
}

function DashboardPage() {
  const [apiStatus, setApiStatus] = useState('checking')
  const [stats, setStats] = useState(defaultStats)
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    let isMounted = true

    httpClient
      .get('/health')
      .then(() => {
        if (isMounted) setApiStatus('connected')
      })
      .catch(() => {
        if (isMounted) setApiStatus('offline')
      })

    getDashboardStats()
      .then((response) => {
        if (isMounted) setStats(response.data.data || defaultStats)
      })
      .finally(() => {
        if (isMounted) setLoadingStats(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const badgeTone = apiStatus === 'connected' ? 'success' : apiStatus === 'offline' ? 'warning' : 'secondary'
  const badgeText = apiStatus === 'connected' ? 'API connected' : apiStatus === 'offline' ? 'API offline' : 'Checking API'

  return (
    <section>
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
        <div>
          <div className="text-uppercase text-muted small fw-semibold">Dashboard</div>
          <h2 className="h3 mb-1">Ringkasan Sistem Akademik</h2>
          <p className="text-muted mb-0">
            Pantau data utama mahasiswa, mata kuliah, dan nilai akademik.
          </p>
        </div>
        <StatusBadge tone={badgeTone}>{badgeText}</StatusBadge>
      </div>

      <div className="row g-3">
        {[
          ['Total Mahasiswa', stats.total_mahasiswa],
          ['Total Mata Kuliah', stats.total_mata_kuliah],
          ['Total Nilai', stats.total_nilai],
        ].map(([title, value]) => (
          <div className="col-md-4" key={title}>
            <div className="card content-card h-100">
              <div className="card-body">
                <div className="text-uppercase text-muted small fw-semibold">{title}</div>
                <div className="display-6 fw-semibold mt-2">{loadingStats ? '-' : value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default DashboardPage
