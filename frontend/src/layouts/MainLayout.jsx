import { NavLink, Outlet } from 'react-router-dom'

const navigation = [
  { label: 'Dashboard', path: '/' },
  { label: 'Mahasiswa', path: '/mahasiswa' },
  { label: 'Mata Kuliah', path: '/mata-kuliah' },
  { label: 'Nilai', path: '/nilai' },
]

function MainLayout() {
  return (
    <div className="app-shell">
      <div className="container-fluid">
        <div className="row">
          <aside className="app-sidebar col-lg-3 col-xl-2 p-3">
            <div className="mb-4 border-bottom border-secondary pb-3">
              <div className="text-white fw-bold">Academic System</div>
              <div className="small text-white-50">Admin Dashboard</div>
            </div>
            <nav className="nav flex-column gap-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </aside>

          <div className="col-lg-9 col-xl-10 p-0">
            <header className="app-navbar navbar bg-white px-4 py-3">
              <div>
                <div className="small text-uppercase text-muted fw-semibold">Universitas</div>
                <h1 className="h4 mb-0">Sistem Informasi Penilaian Mahasiswa</h1>
              </div>
            </header>

            <main className="p-4">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainLayout
