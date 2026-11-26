import type { Feature } from "./types";

export const featuresSection = {
  title: "7 langkah belajar bersama Adaptify",
  description: "Ikuti contoh alur kelas 5, dari menemukan fokus latihan pecahan hingga menyiapkan rencana belajar berikutnya.",
};

export const features: Feature[] = [
  {
    id: "diagnostic",
    number: "01",
    label: "Kuis Awal dan Temuan",
    title: "Anak mengerjakan Kuis Awal",
    description:
      "Orang tua membuat profil, lalu anak mengerjakan kuis untuk melihat keterampilan matematika yang perlu diperiksa lebih lanjut. Hasilnya dirangkum di Temuan agar orang tua bisa meninjau keterampilan anak.",
    benefit:
      "Temuan memberi titik awal untuk memilih fokus belajar. Orang tua bisa melihat apa yang sudah tampak kuat, apa yang perlu dilatih, dan bagian mana yang masih perlu diperiksa.",
    preview: {
      title: "Temuan kuis awal",
      details: [{ label: "Fokus latihan", text: "Mengenali pecahan senilai" }],
      note: "Contohnya, melihat bahwa 1/2 dan 2/4 menunjukkan bagian yang sama besar.",
      caption: "Ilustrasi layar Temuan dalam contoh alur kelas 5.",
    },
    theme: "understand",
    viewEvent: "feature_01_view",
  },
  {
    id: "learning-path",
    legacyAnchor: "fokus-sekolah",
    number: "02",
    label: "Rencana dan Penyesuaian",
    title: "Orang tua meninjau dan menyesuaikan Rencana Belajar",
    description:
      "Adaptify mengusulkan fokus latihan dari hasil kuis. Orang tua meninjau alasannya, mengatur jadwal, lalu menyetujui rencana. Saat rencana berjalan, orang tua bisa mengubah jadwal, menjeda, atau melanjutkannya.",
    benefit:
      "Latihan tetap punya fokus yang jelas saat jadwal keluarga berubah. Menjelang ulangan, orang tua juga bisa meninjau dan menyetujui fokus sementara lewat Fokus Sekolah untuk topik yang didukung.",
    preview: {
      title: "Rencana Belajar 14 Hari",
      details: [
        { label: "Fokus", text: "Pecahan senilai" },
        { label: "Jadwal", text: "Atur hari latihan, jeda, atau lanjutkan rencana." },
        { label: "Fokus Sekolah", text: "Tinjau usulan fokus sementara menjelang ulangan." },
      ],
      caption: "Ilustrasi layar Rencana Belajar.",
    },
    theme: "understand",
    viewEvent: "feature_02_view",
  },
  {
    id: "mode-anak",
    number: "03",
    label: "Mode Anak dan PIN",
    title: "Satu HP untuk anak dan orang tua",
    description:
      "Orang tua menyerahkan HP lewat Mode Anak supaya anak bisa membuka Materi, latihan, dan Cek Kemajuan. Saat HP dikembalikan, orang tua memakai PIN untuk kembali ke Mode Orang Tua.",
    benefit:
      "Anak bisa fokus pada aktivitas belajarnya. Pengaturan rencana dan hasil belajar tetap tersedia di Mode Orang Tua.",
    preview: {
      title: "Mode Anak",
      details: [
        { label: "Aktivitas anak", text: "Materi, latihan, dan Cek Kemajuan." },
        { label: "Mode Orang Tua", text: "Masukkan PIN orang tua untuk kembali." },
      ],
      caption: "Ilustrasi perpindahan mode dalam satu HP.",
    },
    theme: "child",
    viewEvent: "feature_04_view",
  },
  {
    id: "practice",
    legacyAnchor: "belajar-di-rumah",
    number: "04",
    label: "Materi dan Latihan",
    title: "Anak belajar lewat materi, latihan, dan kegiatan di rumah",
    description:
      "Anak berlatih sesuai fokus rencana dan bisa membuka Materi yang tersedia untuk melihat contoh bergambar. Pada keterampilan yang memiliki panduan, orang tua juga bisa menemukan ide kegiatan di rumah.",
    benefit:
      "Keluarga bisa membahas konsep yang sama dengan benda di sekitar. Misalnya, lipat dua kertas berukuran sama, satu menjadi dua bagian dan satu menjadi empat, lalu bandingkan 1/2 dan 2/4.",
    preview: {
      title: "Materi",
      details: [{ label: "Pecahan senilai", text: "1/2 dan 2/4 menunjukkan bagian yang sama besar." }],
      fractions: [
        { numerator: 1, denominator: 2 },
        { numerator: 2, denominator: 4 },
      ],
      caption: "Ilustrasi materi pecahan senilai.",
    },
    theme: "child",
    viewEvent: "feature_03_view",
  },
  {
    id: "checkpoint",
    number: "05",
    label: "Cek Kemajuan dan Monitor",
    title: "Orang tua melihat hasil Cek Kemajuan",
    description:
      "Dalam contoh rencana 14 hari, anak bisa mengikuti Cek Kemajuan sekitar hari ke-7 dan ke-14. Orang tua bisa melihat hasil tiap cek, jadwal, dan riwayat latihan di Monitor.",
    benefit:
      "Monitor membantu orang tua membedakan hari tanpa jadwal dan latihan yang terlewat. Hasil cek memberi petunjuk tentang keterampilan yang perlu diulang bersama anak.",
    preview: {
      title: "Monitor",
      details: [{ label: "Fokus latihan", text: "Pecahan senilai" }],
      items: ["Hasil cek kemajuan tengah rencana", "Hasil cek kemajuan akhir rencana"],
      caption: "Ilustrasi informasi yang bisa dilihat di Monitor.",
    },
    theme: "parent",
    viewEvent: "feature_05_view",
  },
  {
    id: "chatbot-perkembangan",
    number: "06",
    label: "Chatbot Perkembangan",
    title: "Tanya tentang perkembangan anak dengan bahasa sehari-hari",
    description:
      "Saat fitur obrolan tersedia di Mode Orang Tua, orang tua bisa bertanya tentang latihan, hasil cek, atau fokus belajar anak. Jawabannya merujuk pada catatan belajar anak yang tersedia.",
    benefit:
      "Orang tua bisa langsung menanyakan bagian yang ingin dipahami, misalnya keterampilan apa yang masih tercatat sebagai fokus latihan.",
    preview: {
      title: "Obrolan Perkembangan",
      details: [
        { label: "Pertanyaan orang tua", text: "Apa fokus latihan anak saat ini?" },
        { label: "Contoh jawaban", text: "Rencana belajar mencatat pecahan senilai sebagai fokus latihan." },
      ],
      caption: "Ilustrasi chatbot perkembangan yang masih dalam pengujian.",
    },
    theme: "parent",
    viewEvent: "feature_progress_chat_view",
  },
  {
    id: "rencana-lanjutan",
    number: "07",
    label: "Rencana Lanjutan",
    title: "Lanjut belajar dari hasil rencana pertama",
    description:
      "Setelah rencana pertama dan Cek Kemajuan akhir selesai, orang tua bisa meminta usulan rencana berikutnya. Adaptify memakai hasil cek akhir untuk menyiapkan fokus lanjutan. Orang tua meninjau fokus dan jadwal sebelum menyetujui rencana baru.",
    benefit:
      "Anak bisa melanjutkan dari hasil latihan sebelumnya. Fokus yang masih perlu diperkuat bisa dibawa ke rencana berikutnya.",
    preview: {
      title: "Rencana Lanjutan",
      details: [
        { label: "Dasar usulan", text: "Hasil Cek Kemajuan akhir dari rencana pertama." },
        { label: "Contoh fokus", text: "Perkuat pecahan senilai bila masih perlu dilatih." },
      ],
      note: "Tinjau fokus dan jadwal, lalu setujui rencana berikutnya.",
      caption: "Ilustrasi perpindahan dari rencana pertama ke rencana berikutnya.",
    },
    theme: "parent",
    viewEvent: "feature_successor_plan_view",
  },
];
