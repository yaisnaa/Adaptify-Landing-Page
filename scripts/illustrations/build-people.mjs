// Build public/illustrations/people/{child,parent}.svg
// Gaya sama dengan anak di kani-hug.svg (garis tinta tebal, warna token "Ceria").
// Jalankan: node scripts/illustrations/build-people.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const outDir = join(root, "public", "illustrations", "people");
mkdirSync(outDir, { recursive: true });

const INK = "#1D1842";
const SKIN = "#F6C29B";
const SKIN_SHADE = "#E9A77E";
const HAIR = "#4A2C1D";
const CHEEK = "#FF7A63";
const ln = `stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"`;

/** Lengan bergaris tinta: lapisan tinta tebal + lengan baju + kulit. */
const arm = (pts, sleeveEnd, skinStart, sleeve) => `
  <path d="M${pts.join("L")}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${pts[0]}L${sleeveEnd}" fill="none" stroke="${sleeve}" stroke-width="20" stroke-linecap="round"/>
  <path d="M${skinStart}L${pts[pts.length - 1]}" fill="none" stroke="${SKIN}" stroke-width="20" stroke-linecap="round"/>`;

const face = (cx, cy) => `
  <ellipse cx="${cx - 18}" cy="${cy + 8}" rx="6.5" ry="8" fill="${INK}"/>
  <ellipse cx="${cx + 18}" cy="${cy + 8}" rx="6.5" ry="8" fill="${INK}"/>
  <circle cx="${cx - 15.5}" cy="${cy + 4.5}" r="2.3" fill="#FFFFFF"/>
  <circle cx="${cx + 20.5}" cy="${cy + 4.5}" r="2.3" fill="#FFFFFF"/>
  <ellipse cx="${cx - 33}" cy="${cy + 24}" rx="9" ry="5.5" fill="${CHEEK}" opacity="0.45"/>
  <ellipse cx="${cx + 33}" cy="${cy + 24}" rx="9" ry="5.5" fill="${CHEEK}" opacity="0.45"/>
  <path d="M${cx - 13} ${cy + 24}c3 14 23 14 26 0z" fill="${INK}" stroke-width="3.2" ${ln}/>
  <path d="M${cx - 7} ${cy + 31}c3-3 11-3 14 0c-3 3-11 3-14 0z" fill="${CHEEK}"/>`;

const svg = (label, viewBox, body) => {
  const [, , w, h] = viewBox.split(" ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${w}" height="${h}" role="img" aria-label="${label}">${body}</svg>\n`;
};

// ---------- Anak (sama dengan anak di kani-hug, tangan melambai statis) ----------
const SHIRT = "#FFC21F"; // mango 500
const SHIRT_SHADE = "#E89C00"; // mango 600
const PANTS = "#3B4FC4"; // indigo 600
const SHOE = "#22136B"; // night 900

const child = `
  <ellipse cx="452" cy="481" rx="66" ry="8" fill="${INK}" opacity="0.12"/>
  <path d="M424 418h26v50h-26z" fill="${PANTS}" stroke-width="4.2" ${ln}/>
  <path d="M454 418h26v50h-26z" fill="${PANTS}" stroke-width="4.2" ${ln}/>
  <path d="M412 476c0-9 7-14 16-14h20c3 0 5 2 5 5v9z" fill="${SHOE}" stroke-width="4.2" ${ln}/>
  <path d="M492 476c0-9-7-14-16-14h-20c-3 0-5 2-5 5v9z" fill="${SHOE}" stroke-width="4.2" ${ln}/>
  ${arm(["410 366", "396 404", "400 438"], "398 398", "398 404", SHIRT)}
  <path d="M404 360c0-14 12-24 26-24h44c14 0 26 10 26 24v70c0 6-4 10-10 10h-76c-6 0-10-4-10-10z" fill="${SHIRT}" stroke-width="4.2" ${ln}/>
  <path d="M410 416h84" fill="none" stroke="${SHIRT_SHADE}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  <path d="M434 338c4 10 30 10 36 0" fill="none" stroke-width="4.2" ${ln}/>
  ${arm(["492 366", "522 330", "534 290"], "516 337", "523 326", SHIRT)}
  <circle cx="535" cy="281" r="15" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <path d="M440 318h24v24h-24z" fill="${SKIN_SHADE}"/>
  <circle cx="401" cy="294" r="12" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <circle cx="503" cy="294" r="12" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <circle cx="452" cy="290" r="51" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <path d="M401 290c-6-42 22-66 54-64c33 2 55 26 47 64c-6-15-16-25-30-29c-6 9-26 15-46 13c-10 3-19 8-25 16z" fill="${HAIR}" stroke-width="4.2" ${ln}/>
  <path d="M450 228c4-10 14-14 22-10" fill="none" stroke-width="4.2" ${ln}/>
  ${face(452, 290)}`;

writeFileSync(join(outDir, "child.svg"), svg("Seorang anak melambai", "370 214 186 278", child));

// ---------- Orang tua (ibu, rambut bob, blus grape, memegang HP & melambai) ----------
const TOP = "#7255F2"; // grape 500
const TOP_SHADE = "#5536DB"; // grape 600
const TROUSERS = "#2D1A88"; // grape 800
const P_SHOE = "#170C4F"; // night 950
const PHONE = "#1D1842";

const parent = `
  <ellipse cx="100" cy="352" rx="72" ry="8" fill="${INK}" opacity="0.12"/>
  <path d="M70 252h28v88h-28z" fill="${TROUSERS}" stroke-width="4.2" ${ln}/>
  <path d="M102 252h28v88h-28z" fill="${TROUSERS}" stroke-width="4.2" ${ln}/>
  <path d="M56 350c0-9 7-14 16-14h22c3 0 5 2 5 5v9z" fill="${P_SHOE}" stroke-width="4.2" ${ln}/>
  <path d="M144 350c0-9-7-14-16-14h-22c-3 0-5 2-5 5v9z" fill="${P_SHOE}" stroke-width="4.2" ${ln}/>
  <path d="M56 168c0-17 13-30 30-30h28c17 0 30 13 30 30v90c0 6-4 10-10 10H66c-6 0-10-4-10-10z" fill="${TOP}" stroke-width="4.2" ${ln}/>
  <path d="M62 236h76" fill="none" stroke="${TOP_SHADE}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  <path d="M84 140l16 18l16-18" fill="none" stroke-width="4.2" ${ln}/>
  <!-- lengan dekat: menekuk, memegang HP di depan badan -->
  ${arm(["62 168", "50 214", "84 222"], "52 206", "58 216", TOP)}
  <rect x="80" y="196" width="22" height="36" rx="5" fill="${PHONE}" stroke-width="3.2" ${ln}/>
  <rect x="84" y="201" width="14" height="24" rx="2" fill="#A895FB"/>
  <circle cx="86" cy="222" r="11" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <!-- lengan jauh: terangkat, melambai -->
  ${arm(["138 168", "168 132", "176 96"], "160 141", "167 130", TOP)}
  <circle cx="178" cy="84" r="14" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <!-- leher & kepala -->
  <path d="M88 118h24v26h-24z" fill="${SKIN_SHADE}"/>
  <path d="M52 112c-8-52 20-82 50-82c32 0 58 28 48 82c-2 14-8 24-16 28l-68 0c-8-4-14-14-14-28z" fill="${HAIR}" stroke-width="4.2" ${ln}/>
  <circle cx="100" cy="92" r="44" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <path d="M56 92c-2-36 20-58 46-58c28 0 48 22 44 58c-10-14-24-24-42-28c-8 10-28 16-48 28z" fill="${HAIR}" stroke-width="4.2" ${ln}/>
  ${face(100, 88)}`;

writeFileSync(join(outDir, "parent.svg"), svg("Orang tua memegang HP dan melambai", "26 22 176 340", parent));

console.log("ok: child.svg, parent.svg");
