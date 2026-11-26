/** Section 01 — Hero. Pemilik isi: Orang B. Sumber: Copy Deck "Hero", Handoff §8 Section 01. */
import { anchor, ANCHORS } from "@/lib/anchors";
import type { Cta, HighlightItem } from "./types";

export const hero = {
  /** Teks kecil di atas headline (Handoff §8: eyebrow opsional). Kosongkan ("") jika tidak dipakai. */
  eyebrow: "Adaptify • Pendamping Belajar Keluarga",
  /** Headline dibagi dua: baris pertama warna teks biasa, baris kedua warna aksen. */
  title: "Disukai Anak,",
  titleHighlight: "Dipercaya Orang Tua.",
  description:
    "Adaptify membantu anak belajar sesuai kebutuhannya, sekaligus membantu orang tua memahami perkembangan dan langkah belajar berikutnya.",
  secondaryCta: {
    label: "Lihat Cara Kerjanya",
    href: anchor(ANCHORS.howItWorks),
    event: "hero_secondary_cta_click",
  } satisfies Cta,
  /** Alt text ilustrasi hero (Kani merangkul anak). File ilustrasinya dikelola Orang A. */
  illustrationAlt: "Kani, maskot Adaptify, merangkul seorang anak yang sedang tersenyum dan melambaikan tangan",
  /**
   * Tepat 3 item di bar bawah hero. Teks pendek (2–4 kata), boleh dipecah 2 baris. Ikon: lihat IconName.
   * Diturunkan dari value Why Adaptify (Copy Deck) — perlu review tim.
   */
  highlights: [
    { icon: "compass", title: "Belajar sesuai kebutuhan" },
    { icon: "smiley", title: "Ramah untuk anak" },
    { icon: "chart-line-up", title: "Jelas untuk orang tua" },
  ] satisfies HighlightItem[],
};
