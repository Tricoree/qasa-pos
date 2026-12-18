import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { lazy, Suspense, type ReactNode } from 'react'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/useAuth'
import { KaryawanProvider } from './context/KaryawanContext'
import { useKaryawan } from './context/useKaryawan'
import Layout from './components/Layout'
import { menu } from './lib/menu'
import LayarPin from './components/LayarPin'

// Tiap halaman dimuat terpisah saat pertama dibuka, supaya loading awal ringan
const halaman = {
  login: () => import('./pages/Login'),
  kasir: () => import('./pages/Kasir'),
  transaksi: () => import('./pages/Transaksi'),
  produk: () => import('./pages/Produk'),
  stok: () => import('./pages/Stok'),
  pelanggan: () => import('./pages/Pelanggan'),
  laporan: () => import('./pages/Laporan'),
  pengaturan: () => import('./pages/Pengaturan'),
}
const Login = lazy(halaman.login)
const Kasir = lazy(halaman.kasir)
const Transaksi = lazy(halaman.transaksi)
const Produk = lazy(halaman.produk)
const Stok = lazy(halaman.stok)
const Pelanggan = lazy(halaman.pelanggan)
const Laporan = lazy(halaman.laporan)
const Pengaturan = lazy(halaman.pengaturan)

// Setelah tampilan pertama muncul, file semua halaman diunduh diam-diam di belakang layar,
// supaya pindah menu tidak perlu menunggu download lagi.
if (typeof window !== 'undefined') {
  const unduhSemua = () => Object.values(halaman).forEach((f) => { f().catch(() => {}) })
  window.addEventListener('load', () => setTimeout(unduhSemua, 300), { once: true })
}
import type { KunciIzin } from './types'

/** Harus login akun perangkat, lalu masuk karyawan dengan PIN */
function Terlindungi({ children }: { children: ReactNode }) {
  const { session, profile, loading } = useAuth()
  const { karyawan } = useKaryawan()
  if (loading) return <div className="layar-muat">Memuat...</div>
  if (!session || !profile) return <Navigate to="/login" replace />
  if (!karyawan) return <LayarPin />
  return children
}

/** Halaman hanya untuk karyawan yang punya izin tertentu */
function Izin({ izin, children }: { izin: KunciIzin; children: ReactNode }) {
  const { boleh } = useKaryawan()
  if (!boleh(izin)) {
    const pertama = menu.find((m) => boleh(m.izin))
    return pertama ? <Navigate to={pertama.to} replace /> : <div className="halaman"><div className="kosong besar">Akun Anda belum diberi akses ke menu apa pun. Hubungi pemilik.</div></div>
  }
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <KaryawanProvider>
        <BrowserRouter>
          <Suspense fallback={<div className="layar-muat">Memuat...</div>}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<Terlindungi><Layout /></Terlindungi>}>
              <Route path="/kasir" element={<Izin izin="kasir"><Kasir /></Izin>} />
              <Route path="/transaksi" element={<Izin izin="transaksi"><Transaksi /></Izin>} />
              <Route path="/produk" element={<Izin izin="produk"><Produk /></Izin>} />
              <Route path="/stok" element={<Izin izin="stok"><Stok /></Izin>} />
              <Route path="/pelanggan" element={<Izin izin="pelanggan"><Pelanggan /></Izin>} />
              <Route path="/laporan" element={<Izin izin="laporan"><Laporan /></Izin>} />
              <Route path="/pengaturan" element={<Izin izin="pengaturan"><Pengaturan /></Izin>} />
            </Route>
            <Route path="*" element={<Navigate to="/kasir" replace />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </KaryawanProvider>
    </AuthProvider>
  )
}
