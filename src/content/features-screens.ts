/**
 * Screenshot produk per langkah fitur (dikelola Orang A). Teks fitur tetap di features.ts (Orang B).
 *
 * Sumber: screen catalog aplikasi (PARENTIFY/scripts/screen-catalog/.out/shots), data uji sintetis "Ari, Kelas 3".
 * ID journey sumber ditulis per baris. Ukuran 390×844 (1×).
 */
import { features } from "./features";
import type { FeatureWithImage, ImageAsset } from "./types";

const shot = (id: string, alt: string): ImageAsset => ({
  src: `/images/features/${id}.webp`,
  alt,
  width: 390,
  height: 844,
});

const SCREENS: Record<string, ImageAsset> = {
  diagnostic: shot("diagnostic", "Layar Temuan kuis awal: ringkasan keterampilan yang sudah kuat dan yang perlu dilatih"), // PLAN-1
  "learning-path": shot("learning-path", "Layar Rencana Belajar 14 hari dengan alasan fokus latihan dan jadwal"), // PLAN-3
  "mode-anak": shot("mode-anak", "Layar serah terima HP ke anak, dengan PIN orang tua untuk kembali ke Mode Orang Tua"), // HAND-1
  practice: shot("practice", "Layar Materi untuk anak: penjelasan topik dengan contoh"), // CMAT-2
  checkpoint: shot("checkpoint", "Layar hasil evaluasi: evaluasi awal, pertengahan, dan akhir rencana"), // PROG-4
  "chatbot-perkembangan": shot("chatbot-perkembangan", "Layar obrolan perkembangan: pertanyaan orang tua dan jawaban dari data anak"), // CHAT-3
  "rencana-lanjutan": shot("rencana-lanjutan", "Layar beranda orang tua saat rencana 14 hari selesai, dengan tombol lihat rencana berikutnya"), // HOME-9
};

/**
 * Potongan bagian penting tiap layar, tampil "pop up" keluar dari HP.
 * Belum ada file → placeholder. Nanti: crop dari screenshot di atas (rasio 9:5, mis. 720×400) lalu isi `src`.
 */
const cutout = (alt: string): ImageAsset => ({ src: null, alt, width: 360, height: 200 });

const HIGHLIGHTS: Record<string, ImageAsset> = {
  diagnostic: cutout("Kartu ringkasan Temuan: sudah kuat di 1 hal, 2 hal perlu dibantu"),
  "learning-path": cutout("Bagian 'Kenapa fokus ini' pada Rencana Belajar"),
  "mode-anak": cutout("Kotak info: PIN orang tua untuk kembali ke Mode Orang Tua"),
  practice: cutout("Kartu Penjelasan di Materi"),
  checkpoint: cutout("Kartu Evaluasi pertengahan berstatus Selesai"),
  "chatbot-perkembangan": cutout("Gelembung jawaban 'Dari data anak'"),
  "rencana-lanjutan": cutout("Kartu 'Rencana 14 hari selesai' dengan tombol rencana berikutnya"),
};

/** Fitur siap tampil. Fitur tanpa screenshot memakai placeholder (src null). */
export const featuresWithScreens: FeatureWithImage[] = features.map((f) => ({
  ...f,
  image: SCREENS[f.id] ?? { src: null, alt: f.preview.caption, width: 390, height: 844 },
  highlight: HIGHLIGHTS[f.id] ?? cutout(f.preview.title),
}));
