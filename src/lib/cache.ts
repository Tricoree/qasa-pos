/**
 * Simpanan data sementara di memori browser (stale-while-revalidate).
 *
 * Saat halaman dibuka lagi, data terakhir langsung ditampilkan supaya terasa instan,
 * lalu data terbaru tetap diambil dari database di belakang layar dan menggantikannya.
 * Simpanan hilang saat halaman di-refresh atau akun perangkat logout.
 */
const simpanan = new Map<string, unknown>()

/** true bila salah satu respons Supabase berisi error — hasil seperti ini tidak disimpan */
function adaError(hasil: unknown): boolean {
  const cek = (r: unknown) => typeof r === 'object' && r !== null && 'error' in r && Boolean((r as { error: unknown }).error)
  return Array.isArray(hasil) ? hasil.some(cek) : cek(hasil)
}

/**
 * Ambil data dengan simpanan.
 * - `pakaiSimpanan` false → selalu ambil baru (dipakai setelah data diubah, supaya tidak berkedip ke data lama).
 * - Mengembalikan fungsi pembatal untuk cleanup useEffect.
 */
export function muatDenganCache<T>(
  kunci: string,
  ambil: () => PromiseLike<T>,
  pakai: (data: T) => void,
  pakaiSimpanan = true,
): () => void {
  let aktif = true
  if (pakaiSimpanan && simpanan.has(kunci)) pakai(simpanan.get(kunci) as T)
  Promise.resolve(ambil()).then((data) => {
    if (!adaError(data)) simpanan.set(kunci, data)
    if (aktif) pakai(data)
  })
  return () => {
    aktif = false
  }
}

/** Kosongkan semua simpanan (mis. saat akun perangkat logout) */
export function kosongkanCache() {
  simpanan.clear()
}
