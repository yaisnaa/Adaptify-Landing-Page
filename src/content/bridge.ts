/** Section 04 — Adaptify sebagai jembatan. Pemilik isi: Orang B. Sumber: Copy Deck "Bridge", Handoff §8 Section 04. */
import { todo } from "./todo";

export const bridge = {
  title: todo("Headline bridge"),
  without: {
    label: todo("Label 'Tanpa Adaptify'"),
    steps: [todo("Langkah 1"), todo("Langkah 2"), todo("Langkah 3"), todo("Langkah 4")],
  },
  with: {
    label: todo("Label 'Dengan Adaptify'"),
    steps: [todo("Langkah 1"), todo("Langkah 2"), todo("Langkah 3"), todo("Langkah 4"), todo("Langkah 5")],
  },
  transitionLine: todo("Kalimat transisi ke Features"),
};
