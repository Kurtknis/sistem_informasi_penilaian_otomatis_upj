function ComingSoonPage({ title }) {
  return (
    <section className="card content-card">
      <div className="card-body">
        <div className="text-uppercase text-muted small fw-semibold">Phase 3</div>
        <h2 className="h4 mt-2">{title}</h2>
        <p className="text-muted mb-0">
          Modul ini belum dibuat pada fase saat ini.
        </p>
      </div>
    </section>
  )
}

export default ComingSoonPage
