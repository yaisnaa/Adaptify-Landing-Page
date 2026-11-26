import { cn } from "@/lib/utils";

/**
 * Ilustrasi spot section highlight yang interaktif, dirender sebagai SVG inline (bukan <img>) supaya bisa
 * bereaksi saat di-hover. Bentuknya sama dengan public/illustrations/spots/*.svg
 * (scripts/illustrations/build-spot-art.mjs) — kalau bentuk diubah, ubah keduanya.
 *
 * CSS animasi ditaruh di <style> di dalam SVG (bukan globals.css) supaya ikut komponen.
 * - Semua: titik ungu muda mengambang pelan; saat hover gambar sedikit membesar (zoom 8%).
 * - QuizArt: hover → pensil menulis di baris terakhir, lalu centang muncul.
 * - PlanArt: hover → centang muncul satu per satu di hari yang selesai, lalu bintang memantul.
 * - ProgressArt: hover → panah merah meluncur ke atas (garis tergambar dari pangkal, kepala panah melesat).
 */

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

const line = (w = 3.5) => ({
  stroke: INK,
  strokeWidth: w,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
});

const SPOT_CSS = `
.spot-art{transform-origin:50% 50%;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.spot-art:hover{transform:scale(1.08)}
.spot-dot{transform-box:fill-box;transform-origin:center;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
@keyframes spot-dot-a{0%,100%{transform:translate(0,0)}25%{transform:translate(4px,-6px)}50%{transform:translate(0,-9px)}75%{transform:translate(-4px,-4px)}}
@keyframes spot-dot-b{0%,100%{transform:translate(0,0)}25%{transform:translate(-5px,-4px)}50%{transform:translate(-2px,-8px)}75%{transform:translate(4px,-3px)}}
@keyframes spot-dot-c{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(3px,-7px) scale(1.12)}66%{transform:translate(-3px,-5px) scale(.92)}}
@keyframes spot-pop{0%{opacity:0;transform:scale(0)}70%{opacity:1;transform:scale(1.25)}100%{opacity:1;transform:scale(1)}}
.spot-pop{opacity:0;transform-box:fill-box;transform-origin:center}

/* Kuis: ujung pensil diam di (103.6, 98.3); baris terakhir (miring -8deg) kira-kira (70,88) -> (94,84). */
@keyframes spot-quiz-write{0%{transform:translate(0,0)}22%{transform:translate(-34px,-10px)}32%{transform:translate(-29px,-14px)}42%{transform:translate(-24px,-10px)}52%{transform:translate(-19px,-14px)}62%{transform:translate(-14px,-11px)}72%{transform:translate(-10px,-15px)}100%{transform:translate(0,0)}}
.spot-art:hover .spot-quiz-pencil{animation:spot-quiz-write 1.6s ease-in-out forwards}

/* Rencana: bintang memantul setelah centang terakhir. */
@keyframes spot-star-bounce{0%,100%{transform:translateY(0) rotate(0)}40%{transform:translateY(-6px) rotate(-12deg)}70%{transform:translateY(0) rotate(8deg)}}
.spot-plan-star{transform-box:fill-box;transform-origin:center}
.spot-art:hover .spot-plan-star{animation:spot-star-bounce .6s ease-in-out var(--d) 1}

/*
  Kemajuan: panah meluncur ke atas. Garis (panjang ±98) digambar ulang dari pangkal, kepala panah muncul di
  ruas terakhir (mulai ±56% panjang garis), mengikuti ujung garis, lalu sedikit melesat ke kanan atas.
*/
@keyframes spot-arrow-draw{0%{stroke-dashoffset:99}90%,100%{stroke-dashoffset:0}}
@keyframes spot-arrow-head{0%,56%{opacity:0;transform:translate(-30px,30px)}58%{opacity:1;transform:translate(-28px,28px)}90%{opacity:1;transform:translate(5px,-5px)}100%{opacity:1;transform:translate(0,0)}}
.spot-art:hover .spot-arrow-line{animation:spot-arrow-draw .8s linear forwards}
.spot-art:hover .spot-arrow-head{animation:spot-arrow-head .8s linear forwards}

.spot-art:hover .spot-pop{animation:spot-pop .4s cubic-bezier(.34,1.56,.64,1) var(--d) forwards}
@media (prefers-reduced-motion:reduce){.spot-dot{animation:none}.spot-art:hover .spot-quiz-pencil,.spot-art:hover .spot-plan-star,.spot-art:hover .spot-arrow-line,.spot-art:hover .spot-arrow-head{animation:none}.spot-art:hover .spot-pop{animation:none;opacity:1}}
`;

function Check({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x - 4} ${y}l3 3 5-6`}
      fill="none"
      stroke={INK}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

type Dot = [x: number, y: number, r: number];
const DOT_PATHS = ["spot-dot-a", "spot-dot-b", "spot-dot-c"];

/** Bingkai bersama: viewBox 160×140, <style>, dan titik mengambang. */
function SpotSvg({ dots, className, children }: { dots: Dot[]; className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 140" width={160} height={140} aria-hidden className={cn("spot-art overflow-visible", className)}>
      <style>{SPOT_CSS}</style>
      {dots.map(([x, y, r], i) => (
        <circle
          key={`${x}-${y}`}
          className="spot-dot"
          cx={x}
          cy={y}
          r={r}
          fill={C.ink200}
          style={{
            animationName: DOT_PATHS[i % 3],
            animationDuration: `${4.2 + i * 0.9}s`,
            animationDelay: `-${i * 1.3}s`,
          }}
        />
      ))}
      {children}
    </svg>
  );
}

/** Elemen yang muncul (pop) saat hover, setelah `delay` detik. */
function Pop({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <g className="spot-pop" style={{ "--d": `${delay}s` } as React.CSSProperties}>
      {children}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------- */

export function QuizArt({ className }: { className?: string }) {
  return (
    <SpotSvg
      className={className}
      dots={[
        [20, 30, 7],
        [142, 120, 9],
        [132, 18, 5],
      ]}
    >
      <g transform="rotate(-8 80 70)">
        <rect x={42} y={26} width={78} height={96} rx={12} fill={C.grape500} {...line()} />
        <rect x={34} y={18} width={78} height={96} rx={12} fill={C.mango50} {...line()} />
        <circle cx={51} cy={40} r={7.5} fill={C.mint200} {...line(2.6)} />
        <Check x={51} y={40} />
        <rect x={64} y={36} width={36} height={8} rx={4} fill={C.grape300} />
        <circle cx={51} cy={64} r={7.5} fill={C.mint200} {...line(2.6)} />
        <Check x={51} y={64} />
        <rect x={64} y={60} width={28} height={8} rx={4} fill={C.ocean300} />
        {/* Baris terakhir: kosong; saat hover terisi hijau + centang setelah pensil selesai menulis */}
        <circle cx={51} cy={88} r={7.5} fill={C.white} {...line(2.6)} />
        <Pop delay={1.15}>
          <circle cx={51} cy={88} r={7.5} fill={C.mint200} {...line(2.6)} />
          <Check x={51} y={88} />
        </Pop>
        <rect x={64} y={84} width={32} height={8} rx={4} fill={C.mango500} />
      </g>

      {/* Pensil: wrapper digerakkan CSS; posisi diam ada di transform atribut di dalamnya */}
      <g className="spot-quiz-pencil">
        <g transform="translate(120 72) rotate(32)">
          <rect x={-7} y={-36} width={14} height={52} rx={2} fill={C.mango500} {...line(3)} />
          <path d="M-7 16L0 31L7 16Z" fill={C.peach} {...line(3)} />
          <path d="M-2.6 25.5L0 31L2.6 25.5Z" fill={INK} />
          <rect x={-7} y={-47} width={14} height={12} rx={4} fill={C.tomato400} {...line(3)} />
          <path d="M-2 -30V10" stroke={C.white} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        </g>
      </g>
    </SpotSvg>
  );
}

/* ---------------------------------------------------------------------------------------------- */

/** Hari di kalender. Hari "selesai" kosong saat diam; saat hover terisi hijau + centang, berurutan. */
const PLAN_DONE: [number, number][] = [
  [42, 56],
  [67, 56],
  [92, 56],
  [42, 82],
];
const PLAN_STEP = 0.22; // jeda antar-centang (detik)

export function PlanArt({ className }: { className?: string }) {
  const starDelay = PLAN_DONE.length * PLAN_STEP + 0.15;
  return (
    <SpotSvg
      className={className}
      dots={[
        [18, 106, 8],
        [146, 34, 6],
        [138, 124, 5],
      ]}
    >
      <rect x={42} y={34} width={90} height={88} rx={12} fill={C.grape500} {...line()} />
      <rect x={32} y={24} width={90} height={88} rx={12} fill={C.white} {...line()} />
      <path d="M32 36a12 12 0 0 1 12-12h66a12 12 0 0 1 12 12v10H32z" fill={C.ocean300} {...line()} />
      <rect x={50} y={14} width={8} height={18} rx={4} fill={C.white} {...line(3)} />
      <rect x={96} y={14} width={8} height={18} rx={4} fill={C.white} {...line(3)} />

      {PLAN_DONE.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={20} height={18} rx={5} fill={C.ink100} {...line(2.6)} />
          <Pop delay={i * PLAN_STEP}>
            <rect x={x} y={y} width={20} height={18} rx={5} fill={C.mint200} {...line(2.6)} />
            <Check x={x + 10} y={y + 9} />
          </Pop>
        </g>
      ))}

      {/* Hari ini */}
      <rect x={67} y={82} width={20} height={18} rx={5} fill={C.grape100} {...line(2.6)} />
      <circle cx={77} cy={91} r={3.5} fill={C.grape500} />

      {/* Bintang di akhir rencana: memantul setelah centang terakhir */}
      <rect x={92} y={82} width={20} height={18} rx={5} fill={C.mango50} {...line(2.6)} />
      <path
        className="spot-plan-star"
        style={{ "--d": `${starDelay}s` } as React.CSSProperties}
        d="M102 84.5l2 4.3 4.6.6-3.4 3.2.9 4.6-4.1-2.3-4.1 2.3.9-4.6-3.4-3.2 4.6-.6z"
        fill={C.mango500}
        stroke={INK}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </SpotSvg>
  );
}

/* ---------------------------------------------------------------------------------------------- */

const ARROW = "M34 72L60 52L82 58L112 28";
/** Panjang garis panah (32,8 + 22,8 + 42,4 ≈ 98) dibulatkan ke atas; sama dengan nilai di spot-arrow-draw. */
const ARROW_LENGTH = 99;

export function ProgressArt({ className }: { className?: string }) {
  return (
    <SpotSvg
      className={className}
      dots={[
        [22, 22, 6],
        [146, 102, 8],
        [134, 128, 5],
      ]}
    >
      <rect x={38} y={86} width={22} height={32} rx={6} fill={C.ocean300} {...line()} />
      <rect x={68} y={66} width={22} height={52} rx={6} fill={C.grape300} {...line()} />
      <rect x={98} y={44} width={22} height={74} rx={6} fill={C.mint200} {...line()} />
      <path d="M26 118H132" fill="none" {...line()} />

      {/*
        Panah naik: garis (outline tinta + merah) utuh, ditampilkan lewat mask yang "digambar" dari pangkal.
        Dash langsung di garis outline tebal tidak dirender browser, jadi animasinya di mask.
      */}
      <mask id="spot-progress-arrow" maskUnits="userSpaceOnUse" x={0} y={0} width={160} height={140}>
        <path
          className="spot-arrow-line"
          d={ARROW}
          strokeDasharray={ARROW_LENGTH}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g mask="url(#spot-progress-arrow)">
        <path d={ARROW} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d={ARROW} fill="none" stroke={C.tomato400} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path className="spot-arrow-head" d="M100 24L120 20L116 40Z" fill={C.tomato400} {...line(3)} />

      <path
        d="M40 18l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1-7.2-3.8-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z"
        fill={C.mango500}
        {...line(2.8)}
      />
    </SpotSvg>
  );
}
