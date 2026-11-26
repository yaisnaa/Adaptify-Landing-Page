/**
 * Penanda konten yang belum final.
 *
 * Pakai `todo("deskripsi singkat")` untuk teks yang belum diisi. Di halaman akan tampil sebagai
 * "⟨deskripsi singkat⟩" supaya jelas terlihat saat review. Jalankan `pnpm content:check` untuk melihat
 * semua placeholder yang tersisa. Sebelum rilis, hasilnya harus kosong.
 */
export function todo(description: string): string {
  return `⟨${description}⟩`;
}
