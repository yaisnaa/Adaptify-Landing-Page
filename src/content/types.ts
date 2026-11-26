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

/** Ilustrasi spot yang tersedia (public/illustrations/spots, dibuat Orang A). */
export type SpotArt = "quiz" | "plan" | "progress";

/** Satu item section highlight: ilustrasi, judul, deskripsi singkat (1–2 baris). */
export type HighlightItem = {
  art: SpotArt;
  title: string;
  description: string;
};

/** Tiga fase visual feature (Technical Stack §14). */
export type FeatureTheme = "understand" | "child" | "parent";

/** Ringkasan isi layar produk dalam bentuk teks (konten Orang B). UI saat ini memakai screenshot (`FeatureWithImage`). */
export type ProductPreview = {
  title: string;
  details: { label: string; text: string }[];
  note?: string;
  items?: string[];
  fractions?: { numerator: number; denominator: number }[];
  caption: string;
};

/** Konten satu langkah fitur (diisi Orang B di features.ts). */
export type Feature = {
  id: string;
  legacyAnchor?: string;
  number: string;
  /** Label kecil di atas judul, contoh: "Kenali Kemampuan" */
  label: string;
  title: string;
  description: string;
  /** Kalimat manfaat, tampil sebagai paragraf kedua. */
  benefit: string;
  preview: ProductPreview;
  theme: FeatureTheme;
  viewEvent: AnalyticsEvent;
};

/** Fitur + screenshot produk yang ditampilkan UI (screenshot dipetakan per `id` di features-screens.ts). */
export type FeatureWithImage = Feature & {
  image: ImageAsset;
  /** Potongan bagian penting layar yang "pop up" keluar dari HP. `src: null` = placeholder. */
  highlight: ImageAsset;
};

/** Bentuk konten hero. `eyebrow` & `secondaryCta` opsional: tidak diisi = tidak ditampilkan. */
export type HeroContent = {
  eyebrow?: string;
  title: string;
  titleHighlight: string;
  description: string;
  secondaryCta?: Cta;
  illustrationAlt: string;
};

/** Bentuk konten penutup. `subtitle` & `secondaryCta` opsional. */
export type ClosingContent = {
  title: string;
  subtitle?: string;
  description: string;
  secondaryCta?: Cta;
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
