// Generate spot illustration untuk section highlight (Kuis Awal, Rencana Belajar, Cek Kemajuan).
// Gaya Kani: outline ink tebal, warna pastel token design system, titik-titik dekorasi abu.
// Usage: node scripts/illustrations/build-spot-art.mjs  →  public/illustrations/spots/*.svg (viewBox 160×140)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "illustrations", "spots");
const INK = "#1D1842";
const C = {
  grape500: "#7255F2",
  grape300: "#A895FB",
  grape100: "#E2DAFF",
  mango500: "#FFC21F",
  mango50: "#FFF7DC",
  ocean300: "#72C2FF",
  mint200: "#A9E7C8",
  tomato400: "#FF7A63",
  peach: "#FFDAB6",
  ink100: "#ECEAF8",
  ink200: "#DCD8F0",
  white: "#FFFFFF",
};
const line = (w = 3.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/**
 * Titik dekorasi yang mengambang pelan di sekitar ilustrasi (CSS di dalam SVG → tetap jalan lewat <img>).
 * Tiap titik punya lintasan, durasi, dan jeda sendiri supaya tidak bergerak serempak.
 */
const FLOAT_PATHS = ["dot-a", "dot-b", "dot-c"];
const dots = (list) =>
  list
    .map(
      ([x, y, r], i) =>
        `<circle class="dot" cx="${x}" cy="${y}" r="${r}" fill="${C.ink200}" style="animation-name:${FLOAT_PATHS[i % 3]};animation-duration:${4.2 + i * 0.9}s;animation-delay:-${i * 1.3}s"/>`,
    )
    .join("");
const floatStyle =
  `<style>` +
  `.dot{transform-box:fill-box;transform-origin:center;animation-timing-function:ease-in-out;animation-iteration-count:infinite}` +
  `@keyframes dot-a{0%,100%{transform:translate(0,0)}25%{transform:translate(4px,-6px)}50%{transform:translate(0,-9px)}75%{transform:translate(-4px,-4px)}}` +
  `@keyframes dot-b{0%,100%{transform:translate(0,0)}25%{transform:translate(-5px,-4px)}50%{transform:translate(-2px,-8px)}75%{transform:translate(4px,-3px)}}` +
  `@keyframes dot-c{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(3px,-7px) scale(1.12)}66%{transform:translate(-3px,-5px) scale(.92)}}` +
  `@media (prefers-reduced-motion:reduce){.dot{animation:none}}` +
  `</style>`;
const check = (x, y) =>
  `<path d="M${x - 4} ${y}l3 3 5-6" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140" width="160" height="140" aria-hidden="true"><title>${title}</title>${floatStyle}${body}</svg>\n`;

// 1) Kuis Awal — lembar kuis miring dengan centang + pensil
const quiz = svg(
  "Kuis Awal",
  dots([
    [20, 30, 7],
    [142, 120, 9],
    [132, 18, 5],
  ]) +
    `<g transform="rotate(-8 80 70)">` +
    `<rect x="42" y="26" width="78" height="96" rx="12" fill="${C.grape500}" ${line()}/>` +
    `<rect x="34" y="18" width="78" height="96" rx="12" fill="${C.mango50}" ${line()}/>` +
    `<circle cx="51" cy="40" r="7.5" fill="${C.mint200}" ${line(2.6)}/>${check(51, 40)}` +
    `<rect x="64" y="36" width="36" height="8" rx="4" fill="${C.grape300}"/>` +
    `<circle cx="51" cy="64" r="7.5" fill="${C.mint200}" ${line(2.6)}/>${check(51, 64)}` +
    `<rect x="64" y="60" width="28" height="8" rx="4" fill="${C.ocean300}"/>` +
    `<circle cx="51" cy="88" r="7.5" fill="${C.white}" ${line(2.6)}/>` +
    `<rect x="64" y="84" width="32" height="8" rx="4" fill="${C.mango500}"/>` +
    `</g>` +
    `<g transform="translate(120 72) rotate(32)">` +
    `<rect x="-7" y="-36" width="14" height="52" rx="2" fill="${C.mango500}" ${line(3)}/>` +
    `<path d="M-7 16L0 31L7 16Z" fill="${C.peach}" ${line(3)}/>` +
    `<path d="M-2.6 25.5L0 31L2.6 25.5Z" fill="${INK}"/>` +
    `<rect x="-7" y="-47" width="14" height="12" rx="4" fill="${C.tomato400}" ${line(3)}/>` +
    `<path d="M-2 -30V10" stroke="${C.white}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`,
);

// 2) Rencana Belajar — kalender dengan hari selesai (centang) dan bintang di akhir
const cell = (x, y, kind) => {
  const base = `<rect x="${x}" y="${y}" width="20" height="18" rx="5" ${line(2.6)}`;
  if (kind === "done") return `${base} fill="${C.mint200}"/>${check(x + 10, y + 9)}`;
  if (kind === "today") return `${base} fill="${C.grape100}"/><circle cx="${x + 10}" cy="${y + 9}" r="3.5" fill="${C.grape500}"/>`;
  if (kind === "star")
    return `${base} fill="${C.mango50}"/><path d="M${x + 10} ${y + 2.5}l2 4.3 4.6.6-3.4 3.2.9 4.6-4.1-2.3-4.1 2.3.9-4.6-3.4-3.2 4.6-.6z" fill="${C.mango500}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `${base} fill="${C.ink100}"/>`;
};
const plan = svg(
  "Rencana Belajar",
  dots([
    [18, 106, 8],
    [146, 34, 6],
    [138, 124, 5],
  ]) +
    `<rect x="42" y="34" width="90" height="88" rx="12" fill="${C.grape500}" ${line()}/>` +
    `<rect x="32" y="24" width="90" height="88" rx="12" fill="${C.white}" ${line()}/>` +
    `<path d="M32 36a12 12 0 0 1 12-12h66a12 12 0 0 1 12 12v10H32z" fill="${C.ocean300}" ${line()}/>` +
    `<rect x="50" y="14" width="8" height="18" rx="4" fill="${C.white}" ${line(3)}/>` +
    `<rect x="96" y="14" width="8" height="18" rx="4" fill="${C.white}" ${line(3)}/>` +
    cell(42, 56, "done") +
    cell(67, 56, "done") +
    cell(92, 56, "done") +
    cell(42, 82, "done") +
    cell(67, 82, "today") +
    cell(92, 82, "star"),
);

// 3) Cek Kemajuan — batang naik + panah naik + bintang
const progress = svg(
  "Cek Kemajuan",
  dots([
    [22, 22, 6],
    [146, 102, 8],
    [134, 128, 5],
  ]) +
    `<rect x="38" y="86" width="22" height="32" rx="6" fill="${C.ocean300}" ${line()}/>` +
    `<rect x="68" y="66" width="22" height="52" rx="6" fill="${C.grape300}" ${line()}/>` +
    `<rect x="98" y="44" width="22" height="74" rx="6" fill="${C.mint200}" ${line()}/>` +
    `<path d="M26 118H132" fill="none" ${line()}/>` +
    `<path d="M34 72L60 52L82 58L112 28" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M34 72L60 52L82 58L112 28" fill="none" stroke="${C.tomato400}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M100 24L120 20L116 40Z" fill="${C.tomato400}" ${line(3)}/>` +
    `<path d="M40 18l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1-7.2-3.8-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z" fill="${C.mango500}" ${line(2.8)}/>`,
);

mkdirSync(OUT, { recursive: true });
for (const [name, body] of Object.entries({ quiz, plan, progress })) writeFileSync(join(OUT, `${name}.svg`), body);
console.log(`3 ilustrasi ditulis ke ${OUT}`);
