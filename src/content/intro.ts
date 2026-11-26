/** Section 03 — Introducing Adaptify. Pemilik isi: Orang B. Sumber: Copy Deck "Intro", Handoff §8 Section 03. */
import type { IconName } from "./types";

export const intro = {
  title: "Kenalkan, Adaptify.",
  subtitle: "Pendamping belajar yang menyesuaikan perjalanan belajar dengan kebutuhan setiap anak.",
  description:
    "Adaptify memadukan evaluasi kemampuan, latihan terarah, pemantauan perkembangan, dan panduan untuk orang tua dalam satu pengalaman belajar yang terhubung.",
  /** Mini principle, 3 langkah. */
  principles: [
    { label: "Kenali", icon: "compass" },
    { label: "Sesuaikan", icon: "sliders" },
    { label: "Berkembang", icon: "plant" },
  ] satisfies { label: string; icon: IconName }[],
};
