/**
 * Tujuh core features (Technical Stack §13, §14, §28).
 * Pemilik isi: Orang B. Sumber: Copy Deck "Feature 01–07", Handoff §9 (termasuk guardrail tiap fitur).
 *
 * `id`, `number`, `theme` dan `viewEvent` adalah struktur (jangan diubah tanpa diskusi dengan Orang A).
 * Screenshot: taruh di `public/images/features/<id>.avif`, lalu isi `src`, `width`, `height`.
 */
import { todo } from "./todo";
import type { Feature } from "./types";

const screen = (alt: string) => ({ src: null, alt, width: 1080, height: 2340 });

export const featuresSection = {
  title: todo("Judul section fitur (opsional, boleh pakai transisi Bridge)"),
  closingLine: todo("End-of-section line (Copy Deck setelah Feature 07)"),
};

export const features: Feature[] = [
  {
    id: "diagnostic",
    number: "01",
    label: todo("Label fitur 01"),
    title: todo("Judul fitur 01"),
    description: todo("Deskripsi fitur 01"),
    image: screen(todo("Alt screenshot diagnostic anak")),
    theme: "understand",
    viewEvent: "feature_01_view",
  },
  {
    id: "learning-path",
    number: "02",
    label: todo("Label fitur 02"),
    title: todo("Judul fitur 02"),
    description: todo("Deskripsi fitur 02"),
    image: screen(todo("Alt screenshot learning path")),
    theme: "understand",
    viewEvent: "feature_02_view",
  },
  {
    id: "practice",
    number: "03",
    label: todo("Label fitur 03"),
    title: todo("Judul fitur 03"),
    description: todo("Deskripsi fitur 03"),
    image: screen(todo("Alt screenshot latihan")),
    theme: "understand",
    viewEvent: "feature_03_view",
  },
  {
    id: "child-mode",
    number: "04",
    label: todo("Label fitur 04"),
    title: todo("Judul fitur 04"),
    description: todo("Deskripsi fitur 04"),
    image: screen(todo("Alt screenshot Child Mode")),
    theme: "child",
    viewEvent: "feature_04_view",
  },
  {
    id: "checkpoint",
    number: "05",
    label: todo("Label fitur 05"),
    title: todo("Judul fitur 05"),
    description: todo("Deskripsi fitur 05"),
    image: screen(todo("Alt screenshot checkpoint")),
    theme: "child",
    viewEvent: "feature_05_view",
  },
  {
    id: "parent-insight",
    number: "06",
    label: todo("Label fitur 06"),
    title: todo("Judul fitur 06"),
    description: todo("Deskripsi fitur 06"),
    image: screen(todo("Alt screenshot parent progress")),
    theme: "parent",
    viewEvent: "feature_06_view",
  },
  {
    id: "actionable-guidance",
    number: "07",
    label: todo("Label fitur 07"),
    title: todo("Judul fitur 07"),
    description: todo("Deskripsi fitur 07"),
    image: screen(todo("Alt screenshot actionable guidance")),
    theme: "parent",
    viewEvent: "feature_07_view",
  },
];
