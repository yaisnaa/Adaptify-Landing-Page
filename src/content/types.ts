/**
 * KONTRAK KONTEN — penghubung antara UI (Orang A) dan isi (Orang B).
 *
 * - Orang A (UI) yang mengubah tipe di file ini. Kalau komponen butuh field baru, tambahkan di sini dulu.
 * - Orang B (Konten) mengisi nilai di file-file `src/content/*.ts` sesuai tipe ini.
 * - Semua teks yang belum final ditulis dengan `todo("...")` supaya mudah dicari (`pnpm content:check`).
 * - Gambar yang belum ada ditulis `src: null`; UI otomatis menampilkan kotak placeholder.
 */

import type { AnalyticsEvent } from "@/lib/analytics";

/** Gambar dari folder `public/`. `src: null` = belum ada, UI menampilkan placeholder. */
export type ImageAsset = {
  /** Path dari `public/`, contoh: "/images/features/diagnostic.avif" */
  src: string | null;
  /** Alt text Bahasa Indonesia. Wajib diisi, termasuk saat `src` masih null. */
  alt: string;
  /** Ukuran asli file (px). Dipakai untuk mencegah layout shift. */
  width: number;
  height: number;
};

export type Cta = {
  label: string;
  /** URL tujuan atau anchor ("#cara-kerja"). */
  href: string;
  event?: AnalyticsEvent;
};

export type NavLink = {
  label: string;
  href: string;
};

/** Link footer. `href: null` = halaman belum ada, link TIDAK ditampilkan (aturan handoff: tidak boleh ada link mati). */
export type FooterLink = {
  label: string;
  href: string | null;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

/** Nama ikon yang tersedia. Daftar ikon dikelola Orang A di `src/components/ui/Icon.tsx`. */
export type IconName =
  | "user-focus"
  | "target"
  | "chat-insight"
  | "link"
  | "compass"
  | "sliders"
  | "plant"
  | "smiley"
  | "chart-line-up"
  | "shield-check";

/** Item highlight singkat (ikon + teks tebal 2 baris), dipakai di bar bawah hero. */
export type HighlightItem = {
  icon: IconName;
  title: string;
};

/** Tiga fase visual feature (Technical Stack §14). */
export type FeatureTheme = "understand" | "child" | "parent";

export type Feature = {
  id: string;
  number: string;
  /** Label kecil di atas judul, contoh: "Kenali Kemampuan" */
  label: string;
  title: string;
  description: string;
  image: ImageAsset;
  theme: FeatureTheme;
  viewEvent: AnalyticsEvent;
};

export type ValueItem = {
  title: string;
  description: string;
  icon: IconName;
};

export type EvidenceSource = {
  /** Teks link sumber, contoh: "UNICEF, Indonesia CPD 2026–2030" */
  label: string;
  url: string;
  /** Tanggal verifikasi terakhir (internal, tidak tampil). Format YYYY-MM-DD. */
  verifiedAt: string;
};

export type EvidenceItem = {
  id: string;
  /** Angka/kalimat besar, contoh: "62,6%". */
  value: string;
  description: string;
  source: EvidenceSource;
  /** Catatan internal untuk tim (tidak tampil di halaman). */
  internalCaveat?: string;
};
