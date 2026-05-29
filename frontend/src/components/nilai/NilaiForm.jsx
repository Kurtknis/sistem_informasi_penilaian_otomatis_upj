import { useState } from 'react'

const emptyForm = {
  mahasiswa_id: '',
  mata_kuliah_id: '',
  nilai_angka: '',
}

function fieldError(errors, field) {
  const value = errors[field]
  return Array.isArray(value) ? value[0] : value
}

function validate(values) {
  const errors = {}
  const nilaiAngka = Number(values.nilai_angka)

  if (!values.mahasiswa_id) errors.mahasiswa_id = 'Mahasiswa wajib dipilih.'
  if (!values.mata_kuliah_id) errors.mata_kuliah_id = 'Mata kuliah wajib dipilih.'
  if (values.nilai_angka === '') {
    errors.nilai_angka = 'Nilai angka wajib diisi.'
  } else if (!Number.isInteger(nilaiAngka) || nilaiAngka < 0 || nilaiAngka > 100) {
    errors.nilai_angka = 'Nilai angka harus berupa angka 0 sampai 100.'
  }

  return errors
}

function NilaiForm({
  apiErrors = {},
  initialData,
  isSubmitting,
  loadingOptions,
  mahasiswas,
  mataKuliahs,
  onCancel,
  onSubmit,
}) {
  const [values, setValues] = useState(initialData ? {
    mahasiswa_id: initialData.mahasiswa_id || '',
    mata_kuliah_id: initialData.mata_kuliah_id || '',
    nilai_angka: initialData.nilai_angka || '',
  } : emptyForm)
  const [clientErrors, setClientErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setClientErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const errors = validate(values)
    setClientErrors(errors)

    if (Object.keys(errors).length > 0) return
    onSubmit(values)
  }

  const mergedErrors = { ...apiErrors, ...clientErrors }

  return (
    <form onSubmit={handleSubmit} className="card content-card">
      <div className="card-header bg-white">
        <h2 className="h5 mb-1">{initialData ? 'Edit Nilai' : 'Tambah Nilai'}</h2>
        <p className="text-muted small mb-0">Nilai huruf dihitung otomatis oleh backend.</p>
      </div>
      <div className="card-body">
        {loadingOptions && (
          <div className="alert alert-info py-2">Memuat pilihan mahasiswa dan mata kuliah...</div>
        )}

        <div className="mb-3">
          <label className="form-label" htmlFor="nilai-mahasiswa">Mahasiswa</label>
          <select
            id="nilai-mahasiswa"
            name="mahasiswa_id"
            value={values.mahasiswa_id}
            onChange={handleChange}
            className={`form-select ${fieldError(mergedErrors, 'mahasiswa_id') ? 'is-invalid' : ''}`}
          >
            <option value="">Pilih mahasiswa</option>
            {mahasiswas.map((mahasiswa) => (
              <option key={mahasiswa.id} value={mahasiswa.id}>
                {mahasiswa.nim} - {mahasiswa.nama}
              </option>
            ))}
          </select>
          {fieldError(mergedErrors, 'mahasiswa_id') && (
            <div className="invalid-feedback">{fieldError(mergedErrors, 'mahasiswa_id')}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="nilai-mata-kuliah">Mata Kuliah</label>
          <select
            id="nilai-mata-kuliah"
            name="mata_kuliah_id"
            value={values.mata_kuliah_id}
            onChange={handleChange}
            className={`form-select ${fieldError(mergedErrors, 'mata_kuliah_id') ? 'is-invalid' : ''}`}
          >
            <option value="">Pilih mata kuliah</option>
            {mataKuliahs.map((mataKuliah) => (
              <option key={mataKuliah.id} value={mataKuliah.id}>
                {mataKuliah.kode_mk} - {mataKuliah.nama_mk}
              </option>
            ))}
          </select>
          {fieldError(mergedErrors, 'mata_kuliah_id') && (
            <div className="invalid-feedback">{fieldError(mergedErrors, 'mata_kuliah_id')}</div>
          )}
        </div>

        <div>
          <label className="form-label" htmlFor="nilai-angka">Nilai Angka</label>
          <input
            id="nilai-angka"
            type="number"
            name="nilai_angka"
            min="0"
            max="100"
            value={values.nilai_angka}
            onChange={handleChange}
            placeholder="0-100"
            className={`form-control ${fieldError(mergedErrors, 'nilai_angka') ? 'is-invalid' : ''}`}
          />
          {fieldError(mergedErrors, 'nilai_angka') && (
            <div className="invalid-feedback">{fieldError(mergedErrors, 'nilai_angka')}</div>
          )}
        </div>
      </div>
      <div className="card-footer bg-white d-flex flex-column flex-sm-row justify-content-end gap-2">
        <button type="button" onClick={onCancel} className="btn btn-outline-secondary">
          Reset
        </button>
        <button type="submit" disabled={isSubmitting || loadingOptions} className="btn btn-primary">
          {isSubmitting ? 'Menyimpan...' : initialData ? 'Update Nilai' : 'Simpan Nilai'}
        </button>
      </div>
    </form>
  )
}

export default NilaiForm
