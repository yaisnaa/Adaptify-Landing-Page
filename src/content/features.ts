/**
 * Tujuh core features (Technical Stack §13, §14, §28).
 * Pemilik isi: Orang B. Sumber: Copy Deck "Feature 01–07", Handoff §9 (termasuk guardrail tiap fitur).
 *
 * `id`, `number`, `theme` dan `viewEvent` adalah struktur (jangan diubah tanpa diskusi dengan Orang A).
 * Screenshot: taruh di `public/images/features/<id>.avif`, lalu isi `src`, `width`, `height`.
 */
import type { Feature, ImageAsset } from "./types";

/** Screenshot belum tersedia → UI menampilkan placeholder. Ganti per fitur dengan objek gambar lengkap saat file siap. */
const screen = (alt: string): ImageAsset => ({ src: null, alt, width: 1080, height: 2340 });

export const featuresSection = {
  /** Copy usulan (tidak ada di Copy Deck) — perlu review tim. */
  title: "Tujuh langkah Adaptify mendampingi belajar anak.",
  closingLine: "Satu perjalanan belajar untuk anak. Satu gambaran yang jelas untuk orang tua.",
};

export const features: Feature[] = [
  {
    id: "diagnostic",
    number: "01",
    label: "Kenali Kemampuan",
    title: "Mulai dari memahami, bukan menebak.",
    description:
      "Adaptify membantu memetakan kemampuan awal anak sehingga perjalanan belajar dimulai dari apa yang benar-benar mereka butuhkan. Hasil evaluasi digunakan untuk memahami area yang sudah kuat dan area yang masih membutuhkan perhatian.",
    image: screen("Tampilan evaluasi kemampuan awal anak di Adaptify"),
    theme: "understand",
    viewEvent: "feature_01_view",
  },
  {
    id: "learning-path",
    number: "02",
    label: "Belajar Sesuai Kebutuhan",
    title: "Setiap anak punya perjalanan belajarnya sendiri.",
    description:
      "Adaptify membantu mengarahkan aktivitas belajar berdasarkan kebutuhan dan perkembangan anak, bukan memberikan pengalaman yang sama kepada semua pengguna.",
    image: screen("Tampilan jalur belajar yang disesuaikan dengan kebutuhan anak"),
    theme: "understand",
    viewEvent: "feature_02_view",
  },
  {
    id: "practice",
    number: "03",
    label: "Latihan Terarah",
    title: "Bukan lebih banyak soal. Lebih tepat soal.",
    description:
      "Setiap latihan memiliki tujuan yang jelas untuk membantu anak memperkuat kemampuan tertentu sehingga waktu belajar digunakan pada area yang memang perlu dikembangkan.",
    image: screen("Tampilan latihan soal terarah untuk anak"),
    theme: "understand",
    viewEvent: "feature_03_view",
  },
  {
    id: "child-mode",
    number: "04",
    label: "Child Mode",
    title: "Dibuat untuk anak, bukan sekadar dipakai oleh anak.",
    description:
      "Child Mode memberikan pengalaman yang sederhana, ramah, dan mudah dipahami sehingga anak dapat fokus pada aktivitas belajar tanpa dibebani informasi yang tidak mereka perlukan.",
    image: screen("Tampilan beranda Child Mode Adaptify"),
    theme: "child",
    viewEvent: "feature_04_view",
  },
  {
    id: "checkpoint",
    number: "05",
    label: "Checkpoint Berkala",
    title: "Tidak hanya selesai belajar. Pastikan mereka berkembang.",
    description:
      "Checkpoint berkala membantu melihat perubahan pemahaman anak setelah menjalani aktivitas belajar, sehingga perkembangan tidak hanya dinilai dari banyaknya tugas yang selesai.",
    image: screen("Tampilan checkpoint berkala untuk melihat perubahan pemahaman anak"),
    theme: "child",
    viewEvent: "feature_05_view",
  },
  {
    id: "parent-insight",
    number: "06",
    label: "Parent Insight",
    title: "Dari aktivitas belajar menjadi insight yang berarti.",
    description:
      "Orang tua tidak perlu membaca angka dan grafik yang rumit. Adaptify menerjemahkan perkembangan belajar menjadi informasi yang lebih mudah dipahami dan digunakan.",
    image: screen("Tampilan ringkasan perkembangan belajar anak di Parent Mode"),
    theme: "parent",
    viewEvent: "feature_06_view",
  },
  {
    id: "actionable-guidance",
    number: "07",
    label: "Langkah Berikutnya",
    title: "Bukan hanya tahu hasilnya. Tahu apa yang harus dilakukan berikutnya.",
    description:
      "Adaptify membantu orang tua memahami kapan anak membutuhkan dukungan dan memberikan langkah sederhana yang dapat dilakukan untuk mendampingi proses belajarnya.",
    image: screen("Tampilan saran langkah berikutnya untuk orang tua di Adaptify"),
    theme: "parent",
    viewEvent: "feature_07_view",
  },
];
