/**
 * Konten global: SEO, navbar, CTA utama, footer.
 * Pemilik isi: Orang B. Sumber: Development Handoff §14, §23, §25, §31 dan Technical Stack §22.
 */
import { anchor, ANCHORS } from "@/lib/anchors";
import { todo } from "./todo";
import type { Cta, FooterColumn, ImageAsset, NavLink } from "./types";

export const site = {
  name: "Adaptify",
  /** Domain produksi diisi lewat env NEXT_PUBLIC_SITE_URL (lihat .env.example). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "id_ID",

  seo: {
    title: "Adaptify | Belajar Sesuai Kebutuhan Anak",
    description:
      "Adaptify membantu anak belajar sesuai kebutuhannya dan membantu orang tua memahami perkembangan serta langkah belajar berikutnya.",
    /** Gambar OG dibuat Orang A (1200×630) → public/images/og/og-image.png, lalu isi `src`. */
    ogImage: {
      src: null,
      alt: "Adaptify — Disukai Anak, Dipercaya Orang Tua.",
      width: 1200,
      height: 630,
    } satisfies ImageAsset,
  },

  nav: [
    { label: "Cara Kerja", href: anchor(ANCHORS.howItWorks) },
    { label: "Fitur", href: anchor(ANCHORS.features) },
    { label: "Mengapa Adaptify", href: anchor(ANCHORS.whyAdaptify) },
  ] satisfies NavLink[],

  /**
   * CTA utama dipakai di navbar, hero dan closing.
   * Label & tujuan WAJIB mengikuti status produk (Handoff §25): jangan pakai "Mulai" kalau tujuannya belum aktif.
   * Kalau produk belum public, ganti label ke "Gabung Waitlist" / "Ikuti Perkembangan Adaptify".
   */
  primaryCta: {
    label: "Mulai dengan Adaptify",
    href: todo("URL tujuan CTA utama (tunggu keputusan status produk)"),
  } satisfies Cta,

  /**
   * Tombol outline di navbar, di sebelah CTA utama (contoh: "Masuk").
   * `null` = belum ada halaman tujuan, tombol disembunyikan (tidak boleh link mati).
   */
  navSecondaryCta: null as Cta | null,

  footer: {
    description:
      "Adaptify adalah pendamping belajar yang membantu anak belajar sesuai kebutuhannya dan orang tua memahami perkembangannya.",
    columns: [
      {
        title: "Produk",
        links: [
          { label: "Cara Kerja", href: anchor(ANCHORS.howItWorks) },
          { label: "Fitur", href: anchor(ANCHORS.features) },
        ],
      },
      {
        title: "Perusahaan",
        // href null = halaman belum ada, link disembunyikan otomatis. Isi URL saat halamannya sudah live.
        links: [
          { label: "Tentang Kami", href: null },
          { label: "Kontak", href: null },
          { label: "FAQ", href: null },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Kebijakan Privasi", href: null },
          { label: "Syarat & Ketentuan", href: null },
        ],
      },
    ] satisfies FooterColumn[],
    copyright: "© 2026 Adaptify. All rights reserved.",
  },

  /** Data JSON-LD Organization (Tech Stack §22). Isi hanya data yang benar; null/[] = tidak dicantumkan. */
  organization: {
    legalName: null as string | null,
    sameAs: [] as string[],
  },
};
