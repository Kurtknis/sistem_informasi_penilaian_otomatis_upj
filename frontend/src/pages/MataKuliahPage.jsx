import { useCallback, useEffect, useState } from 'react'
import ConfirmModal from '../components/ConfirmModal'
import MataKuliahForm from '../components/mataKuliah/MataKuliahForm'
import MataKuliahTable from '../components/mataKuliah/MataKuliahTable'
import {
  createMataKuliah,
  deleteMataKuliah,
  getMataKuliahs,
  updateMataKuliah,
} from '../services/mataKuliahService'

const defaultMeta = {
  current_page: 1,
  last_page: 1,
  per_page: 10,
  total: 0,
}

function getErrorMessage(error) {
  return error?.response?.data?.message || 'Terjadi kesalahan. Silakan coba lagi.'
}

function MataKuliahPage() {
  const [mataKuliahs, setMataKuliahs] = useState([])
  const [meta, setMeta] = useState(defaultMeta)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [selectedMataKuliah, setSelectedMataKuliah] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [formVersion, setFormVersion] = useState(0)
  const [apiErrors, setApiErrors] = useState({})
  const [alert, setAlert] = useState(null)

  const fetchMataKuliahs = useCallback(async () => {
    try {
      const response = await getMataKuliahs({ page, search, per_page: 10 })
      setMataKuliahs(response.data.data || [])
      setMeta(response.data.meta || defaultMeta)
    } catch (error) {
      setAlert({ type: 'danger', message: getErrorMessage(error) })
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchMataKuliahs()
  }, [fetchMataKuliahs])

  function handleSearch(event) {
    event.preventDefault()
    setLoading(true)
    setPage(1)
    setSearch(searchInput.trim())
  }

  function resetForm() {
    setSelectedMataKuliah(null)
    setApiErrors({})
    setFormVersion((current) => current + 1)
  }

  async function handleSubmit(payload) {
    if (submitting) return

    setSubmitting(true)
    setApiErrors({})
    setAlert(null)

    try {
      const response = selectedMataKuliah
        ? await updateMataKuliah(selectedMataKuliah.id, payload)
        : await createMataKuliah(payload)

      setAlert({ type: 'success', message: response.data.message })
      resetForm()
      setLoading(true)
      await fetchMataKuliahs()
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
      const response = await deleteMataKuliah(pendingDelete.id)
      setAlert({ type: 'success', message: response.data.message })
      setPendingDelete(null)
      if (mataKuliahs.length === 1 && page > 1) {
        setLoading(true)
        setPage((current) => current - 1)
      } else {
        setLoading(true)
        await fetchMataKuliahs()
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
          <div className="text-uppercase text-muted small fw-semibold">Mata Kuliah</div>
          <h2 className="h3 mb-1">Manajemen Data Mata Kuliah</h2>
          <p className="text-muted mb-0">Kelola data mata kuliah yang akan dipakai pada modul penilaian.</p>
        </div>
        <button type="button" onClick={resetForm} className="btn btn-primary">
          Data Baru
        </button>
      </div>

      {alert && <div className={`alert alert-${alert.type}`} role="alert">{alert.message}</div>}

      <div className="row g-4">
        <div className="col-xl-4">
          <MataKuliahForm
            key={selectedMataKuliah ? `edit-${selectedMataKuliah.id}` : `create-${formVersion}`}
            initialData={selectedMataKuliah}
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
                  placeholder="Cari kode atau nama mata kuliah"
                  className="form-control"
                />
                <button type="submit" className="btn btn-outline-primary">Cari</button>
              </div>
            </div>
          </form>

          <MataKuliahTable
            deletingId={deletingId}
            items={mataKuliahs}
            loading={loading}
            onDelete={setPendingDelete}
            onEdit={(mataKuliah) => {
              setSelectedMataKuliah(mataKuliah)
              setApiErrors({})
              setFormVersion((current) => current + 1)
            }}
          />

          <div className="card content-card mt-3">
            <div className="card-body d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
              <span className="text-muted">
                Total {meta.total} data, halaman {meta.current_page} dari {meta.last_page}
              </span>
              <nav aria-label="Pagination mata kuliah">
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
        title="Hapus Mata Kuliah"
        body={pendingDelete ? `Hapus mata kuliah ${pendingDelete.nama_mk}?` : ''}
        loading={Boolean(deletingId)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </section>
  )
}

export default MataKuliahPage
