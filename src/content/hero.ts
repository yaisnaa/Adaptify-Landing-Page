/** Section 01 — Hero. Pemilik isi: Orang B. Sumber: Copy Deck "Hero", Handoff §8 Section 01. */
import { anchor, ANCHORS } from "@/lib/anchors";
import { todo } from "./todo";
import type { Cta, ImageAsset } from "./types";

export const hero = {
  /** Opsional. Kosongkan ("") jika tidak dipakai. */
  eyebrow: "",
  title: todo("Headline hero"),
  description: todo("Subheadline hero"),
  secondaryCta: {
    label: todo("Label CTA sekunder hero"),
    href: anchor(ANCHORS.howItWorks),
    event: "hero_secondary_cta_click",
  } satisfies Cta,
  /** Dua screenshot produk: tampilan anak dan tampilan orang tua. Data demo saja. */
  childScreen: {
    src: null,
    alt: todo("Alt screenshot Child Mode di hero"),
    width: 1080,
    height: 2340,
  } satisfies ImageAsset,
  parentScreen: {
    src: null,
    alt: todo("Alt screenshot Parent Mode di hero"),
    width: 1080,
    height: 2340,
  } satisfies ImageAsset,
};
