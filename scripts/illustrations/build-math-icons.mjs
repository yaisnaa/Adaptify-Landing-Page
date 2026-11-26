// Generate ikon dekorasi matematika (gaya Kani: outline ink tebal + warna pastel token design system).
// Usage: node scripts/illustrations/build-math-icons.mjs
// Output: public/illustrations/math/*.svg (viewBox 48×48)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "illustrations", "math");
const INK = "#1D1842";
const C = {
  grape: "#A895FB", // grape 300
  mango: "#FFC21F", // mango 500
  tomato: "#FF7A63", // tomato 400
  ocean: "#72C2FF", // ocean 300
  mint: "#A9E7C8", // mint 200
  berry: "#FFC3C9", // berry 200
};

const svg = (name, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">` +
  `<title>${name}</title>${body}</svg>\n`;

/** Garis tebal dengan outline ink (teknik yang sama dengan lengan Kani). */
const stroke = (d, color) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Bidang terisi dengan outline ink + kilau putih kecil. */
const shape = (el, gloss) =>
  el.replace("/>", ` stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`) +
  `<path d="${gloss}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;

const icons = {
  // Bidang datar
  triangle: shape(`<path d="M24 7L42 39H6Z" fill="${C.mango}"/>`, "M21 16L16 25"),
  square: shape(`<rect x="9" y="9" width="30" height="30" rx="5" fill="${C.ocean}"/>`, "M15 15V22"),
  circle: shape(`<circle cx="24" cy="24" r="16" fill="${C.tomato}"/>`, "M15 21C16 17 18.5 15 22 14"),
  hexagon: shape(`<path d="M24 6L40 15V33L24 42L8 33V15Z" fill="${C.mint}"/>`, "M13 18V25"),
  // Angka
  one: stroke("M17 16L26 10V38M18 38H34", C.grape),
  two: stroke("M14 17C14 11 19 9 24 9C30 9 34 13 33 18C32 24 22 30 14 38H34", C.ocean),
  three: stroke("M15 11H32L22 21C30 20.5 35 25 34 30.5C33 36.5 27 39.5 21 38.5C17.5 38 15.5 36.5 14 35", C.berry),
  // Operasi
  plus: stroke("M24 10V38M10 24H38", C.grape),
  minus: stroke("M10 24H38", C.mango),
  times: stroke("M13 13L35 35M35 13L13 35", C.tomato),
  equals: stroke("M11 17H37M11 31H37", C.ocean),
  divide:
    stroke("M10 24H38", C.mint) +
    `<circle cx="24" cy="11" r="4.5" fill="${C.mint}" stroke="${INK}" stroke-width="2.5"/>` +
    `<circle cx="24" cy="37" r="4.5" fill="${C.mint}" stroke="${INK}" stroke-width="2.5"/>`,
};

mkdirSync(OUT, { recursive: true });
for (const [name, body] of Object.entries(icons)) writeFileSync(join(OUT, `${name}.svg`), svg(name, body));
console.log(`${Object.keys(icons).length} ikon ditulis ke ${OUT}`);
