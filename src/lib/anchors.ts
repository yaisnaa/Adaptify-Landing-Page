/** ID section untuk navigasi anchor. Dipakai bersama oleh section dan konten. */
export const ANCHORS = {
  top: "top",
  howItWorks: "cara-kerja",
  features: "fitur",
  whyAdaptify: "mengapa-adaptify",
  evidence: "riset",
  faq: "faq",
  about: "tentang",
} as const;

export const anchor = (id: (typeof ANCHORS)[keyof typeof ANCHORS]) => `#${id}`;
