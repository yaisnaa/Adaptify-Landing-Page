/**
 * Section highlight di bawah hero: Kuis Awal, Rencana Belajar, Cek Kemajuan.
 * Pemilik isi: Orang B. Judul item dari konten Ozan (dulu `hero.highlights`).
 * Judul section dan semua deskripsi = copy USULAN, diturunkan dari 7 langkah di features.ts — perlu review.
 */
import type { HighlightItem } from "./types";

export const highlights = {
  title: "Belajar matematika yang lebih terarah",
  description: "Mulai dari kuis awal, ikuti rencana belajar, lalu lihat kemajuan anak di satu aplikasi.",
  items: [
    {
      art: "quiz",
      title: "Kuis Awal",
      description: "Kenali keterampilan matematika yang sudah kuat dan yang perlu dilatih.",
    },
    {
      art: "plan",
      title: "Rencana Belajar",
      description: "Latihan 14 hari dengan fokus dan jadwal yang disetujui orang tua.",
    },
    {
      art: "progress",
      title: "Cek Kemajuan",
      description: "Lihat hasil cek di tengah dan akhir rencana untuk mengikuti perkembangan anak.",
    },
  ] satisfies HighlightItem[],
};
