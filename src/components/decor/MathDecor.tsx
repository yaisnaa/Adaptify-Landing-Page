import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type MathIcon =
  | "plus"
  | "minus"
  | "times"
  | "divide"
  | "equals"
  | "one"
  | "two"
  | "three"
  | "triangle"
  | "square"
  | "circle"
  | "hexagon";

type DecorItem = {
  icon: MathIcon;
  /** Posisi & ukuran (kelas Tailwind). Pakai `max-lg:` / `lg:` untuk komposisi mobile vs desktop. */
  className: string;
  /** Kemiringan statis (derajat). */
  tilt: number;
  /** Durasi satu ayunan (detik) dan jeda awal, supaya gerakan tidak serempak. */
  duration: number;
  delay: number;
};

/**
 * Sebaran ikon hero. Posisi dalam % terhadap section hero.
 * Desktop: di margin kiri/kanan, celah antar-kolom, dan sekitar lingkaran ilustrasi; tidak menimpa teks.
 * Mobile: lebih sedikit & lebih kecil, hanya di tepi supaya teks rata tengah tetap bersih.
 */
const HERO_ITEMS: DecorItem[] = [
  // Tampil di semua ukuran
  { icon: "plus", className: "top-[3%] left-[5%] size-6 lg:top-[10%] lg:left-[2.5%] lg:size-9", tilt: -8, duration: 5.5, delay: 0 },
  { icon: "triangle", className: "top-[4%] right-[7%] size-6 lg:top-[6%] lg:right-auto lg:left-[48%] lg:size-10", tilt: 10, duration: 6.5, delay: 0.8 },
  { icon: "circle", className: "top-[21%] left-[3%] size-5 lg:top-[66%] lg:left-[3.5%] lg:size-8", tilt: 0, duration: 7, delay: 1.6 },
  { icon: "two", className: "top-[16%] right-[4%] size-6 lg:top-[30%] lg:right-auto lg:left-[49%] lg:size-9", tilt: 8, duration: 6, delay: 0.4 },
  { icon: "times", className: "top-[70%] right-[6%] size-6 lg:top-[79%] lg:right-auto lg:left-[36%] lg:size-8", tilt: 6, duration: 5, delay: 1.2 },
  { icon: "square", className: "top-[73%] left-[5%] size-6 lg:top-[8%] lg:left-auto lg:right-[5%] lg:size-9", tilt: 14, duration: 7.5, delay: 2 },
  // Desktop saja
  { icon: "equals", className: "hidden lg:block lg:top-[44%] lg:right-[2.5%] lg:size-9", tilt: -6, duration: 6, delay: 2.4 },
  { icon: "three", className: "hidden lg:block lg:top-[69%] lg:left-[49%] lg:size-9", tilt: -10, duration: 6.8, delay: 0.6 },
  { icon: "hexagon", className: "hidden lg:block lg:top-[72%] lg:right-[3%] lg:size-8", tilt: 0, duration: 8, delay: 1 },
  { icon: "minus", className: "hidden lg:block lg:top-[38%] lg:left-[1.5%] lg:size-8", tilt: 12, duration: 5.2, delay: 1.8 },
  { icon: "one", className: "hidden lg:block lg:top-[22%] lg:right-[8%] lg:size-8", tilt: 6, duration: 6.2, delay: 2.8 },
  { icon: "divide", className: "hidden lg:block lg:top-[84%] lg:left-[6%] lg:size-8", tilt: -4, duration: 7.2, delay: 0.2 },
];

/**
 * Sebaran di area 7 langkah (desktop, area yang di-pin): rute langkah ~0–22%, teks ~24–65% (judul di atas
 * ~10–35% tinggi, isi di bawah ~58–85%), HP ~70–100%. Ikon di celah judul–isi, di bawah isi, dan tepi kanan.
 */
const FEATURES_ITEMS: DecorItem[] = [
  // < 1280px kolom teks lebih tinggi (baris lebih banyak): ikon di area teks disembunyikan.
  { icon: "plus", className: "top-[44%] left-[30%] size-7 max-xl:hidden", tilt: -8, duration: 5.5, delay: 0 },
  { icon: "three", className: "top-[49%] left-[47%] size-7 max-xl:hidden", tilt: -10, duration: 6.8, delay: 0.6 },
  { icon: "triangle", className: "top-[7%] right-[3%] size-8", tilt: 10, duration: 6.5, delay: 0.8 },
  { icon: "two", className: "top-[40%] left-[58%] size-7 max-xl:hidden", tilt: 8, duration: 6, delay: 0.4 },
  { icon: "square", className: "top-[48%] right-[1%] size-7", tilt: 14, duration: 7.5, delay: 2 },
  { icon: "times", className: "top-[93%] left-[52%] size-6 max-xl:hidden", tilt: 6, duration: 5, delay: 1.2 },
  { icon: "circle", className: "top-[90%] left-[30%] size-6", tilt: 0, duration: 7, delay: 1.6 },
  { icon: "equals", className: "top-[88%] right-[6%] size-7", tilt: -6, duration: 6, delay: 2.4 },
];

/** Versi kecil untuk tiap langkah di mobile: tiga ikon di sudut. */
const FEATURES_MOBILE_ITEMS: DecorItem[] = [
  { icon: "plus", className: "top-[4%] right-[2%] size-5", tilt: -8, duration: 5.5, delay: 0 },
  { icon: "triangle", className: "top-[52%] left-[-2%] size-6", tilt: 10, duration: 6.5, delay: 0.8 },
  { icon: "two", className: "top-[70%] right-[0%] size-6", tilt: 8, duration: 6, delay: 0.4 },
];

const VARIANTS = { hero: HERO_ITEMS, features: FEATURES_ITEMS, "features-mobile": FEATURES_MOBILE_ITEMS };

/** Pengali durasi ayunan per varian (< 1 = lebih cepat). Area 7 langkah sedikit lebih hidup dari hero. */
const SPEED: Record<keyof typeof VARIANTS, number> = { hero: 1, features: 0.65, "features-mobile": 0.65 };

/**
 * Dekorasi matematika kecil di latar hero (aset: public/illustrations/math, dibuat oleh
 * scripts/illustrations/build-math-icons.mjs).
 *
 * - `animated={false}` → statis, hanya dimiringkan.
 * - `animated` → mengambang pelan (CSS keyframes, transform saja, tanpa JS).
 *   Otomatis berhenti untuk pengguna dengan prefers-reduced-motion (globals.css).
 */
export function MathDecor({
  animated = false,
  variant = "hero",
  className,
}: {
  animated?: boolean;
  variant?: keyof typeof VARIANTS;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 select-none", className)}>
      {VARIANTS[variant].map((item) => (
        <span
          key={item.icon}
          className={cn("absolute", item.className)}
          style={{ rotate: `${item.tilt}deg` }}
        >
          <span
            className={cn("block size-full", animated && "animate-math-float")}
            style={
              animated
                ? ({
                    animationDuration: `${item.duration * SPEED[variant]}s`,
                    animationDelay: `-${item.delay}s`,
                  } as CSSProperties)
                : undefined
            }
          >
            <Image src={`/illustrations/math/${item.icon}.svg`} alt="" width={48} height={48} className="size-full" />
          </span>
        </span>
      ))}
    </div>
  );
}
