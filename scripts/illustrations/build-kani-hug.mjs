// Build kani-hug.svg: Kani (pose "offer") merangkul seorang anak.
// Usage: node build-hug.mjs <kani-offer.svg> <out.svg>
import { readFileSync, writeFileSync } from "node:fs";

const [, , src, out] = process.argv;
let svg = readFileSync(src, "utf8").replaceAll("kani-offer-", "kani-hug-");

const INK = "#1D1842";
const SKIN = "#F6C29B";
const SKIN_SHADE = "#E9A77E";
const HAIR = "#4A2C1D";
const SHIRT = "#FFC21F"; // mango 500
const SHIRT_SHADE = "#E89C00"; // mango 600
const PANTS = "#3B4FC4"; // indigo 600
const SHOE = "#22136B"; // night 900
const ln = `stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"`;

// 1) Lengan Kani: dari bahu, turun melewati punggung anak, cakar di bahu jauh anak.
const armOld = "m240 285.3l47.5 33.3l61-13";
const armNew = "M240 285.3L298 334L408 356";
svg = svg.replaceAll(`d="${armOld}"`, `d="${armNew}"`);
svg = svg.replace(`d="m242.2 282.3l46 32.9l59.5-13.2"`, `d="M242.2 282.3L297 330.5L407 352.5"`);

// Cakar: geser dari (353.7,303) ke ujung lengan baru.
const dx = 66,
  dy = 50;
svg = svg.replace(/(<path d="m375\.4 292c[^"]*"[^>]*\/>)/, `<g transform="translate(${dx} ${dy})">$1`);
svg = svg.replace(/(<path d="m370\.6 301\.2l[^"]*"[^>]*\/>)/, `$1</g>`);

// 2) Anak, digambar DI DEPAN Kani: lengan dan cakar Kani berada di belakang punggung anak.
const child = `
<g id="child" transform="translate(378 481) scale(1.06) translate(-452 -481)">
  <ellipse cx="452" cy="481" rx="66" ry="8" fill="${INK}" opacity="0.12"/>
  <!-- kaki & sepatu -->
  <path d="M424 418h26v50h-26z" fill="${PANTS}" stroke-width="4.2" ${ln}/>
  <path d="M454 418h26v50h-26z" fill="${PANTS}" stroke-width="4.2" ${ln}/>
  <path d="M412 476c0-9 7-14 16-14h20c3 0 5 2 5 5v9z" fill="${SHOE}" stroke-width="4.2" ${ln}/>
  <path d="M492 476c0-9-7-14-16-14h-20c-3 0-5 2-5 5v9z" fill="${SHOE}" stroke-width="4.2" ${ln}/>
  <!-- lengan dekat (turun di sisi badan) -->
  <path d="M410 366L396 404L400 438" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M410 366L398 398" fill="none" stroke="${SHIRT}" stroke-width="20" stroke-linecap="round"/>
  <path d="M398 404L400 436" fill="none" stroke="${SKIN}" stroke-width="20" stroke-linecap="round"/>
  <!-- badan / kaos -->
  <path d="M404 360c0-14 12-24 26-24h44c14 0 26 10 26 24v70c0 6-4 10-10 10h-76c-6 0-10-4-10-10z" fill="${SHIRT}" stroke-width="4.2" ${ln}/>
  <path d="M410 416h84" fill="none" stroke="${SHIRT_SHADE}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  <path d="M434 338c4 10 30 10 36 0" fill="none" stroke-width="4.2" ${ln}/>
  <!-- lengan jauh (terangkat, melambai). Bahu (492,366) = pojok kiri-bawah bbox grup → poros putar. -->
  <g class="wave-arm">
  <path d="M492 366L522 330L534 290" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M492 366L516 337" fill="none" stroke="${SHIRT}" stroke-width="20" stroke-linecap="round"/>
  <path d="M523 326L533 293" fill="none" stroke="${SKIN}" stroke-width="20" stroke-linecap="round"/>
  <circle cx="535" cy="281" r="15" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <path d="M528 276c4-3 10-3 14 0" fill="none" stroke="${SKIN_SHADE}" stroke-width="3" stroke-linecap="round"/>
  </g>
  <!-- leher, telinga, kepala -->
  <path d="M440 318h24v24h-24z" fill="${SKIN_SHADE}"/>
  <circle cx="401" cy="294" r="12" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <circle cx="503" cy="294" r="12" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <circle cx="452" cy="290" r="51" fill="${SKIN}" stroke-width="4.2" ${ln}/>
  <!-- rambut -->
  <path d="M401 290c-6-42 22-66 54-64c33 2 55 26 47 64c-6-15-16-25-30-29c-6 9-26 15-46 13c-10 3-19 8-25 16z" fill="${HAIR}" stroke-width="4.2" ${ln}/>
  <path d="M450 228c4-10 14-14 22-10" fill="none" stroke-width="4.2" ${ln}/>
  <!-- wajah -->
  <ellipse cx="434" cy="298" rx="6.5" ry="8" fill="${INK}"/>
  <ellipse cx="470" cy="298" rx="6.5" ry="8" fill="${INK}"/>
  <circle cx="436.5" cy="294.5" r="2.3" fill="#FFFFFF"/>
  <circle cx="472.5" cy="294.5" r="2.3" fill="#FFFFFF"/>
  <ellipse cx="419" cy="314" rx="9" ry="5.5" fill="#FF7A63" opacity="0.45"/>
  <ellipse cx="485" cy="314" rx="9" ry="5.5" fill="#FF7A63" opacity="0.45"/>
  <path d="M439 314c3 14 23 14 26 0z" fill="${INK}" stroke-width="3.2" ${ln}/>
  <path d="M445 321c3-3 11-3 14 0c-3 3-11 3-14 0z" fill="#FF7A63"/>
</g>`;

// Sisipkan anak setelah seluruh tubuh Kani (paling depan).
svg = svg.replace(/<\/svg>\s*$/, `${child}</svg>`);

// Animasi lambaian tangan anak: 3 kali, sekali jalan, mulai setelah ilustrasi selesai naik di hero (~1,2 dtk).
// Ditanam di SVG karena ilustrasi dipakai sebagai <img>. Mati untuk prefers-reduced-motion.
const waveStyle = `<style>
.wave-arm{transform-box:fill-box;transform-origin:0% 100%;animation:kani-hug-wave 1.8s ease-in-out 1.2s 1 both}
@keyframes kani-hug-wave{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(14deg)}30%,60%{transform:rotate(-8deg)}}
@media (prefers-reduced-motion:reduce){.wave-arm{animation:none}}
</style>`;
svg = svg.replace("</defs>", `</defs>${waveStyle}`);

// 3) Kanvas lebih lebar untuk memuat anak.
svg = svg
  .replace('viewBox="0 0 384 512" width="384" height="512"', 'viewBox="0 0 524 512" width="524" height="512"')
  .replace('aria-label="Kani, offer"', 'aria-label="Kani merangkul seorang anak"');

writeFileSync(out, svg);
console.log("written", out, svg.length, "bytes");
