/** Section 13 — Closing CTA. Pemilik isi: Orang B. Sumber: Copy Deck "Closing CTA", Handoff §13. */
import { anchor, ANCHORS } from "@/lib/anchors";
import type { Cta } from "./types";

export const closingCta = {
  title: "Setiap anak belajar dengan caranya sendiri.",
  subtitle: "Berikan perjalanan belajar yang mampu mengikutinya.",
  description:
    "Kenali kebutuhan anak, bantu mereka berkembang, dan pahami setiap langkah perjalanannya bersama Adaptify.",
  secondaryCta: {
    label: "Pelajari Cara Kerjanya",
    href: anchor(ANCHORS.howItWorks),
    event: "closing_secondary_cta_click",
  } satisfies Cta,
};
