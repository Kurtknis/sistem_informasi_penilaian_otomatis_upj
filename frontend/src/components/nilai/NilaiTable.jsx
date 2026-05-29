function formatDate(value) {
  if (!value) return '-'

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

function NilaiTable({ deletingId, items, loading, onDelete, onEdit }) {
  return (
    <div className="card content-card">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              {['Mahasiswa', 'NIM', 'Mata Kuliah', 'Nilai Angka', 'Nilai Huruf', 'Tanggal', 'Aksi'].map((heading) => (
                <th key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="7" className="text-center text-muted py-5">
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                  Memuat data nilai...
                </td>
              </tr>
            )}

            {!loading && items.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-5">
                  <div className="empty-state d-flex flex-column align-items-center justify-content-center">
                    <strong>Data nilai belum tersedia.</strong>
                    <span className="text-muted">Tambahkan nilai pertama atau ubah filter.</span>
                  </div>
                </td>
              </tr>
            )}

            {!loading && items.map((nilai) => (
              <tr key={nilai.id}>
                <td>{nilai.mahasiswa?.nama || '-'}</td>
                <td className="fw-semibold text-primary">{nilai.mahasiswa?.nim || '-'}</td>
                <td>{nilai.mata_kuliah?.nama_mk || '-'}</td>
                <td>{nilai.nilai_angka}</td>
                <td>
                  <span className="badge text-bg-primary">{nilai.nilai_huruf}</span>
                </td>
                <td>{formatDate(nilai.created_at)}</td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button type="button" onClick={() => onEdit(nilai)} className="btn btn-outline-primary">
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(nilai)}
                      disabled={deletingId === nilai.id}
                      className="btn btn-outline-danger"
                    >
                      {deletingId === nilai.id ? 'Menghapus...' : 'Hapus'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default NilaiTable
