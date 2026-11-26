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
    title: todo("Judul halaman (Tech Stack §22)"),
    description: todo("Meta description (Tech Stack §22)"),
    ogImage: {
      src: null,
      alt: todo("Alt text gambar OpenGraph"),
      width: 1200,
      height: 630,
    } satisfies ImageAsset,
  },

  nav: [
    { label: todo("Nav: Cara Kerja"), href: anchor(ANCHORS.howItWorks) },
    { label: todo("Nav: Fitur"), href: anchor(ANCHORS.features) },
    { label: todo("Nav: Mengapa Adaptify"), href: anchor(ANCHORS.whyAdaptify) },
  ] satisfies NavLink[],

  /** CTA utama dipakai di navbar, hero dan closing. Label & tujuan mengikuti status produk (Handoff §25). */
  primaryCta: {
    label: todo("Label CTA utama, sesuai status produk"),
    href: todo("URL tujuan CTA utama"),
  } satisfies Cta,

  footer: {
    description: todo("Deskripsi footer (Copy Deck: Footer Description)"),
    columns: [
      {
        title: todo("Judul kolom Produk"),
        links: [
          { label: todo("Cara Kerja"), href: anchor(ANCHORS.howItWorks) },
          { label: todo("Fitur"), href: anchor(ANCHORS.features) },
        ],
      },
      {
        title: todo("Judul kolom Perusahaan"),
        // href null = halaman belum ada, link disembunyikan otomatis.
        links: [
          { label: todo("Tentang Kami"), href: null },
          { label: todo("Kontak"), href: null },
          { label: todo("FAQ"), href: null },
        ],
      },
      {
        title: todo("Judul kolom Legal"),
        links: [
          { label: todo("Privacy Policy"), href: null },
          { label: todo("Terms of Service"), href: null },
        ],
      },
    ] satisfies FooterColumn[],
    copyright: todo("Baris copyright"),
  },

  /** Data JSON-LD Organization (Tech Stack §22). Isi hanya data yang benar. */
  organization: {
    legalName: todo("Nama organisasi"),
    sameAs: [] as string[],
  },
};
