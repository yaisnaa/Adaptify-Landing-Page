import type { HighlightItem } from "./types";

export const hero = {
  title: "Ketahui bagian matematika",
  titleHighlight: "yang perlu dilatih anak.",
  description:
    "Adaptify membantu anak SD berlatih matematika dari keterampilan yang masih sulit. Orang tua bisa melihat hasil kuis awal, menyetujui rencana belajar, dan mengikuti perkembangan anak.",
  illustrationAlt: "Kani, maskot Adaptify, merangkul seorang anak yang sedang tersenyum dan melambaikan tangan",
  highlights: [
    { icon: "compass", title: "Kuis Awal" },
    { icon: "sliders", title: "Rencana Belajar" },
    { icon: "chart-line-up", title: "Cek Kemajuan" },
  ] satisfies HighlightItem[],
};
