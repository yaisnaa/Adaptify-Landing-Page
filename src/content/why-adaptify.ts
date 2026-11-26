import type { ValueItem } from "./types";

export const whyAdaptify = {
  title: "Anak dan orang tua bisa pakai HP yang sama",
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
