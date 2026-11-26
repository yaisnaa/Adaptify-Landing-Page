/**
 * Section 11 — "Mengapa Ini Penting" (external evidence).
 * Pemilik isi: Orang B. Sumber: Handoff §11 dan §43.
 *
 * PENTING: angka hanya dari sumber eksternal yang sudah diverifikasi. Baca caveat di Handoff §11
 * sebelum mengubah wording. Tidak ada testimonial atau metrik internal (Handoff §12, §26).
 */
import type { EvidenceItem } from "./types";

export const evidenceSection = {
  title: "Mengapa Ini Penting",
  closingStatement:
    "Tantangannya bukan membuat orang tua menjadi guru kedua. Tantangannya adalah memberikan informasi yang tepat agar mereka tahu kapan dan bagaimana membantu.",
  followUp:
    "Adaptify dibangun untuk menghubungkan proses belajar anak dengan insight yang dapat dipahami dan ditindaklanjuti oleh orang tua.",
};

export const evidence: EvidenceItem[] = [
  {
    id: "numeracy",
    value: "62,6%",
    description: "siswa sekolah dasar Indonesia mencapai kompetensi numerasi minimum pada 2024.",
    source: {
      label: "UNICEF, Indonesia Country Programme Document 2026–2030",
      url: "https://www.unicef.org/executiveboard/media/32536/file/2025-PL10-Indonesia-CPD-EN-2025-07-03-advance-copy.pdf",
      verifiedAt: "2026-11-26",
    },
    internalCaveat: "Jangan ditulis ulang menjadi '37,4% gagal'. Pakai wording 'mencapai/belum mencapai kompetensi minimum'.",
  },
  {
    id: "learning-loss",
    value: "11,2 bulan",
    description:
      "estimasi kehilangan keterampilan matematika siswa kelas 4 Indonesia pada 2023 dibandingkan siswa kelas 4 pada 2019 dalam studi World Bank.",
    source: {
      label: "World Bank, Indonesia Economic Prospects (Juni 2023)",
      url: "https://www.worldbank.org/en/country/indonesia/publication/indonesia-economic-prospects-iep-june-2023-the-invisible-toll-of-covid-19-on-learning",
      verifiedAt: "2026-11-26",
    },
    internalCaveat:
      "Perbandingan cohort 2019 vs 2023 (learning loss pascapandemi). Jangan klaim anak tertinggal 11,2 bulan saat ini atau Adaptify memulihkannya.",
  },
  {
    id: "parent-involvement",
    value: "43%",
    description:
      "siswa Indonesia dalam PISA 2022 berada di sekolah yang kepala sekolahnya melaporkan setidaknya separuh keluarga secara proaktif membahas perkembangan anak dengan guru.",
    source: {
      label: "OECD, PISA 2022 Country Note: Indonesia",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i-and-ii-country-notes_ed6fbcc5-en/indonesia_c2e1ae0e-en.html",
      verifiedAt: "2026-11-26",
    },
    internalCaveat:
      "Asosiasi, bukan kausalitas. PISA mengukur siswa usia 15 tahun: pakai sebagai konteks keterlibatan keluarga, bukan bukti tentang anak SD Adaptify.",
  },
];
