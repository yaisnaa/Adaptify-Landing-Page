/** Section 03 — Introducing Adaptify. Pemilik isi: Orang B. Sumber: Copy Deck "Intro", Handoff §8 Section 03. */
import { todo } from "./todo";
import type { IconName } from "./types";

export const intro = {
  title: todo("Headline intro"),
  subtitle: todo("Subheadline intro"),
  description: todo("Paragraf intro"),
  /** Mini principle, 3 langkah. */
  principles: [
    { label: todo("Prinsip 1"), icon: "compass" },
    { label: todo("Prinsip 2"), icon: "sliders" },
    { label: todo("Prinsip 3"), icon: "plant" },
  ] satisfies { label: string; icon: IconName }[],
};
