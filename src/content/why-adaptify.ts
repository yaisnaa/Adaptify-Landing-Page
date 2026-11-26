import type { ValueItem } from "./types";

export const whyAdaptify = {
  title: "Satu Perangkat untuk Anak dan Orang Tua",
  /** Kata di judul yang diberi warna oranye (harus persis sama dengan teks di `title`). */
  titleHighlights: ["Anak", "Orang Tua"],
  values: [
    {
      title: "Untuk anak",
      description: "Di Mode Anak, anak bisa membuka Materi, berlatih, dan mengikuti Cek Kemajuan.",
      icon: "smiley",
    },
    {
      title: "Untuk orang tua",
      description:
        "Gunakan PIN untuk kembali ke Mode Orang Tua, lalu lihat Temuan, atur jadwal, atau buka Monitor.",
      icon: "shield-check",
    },
  ] satisfies ValueItem[],
};
