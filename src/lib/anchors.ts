/** ID section untuk navigasi anchor (Development Handoff §31). Dipakai bersama oleh section dan konten. */
export const ANCHORS = {
  top: "top",
  problem: "masalah",
  intro: "kenalkan-adaptify",
  howItWorks: "cara-kerja",
  features: "fitur",
  whyAdaptify: "mengapa-adaptify",
  evidence: "mengapa-ini-penting",
  closing: "mulai",
} as const;

export const anchor = (id: (typeof ANCHORS)[keyof typeof ANCHORS]) => `#${id}`;
