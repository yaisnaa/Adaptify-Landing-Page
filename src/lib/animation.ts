/**
 * Motion system (Technical Stack §8). Satu sumber untuk durasi dan easing semua animasi.
 *
 * Level 1 — micro interaction (150–300ms): hover, focus, navbar.
 * Level 2 — section transition (400–800ms): reveal heading, card, screenshot.
 * Level 3 — storytelling: hanya Hero, Bridge, Feature Journey.
 */

/** Easing dari design system (`--ad-ease-*`), dalam format cubic-bezier untuk Motion. */
export const EASE = {
  standard: [0.2, 0, 0, 1],
  decelerate: [0, 0, 0.2, 1],
  fluid: [0.16, 1, 0.3, 1],
} as const;

export const DURATION = {
  micro: 0.2,
  section: 0.6,
  story: 0.8,
} as const;

/** Jarak geser saat reveal. Kecil dan halus. */
export const REVEAL_OFFSET = 24;

/** Jeda antar-elemen saat stagger. */
export const STAGGER = 0.08;

/** Media query yang dipakai GSAP matchMedia dan logika responsive animation. */
export const MEDIA = {
  desktop: "(min-width: 1024px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  finePointer: "(pointer: fine)",
} as const;
