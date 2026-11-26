/** Section 13 — Closing CTA. Pemilik isi: Orang B. Sumber: Copy Deck "Closing CTA", Handoff §13. */
import { anchor, ANCHORS } from "@/lib/anchors";
import { todo } from "./todo";
import type { Cta } from "./types";

export const closingCta = {
  title: todo("Headline closing"),
  subtitle: todo("Subheadline closing"),
  description: todo("Supporting copy closing"),
  secondaryCta: {
    label: todo("Label CTA sekunder closing"),
    href: anchor(ANCHORS.howItWorks),
    event: "closing_secondary_cta_click",
  } satisfies Cta,
};
