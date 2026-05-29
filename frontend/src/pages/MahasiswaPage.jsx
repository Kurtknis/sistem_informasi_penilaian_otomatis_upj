import { useCallback, useEffect, useState } from 'react'
import ConfirmModal from '../components/ConfirmModal'
import MahasiswaForm from '../components/mahasiswa/MahasiswaForm'
import MahasiswaTable from '../components/mahasiswa/MahasiswaTable'
import {
  createMahasiswa,
  deleteMahasiswa,
  getMahasiswas,
  updateMahasiswa,
} from '../services/mahasiswaService'

const defaultMeta = {
  current_page: 1,
  last_page: 1,
  per_page: 10,
  total: 0,
}

function getErrorMessage(error) {
  return error?.response?.data?.message || 'Terjadi kesalahan. Silakan coba lagi.'
}

function MahasiswaPage() {
  const [mahasiswas, setMahasiswas] = useState([])
  const [meta, setMeta] = useState(defaultMeta)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [formVersion, setFormVersion] = useState(0)
  const [apiErrors, setApiErrors] = useState({})
  const [alert, setAlert] = useState(null)

  const fetchMahasiswas = useCallback(async () => {
    try {
      const response = await getMahasiswas({ page, search, per_page: 10 })
      setMahasiswas(response.data.data || [])
      setMeta(response.data.meta || defaultMeta)
    } catch (error) {
      setAlert({ type: 'danger', message: getErrorMessage(error) })
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchMahasiswas()
  }, [fetchMahasiswas])

  function handleSearch(event) {
    event.preventDefault()
    setLoading(true)
    setPage(1)
    setSearch(searchInput.trim())
  }

  function resetForm() {
    setSelectedMahasiswa(null)
    setApiErrors({})
    setFormVersion((current) => current + 1)
  }

  async function handleSubmit(payload) {
    if (submitting) return

    setSubmitting(true)
    setApiErrors({})
    setAlert(null)

    try {
      const response = selectedMahasiswa
        ? await updateMahasiswa(selectedMahasiswa.id, payload)
        : await createMahasiswa(payload)

      setAlert({ type: 'success', message: response.data.message })
      resetForm()
      setLoading(true)
      await fetchMahasiswas()
    } catch (error) {
      if (error?.response?.status === 422) {
        setApiErrors(error.response.data.errors || {})
      }
      setAlert({ type: 'danger', message: getErrorMessage(error) })
    } finally {
      setSubmitting(false)
    }
  }

  async function confirmDelete() {
    if (!pendingDelete || deletingId) return

    setDeletingId(pendingDelete.id)
    setAlert(null)

    try {
      const response = await deleteMahasiswa(pendingDelete.id)
      setAlert({ type: 'success', message: response.data.message })
      setPendingDelete(null)
      if (mahasiswas.length === 1 && page > 1) {
        setLoading(true)
        setPage((current) => current - 1)
      } else {
        setLoading(true)
        await fetchMahasiswas()
      }
    } catch (error) {
      setAlert({ type: 'danger', message: getErrorMessage(error) })
    } finally {
      setDeletingId(null)
    }
  }

  const canGoPrevious = meta.current_page > 1
  const canGoNext = meta.current_page < meta.last_page

  return (
    <section>
      <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
        <div>
          <div className="text-uppercase text-muted small fw-semibold">Mahasiswa</div>
          <h2 className="h3 mb-1">Manajemen Data Mahasiswa</h2>
          <p className="text-muted mb-0">Kelola data dasar mahasiswa untuk fondasi penilaian akademik.</p>
        </div>
        <button type="button" onClick={resetForm} className="btn btn-primary">
          Data Baru
        </button>
      </div>

      {alert && <div className={`alert alert-${alert.type}`} role="alert">{alert.message}</div>}

      <div className="row g-4">
        <div className="col-xl-4">
          <MahasiswaForm
            key={selectedMahasiswa ? `edit-${selectedMahasiswa.id}` : `create-${formVersion}`}
            initialData={selectedMahasiswa}
            apiErrors={apiErrors}
            isSubmitting={submitting}
            onCancel={resetForm}
            onSubmit={handleSubmit}
          />
        </div>

        <div className="col-xl-8">
          <form onSubmit={handleSearch} className="card content-card mb-3">
            <div className="card-body">
              <div className="input-group">
                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Cari nama atau NIM"
                  className="form-control"
                />
                <button type="submit" className="btn btn-outline-primary">Cari</button>
              </div>
            </div>
          </form>

          <MahasiswaTable
            deletingId={deletingId}
            items={mahasiswas}
            loading={loading}
            onDelete={setPendingDelete}
            onEdit={(mahasiswa) => {
              setSelectedMahasiswa(mahasiswa)
              setApiErrors({})
              setFormVersion((current) => current + 1)
            }}
          />

          <div className="card content-card mt-3">
            <div className="card-body d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
              <span className="text-muted">
                Total {meta.total} data, halaman {meta.current_page} dari {meta.last_page}
              </span>
              <nav aria-label="Pagination mahasiswa">
                <ul className="pagination mb-0">
                  <li className={`page-item ${!canGoPrevious || loading ? 'disabled' : ''}`}>
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => {
                        setLoading(true)
                        setPage((current) => Math.max(1, current - 1))
                      }}
                    >
                      Previous
                    </button>
                  </li>
                  <li className={`page-item ${!canGoNext || loading ? 'disabled' : ''}`}>
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => {
                        setLoading(true)
                        setPage((current) => current + 1)
                      }}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        show={Boolean(pendingDelete)}
        title="Hapus Mahasiswa"
        body={pendingDelete ? `Hapus data ${pendingDelete.nama}?` : ''}
        loading={Boolean(deletingId)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </section>
  )
}

export default MahasiswaPage
