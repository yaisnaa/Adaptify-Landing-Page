/**
 * Konten global: SEO, navbar, CTA utama, footer.
 * Pemilik isi: Orang B. Sumber: Development Handoff §14, §23, §25, §31 dan Technical Stack §22.
 */
import { anchor, ANCHORS } from "@/lib/anchors";
import type { Cta, FooterColumn, ImageAsset, NavLink } from "./types";

export const site = {
  name: "Adaptify",
  /** Domain produksi diisi lewat env NEXT_PUBLIC_SITE_URL (lihat .env.example). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "id_ID",

  seo: {
    title: "Adaptify | Pendamping Belajar Numerasi Anak SD",
    description:
      "Adaptify membantu anak SD berlatih matematika sesuai kebutuhan. Orang tua bisa meninjau hasil kuis awal, menyetujui rencana belajar, dan mengikuti perkembangan anak.",
    /** Gambar OG dibuat Orang A (1200×630) → public/images/og/og-image.png, lalu isi `src`. */
    ogImage: {
      src: null,
      alt: "Adaptify — Pendamping belajar numerasi anak SD",
      width: 1200,
      height: 630,
    } satisfies ImageAsset,
  },

  nav: [
    { label: "Cara kerja", href: anchor(ANCHORS.howItWorks) },
    { label: "Riset", href: anchor(ANCHORS.evidence) },
    { label: "FAQ", href: anchor(ANCHORS.faq) },
    { label: "Tentang", href: anchor(ANCHORS.about) },
  ] satisfies NavLink[],

  primaryCta: {
    label: "Lihat cara kerjanya",
    href: anchor(ANCHORS.howItWorks),
  } satisfies Cta,

  /**
   * Tombol outline di navbar, di sebelah CTA utama (contoh: "Masuk").
   * `null` = belum ada halaman tujuan, tombol disembunyikan (tidak boleh link mati).
   */
  navSecondaryCta: null as Cta | null,

  footer: {
    description: "Pendamping belajar numerasi anak SD",
    columns: [
      {
        title: "Produk",
        links: [
          { label: "Cara kerja", href: anchor(ANCHORS.howItWorks) },
          { label: "Riset", href: anchor(ANCHORS.evidence) },
          { label: "FAQ", href: anchor(ANCHORS.faq) },
        ],
      },
      {
        title: "Perusahaan",
        // href null = halaman belum ada, link disembunyikan otomatis. Isi URL saat halamannya sudah live.
        links: [
          { label: "Tentang", href: anchor(ANCHORS.about) },
          { label: "Kontak", href: null },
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
    backToTop: { label: "Kembali ke atas", href: anchor(ANCHORS.top) },
    copyright: "© 2026 Adaptify. All rights reserved.",
  },

  /** Data JSON-LD Organization (Tech Stack §22). Isi hanya data yang benar; null/[] = tidak dicantumkan. */
  organization: {
    legalName: null as string | null,
    sameAs: [] as string[],
  },
};
