import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import DashboardPage from '../pages/DashboardPage'
import MahasiswaPage from '../pages/MahasiswaPage'
import MataKuliahPage from '../pages/MataKuliahPage'
import NilaiPage from '../pages/NilaiPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="mahasiswa" element={<MahasiswaPage />} />
        <Route path="mata-kuliah" element={<MataKuliahPage />} />
        <Route path="nilai" element={<NilaiPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
