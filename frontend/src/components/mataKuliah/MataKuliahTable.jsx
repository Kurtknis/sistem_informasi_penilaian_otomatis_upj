function MataKuliahTable({ deletingId, items, loading, onDelete, onEdit }) {
  return (
    <div className="card content-card">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              {['Kode MK', 'Nama Mata Kuliah', 'SKS', 'Semester', 'Aksi'].map((heading) => (
                <th key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="5" className="text-center text-muted py-5">
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                  Memuat data mata kuliah...
                </td>
              </tr>
            )}

            {!loading && items.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-5">
                  <div className="empty-state d-flex flex-column align-items-center justify-content-center">
                    <strong>Data mata kuliah belum tersedia.</strong>
                    <span className="text-muted">Tambahkan data pertama atau ubah kata kunci pencarian.</span>
                  </div>
                </td>
              </tr>
            )}

            {!loading && items.map((mataKuliah) => (
              <tr key={mataKuliah.id}>
                <td className="fw-semibold text-primary">{mataKuliah.kode_mk}</td>
                <td>{mataKuliah.nama_mk}</td>
                <td>{mataKuliah.sks}</td>
                <td>{mataKuliah.semester}</td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button type="button" onClick={() => onEdit(mataKuliah)} className="btn btn-outline-primary">
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(mataKuliah)}
                      disabled={deletingId === mataKuliah.id}
                      className="btn btn-outline-danger"
                    >
                      {deletingId === mataKuliah.id ? 'Menghapus...' : 'Hapus'}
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

export default MataKuliahTable
