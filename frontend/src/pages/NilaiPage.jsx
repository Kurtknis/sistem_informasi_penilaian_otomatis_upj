import { useCallback, useEffect, useState } from 'react'
import ConfirmModal from '../components/ConfirmModal'
import NilaiForm from '../components/nilai/NilaiForm'
import NilaiTable from '../components/nilai/NilaiTable'
import { getMahasiswas } from '../services/mahasiswaService'
import { getMataKuliahs } from '../services/mataKuliahService'
import {
  createNilai,
  deleteNilai,
  getNilais,
  updateNilai,
} from '../services/nilaiService'

const defaultMeta = {
  current_page: 1,
  last_page: 1,
  per_page: 10,
  total: 0,
}

function getErrorMessage(error) {
  return error?.response?.data?.message || 'Terjadi kesalahan. Silakan coba lagi.'
}

function NilaiPage() {
  const [nilais, setNilais] = useState([])
  const [mahasiswas, setMahasiswas] = useState([])
  const [mataKuliahs, setMataKuliahs] = useState([])
  const [meta, setMeta] = useState(defaultMeta)
  const [page, setPage] = useState(1)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [mataKuliahFilter, setMataKuliahFilter] = useState('')
  const [selectedNilai, setSelectedNilai] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingOptions, setLoadingOptions] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [formVersion, setFormVersion] = useState(0)
  const [apiErrors, setApiErrors] = useState({})
  const [alert, setAlert] = useState(null)

  const fetchNilais = useCallback(async () => {
    try {
      const response = await getNilais({
        page,
        search,
        mata_kuliah_id: mataKuliahFilter,
        per_page: 10,
      })
      setNilais(response.data.data || [])
      setMeta(response.data.meta || defaultMeta)
    } catch (error) {
      setAlert({ type: 'danger', message: getErrorMessage(error) })
    } finally {
      setLoading(false)
    }
  }, [page, search, mataKuliahFilter])

  useEffect(() => {
    fetchNilais()
  }, [fetchNilais])

  useEffect(() => {
    let isMounted = true

    Promise.all([
      getMahasiswas({ per_page: 50 }),
      getMataKuliahs({ per_page: 50 }),
    ])
      .then(([mahasiswaResponse, mataKuliahResponse]) => {
        if (!isMounted) return
        setMahasiswas(mahasiswaResponse.data.data || [])
        setMataKuliahs(mataKuliahResponse.data.data || [])
      })
      .catch((error) => {
        if (isMounted) setAlert({ type: 'danger', message: getErrorMessage(error) })
      })
      .finally(() => {
        if (isMounted) setLoadingOptions(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  function handleSearch(event) {
    event.preventDefault()
    setLoading(true)
    setPage(1)
    setSearch(searchInput.trim())
  }

  function handleFilterChange(event) {
    setLoading(true)
    setPage(1)
    setMataKuliahFilter(event.target.value)
  }

  function resetForm() {
    setSelectedNilai(null)
    setApiErrors({})
    setFormVersion((current) => current + 1)
  }

  async function handleSubmit(payload) {
    if (submitting) return

    setSubmitting(true)
    setApiErrors({})
    setAlert(null)

    try {
      const response = selectedNilai
        ? await updateNilai(selectedNilai.id, payload)
        : await createNilai(payload)

      setAlert({ type: 'success', message: `${response.data.message}. Nilai huruf: ${response.data.data.nilai_huruf}` })
      resetForm()
      setLoading(true)
      await fetchNilais()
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
      const response = await deleteNilai(pendingDelete.id)
      setAlert({ type: 'success', message: response.data.message })
      setPendingDelete(null)
      if (nilais.length === 1 && page > 1) {
        setLoading(true)
        setPage((current) => current - 1)
      } else {
        setLoading(true)
        await fetchNilais()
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
          <div className="text-uppercase text-muted small fw-semibold">Nilai</div>
          <h2 className="h3 mb-1">Manajemen Nilai Mahasiswa</h2>
          <p className="text-muted mb-0">Hubungkan mahasiswa, mata kuliah, dan nilai akademik.</p>
        </div>
        <button type="button" onClick={resetForm} className="btn btn-primary">
          Data Baru
        </button>
      </div>

      {alert && <div className={`alert alert-${alert.type}`} role="alert">{alert.message}</div>}

      <div className="row g-4">
        <div className="col-xl-4">
          <NilaiForm
            key={selectedNilai ? `edit-${selectedNilai.id}` : `create-${formVersion}`}
            initialData={selectedNilai}
            apiErrors={apiErrors}
            isSubmitting={submitting}
            loadingOptions={loadingOptions}
            mahasiswas={mahasiswas}
            mataKuliahs={mataKuliahs}
            onCancel={resetForm}
            onSubmit={handleSubmit}
          />
        </div>

        <div className="col-xl-8">
          <form onSubmit={handleSearch} className="card content-card mb-3">
            <div className="card-body">
              <div className="row g-2">
                <div className="col-md-7">
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Cari nama atau NIM mahasiswa"
                    className="form-control"
                  />
                </div>
                <div className="col-md-3">
                  <select value={mataKuliahFilter} onChange={handleFilterChange} className="form-select">
                    <option value="">Semua mata kuliah</option>
                    {mataKuliahs.map((mataKuliah) => (
                      <option key={mataKuliah.id} value={mataKuliah.id}>
                        {mataKuliah.kode_mk}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2 d-grid">
                  <button type="submit" className="btn btn-outline-primary">Cari</button>
                </div>
              </div>
            </div>
          </form>

          <NilaiTable
            deletingId={deletingId}
            items={nilais}
            loading={loading}
            onDelete={setPendingDelete}
            onEdit={(nilai) => {
              setSelectedNilai(nilai)
              setApiErrors({})
              setFormVersion((current) => current + 1)
            }}
          />

          <div className="card content-card mt-3">
            <div className="card-body d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
              <span className="text-muted">
                Total {meta.total} data, halaman {meta.current_page} dari {meta.last_page}
              </span>
              <nav aria-label="Pagination nilai">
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
        title="Hapus Nilai"
        body={pendingDelete ? `Hapus nilai ${pendingDelete.mahasiswa?.nama || 'mahasiswa ini'}?` : ''}
        loading={Boolean(deletingId)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </section>
  )
}

export default NilaiPage
