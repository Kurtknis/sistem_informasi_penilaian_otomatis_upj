import { useState } from 'react'

const emptyForm = {
  nim: '',
  nama: '',
  jurusan: '',
  angkatan: '',
  email: '',
}

function fieldError(errors, field) {
  const value = errors[field]
  return Array.isArray(value) ? value[0] : value
}

function validate(values) {
  const errors = {}

  if (!values.nim.trim()) errors.nim = 'NIM wajib diisi.'
  if (!values.nama.trim()) errors.nama = 'Nama wajib diisi.'
  if (!values.jurusan.trim()) errors.jurusan = 'Jurusan wajib diisi.'
  if (!values.angkatan) errors.angkatan = 'Angkatan wajib diisi.'
  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Format email tidak valid.'
  }

  return errors
}

function MahasiswaForm({ initialData, apiErrors = {}, isSubmitting, onCancel, onSubmit }) {
  const [values, setValues] = useState(initialData ? {
    nim: initialData.nim || '',
    nama: initialData.nama || '',
    jurusan: initialData.jurusan || '',
    angkatan: initialData.angkatan || '',
    email: initialData.email || '',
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
  const fields = [
    { name: 'nim', label: 'NIM', placeholder: '202401001' },
    { name: 'nama', label: 'Nama', placeholder: 'Nama mahasiswa' },
    { name: 'jurusan', label: 'Jurusan', placeholder: 'Sistem Informasi' },
    { name: 'angkatan', label: 'Angkatan', placeholder: '2024', type: 'number' },
    { name: 'email', label: 'Email', placeholder: 'nama@student.ac.id', type: 'email' },
  ]

  return (
    <form onSubmit={handleSubmit} className="card content-card">
      <div className="card-header bg-white">
        <h2 className="h5 mb-1">{initialData ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}</h2>
        <p className="text-muted small mb-0">Lengkapi data identitas mahasiswa.</p>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {fields.map((field) => {
            const error = fieldError(mergedErrors, field.name)

            return (
              <div className="col-md-6" key={field.name}>
                <label className="form-label" htmlFor={`mahasiswa-${field.name}`}>{field.label}</label>
                <input
                  id={`mahasiswa-${field.name}`}
                  type={field.type || 'text'}
                  name={field.name}
                  value={values[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={`form-control ${error ? 'is-invalid' : ''}`}
                />
                {error && <div className="invalid-feedback">{error}</div>}
              </div>
            )
          })}
        </div>
      </div>
      <div className="card-footer bg-white d-flex flex-column flex-sm-row justify-content-end gap-2">
        <button type="button" onClick={onCancel} className="btn btn-outline-secondary">
          Reset
        </button>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? 'Menyimpan...' : initialData ? 'Update Mahasiswa' : 'Simpan Mahasiswa'}
        </button>
      </div>
    </form>
  )
}

export default MahasiswaForm
