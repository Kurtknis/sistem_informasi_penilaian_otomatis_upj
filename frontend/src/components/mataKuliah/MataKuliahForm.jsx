import { useState } from 'react'

const emptyForm = {
  kode_mk: '',
  nama_mk: '',
  sks: '',
  semester: '',
}

function fieldError(errors, field) {
  const value = errors[field]
  return Array.isArray(value) ? value[0] : value
}

function validate(values) {
  const errors = {}

  if (!values.kode_mk.trim()) errors.kode_mk = 'Kode MK wajib diisi.'
  if (!values.nama_mk.trim()) errors.nama_mk = 'Nama mata kuliah wajib diisi.'
  if (!values.sks) errors.sks = 'SKS wajib diisi.'
  if (!values.semester) errors.semester = 'Semester wajib diisi.'

  return errors
}

function MataKuliahForm({ initialData, apiErrors = {}, isSubmitting, onCancel, onSubmit }) {
  const [values, setValues] = useState(initialData ? {
    kode_mk: initialData.kode_mk || '',
    nama_mk: initialData.nama_mk || '',
    sks: initialData.sks || '',
    semester: initialData.semester || '',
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
    { name: 'kode_mk', label: 'Kode MK', placeholder: 'SI101' },
    { name: 'nama_mk', label: 'Nama Mata Kuliah', placeholder: 'Algoritma dan Pemrograman' },
    { name: 'sks', label: 'SKS', placeholder: '3', type: 'number' },
    { name: 'semester', label: 'Semester', placeholder: '1', type: 'number' },
  ]

  return (
    <form onSubmit={handleSubmit} className="card content-card">
      <div className="card-header bg-white">
        <h2 className="h5 mb-1">{initialData ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah'}</h2>
        <p className="text-muted small mb-0">Isi detail mata kuliah sesuai kurikulum.</p>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {fields.map((field) => {
            const error = fieldError(mergedErrors, field.name)

            return (
              <div className="col-md-6" key={field.name}>
                <label className="form-label" htmlFor={`mata-kuliah-${field.name}`}>{field.label}</label>
                <input
                  id={`mata-kuliah-${field.name}`}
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
          {isSubmitting ? 'Menyimpan...' : initialData ? 'Update Mata Kuliah' : 'Simpan Mata Kuliah'}
        </button>
      </div>
    </form>
  )
}

export default MataKuliahForm
