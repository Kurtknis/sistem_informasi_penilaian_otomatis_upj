function MahasiswaTable({ deletingId, items, loading, onDelete, onEdit }) {
  return (
    <div className="card content-card">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              {['NIM', 'Nama', 'Jurusan', 'Angkatan', 'Email', 'Aksi'].map((heading) => (
                <th key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="6" className="text-center text-muted py-5">
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                  Memuat data mahasiswa...
                </td>
              </tr>
            )}

            {!loading && items.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-5">
                  <div className="empty-state d-flex flex-column align-items-center justify-content-center">
                    <strong>Data mahasiswa belum tersedia.</strong>
                    <span className="text-muted">Tambahkan data pertama atau ubah kata kunci pencarian.</span>
                  </div>
                </td>
              </tr>
            )}

            {!loading && items.map((mahasiswa) => (
              <tr key={mahasiswa.id}>
                <td className="fw-semibold text-primary">{mahasiswa.nim}</td>
                <td>{mahasiswa.nama}</td>
                <td>{mahasiswa.jurusan}</td>
                <td>{mahasiswa.angkatan}</td>
                <td>{mahasiswa.email}</td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button type="button" onClick={() => onEdit(mahasiswa)} className="btn btn-outline-primary">
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(mahasiswa)}
                      disabled={deletingId === mahasiswa.id}
                      className="btn btn-outline-danger"
                    >
                      {deletingId === mahasiswa.id ? 'Menghapus...' : 'Hapus'}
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

export default MahasiswaTable
