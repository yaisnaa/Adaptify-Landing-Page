import type { EvidenceSource } from "./types";

export const evidenceSection = {
  title: "Kenapa Adaptify mulai dari kuis awal?",
  description:
    "Anak di tingkat kelas yang sama bisa punya kemampuan matematika yang berbeda. Kuis awal membantu mengenali keterampilan yang perlu dilatih terlebih dahulu.",
  distribution: {
    title: "Sebaran kemampuan matematika murid kelas 3 dalam studi INOVASI",
    levels: [
      { label: "Tingkat 1", share: 10 },
      { label: "Tingkat 2", share: 19 },
      { label: "Tingkat 3", share: 39 },
      { label: "Tingkat 4", share: 32 },
    ],
    note: "Dalam studi ini, tingkat 4 mencapai atau melampaui tolok ukur numerasi kelas awal. Grafik ini mencakup 6.123 murid kelas 3 dalam sampel studi.",
    source: {
      label: "INOVASI, Studi Kesenjangan Pembelajaran 1, Gambar 4 (2022)",
      url: "https://www.inovasi.or.id/wp-content/uploads/2022/05/2022_beyond-letters-numbers-covid-19-pandemic-foundational-literacy-numeracy-indonesia_inovasi.pdf#page=20",
      verifiedAt: "2026-11-27",
    } satisfies EvidenceSource,
  },
  examples: {
    title: "Bagaimana ini terlihat saat anak belajar di rumah?",
    description:
      "Bayangkan dua anak di tingkat kelas yang sama. Jawaban kuis mereka bisa mengarah ke fokus latihan yang berbeda.",
    items: [
      {
        title: "Mengenali pecahan senilai",
        description: "Anak pertama masih perlu melihat mengapa 1/2 dan 2/4 menunjukkan bagian yang sama besar.",
      },
      {
        title: "Membandingkan pecahan",
        description:
          "Anak kedua sudah mengenali pecahan senilai, tetapi masih perlu berlatih menentukan mana yang lebih besar, 2/3 atau 3/4.",
      },
    ],
  },
  followUp: {
    title: "Bantuan belajar bisa dimulai dari keterampilan yang perlu diperkuat",
    description:
      "Dalam eksperimen di India, program Pratham mendampingi murid kelas 3 dan 4 yang tertinggal untuk melatih keterampilan dasar. Nilai tes meningkat, terutama pada murid dengan kemampuan awal paling rendah.",
    source: {
      label: "Banerjee dkk., evaluasi program Pratham (2007)",
      url: "https://economics.mit.edu/sites/default/files/publications/Remedying%20Education%20Evidence%20from%20Two%20Randomized%20E_0.pdf",
      verifiedAt: "2026-11-27",
    } satisfies EvidenceSource,
  },
};
