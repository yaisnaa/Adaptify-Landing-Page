"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import { track } from "@vercel/analytics";
import type { FeatureTheme, FeatureWithImage, ImageAsset } from "@/content/types";
import { EASE, MEDIA } from "@/lib/animation";
import { cn } from "@/lib/utils";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MathDecor } from "@/components/decor/MathDecor";
import { TrackView } from "./TrackView";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Nuansa per fase cerita (Technical Stack §14). */
const THEME_ACCENT: Record<FeatureTheme, string> = {
  understand: "text-grape-700 bg-grape-50",
  child: "text-mango-700 bg-mango-50",
  parent: "text-indigo-600 bg-indigo-50",
};

/** Tinggi navbar sticky (h-18 = 72px). Area pin dimulai tepat di bawahnya. */
const NAV_OFFSET = 72;
/** Jarak HP yang di-zoom ke navbar & tepi bawah layar (px). */
const ZOOM_MARGIN = 16;
/** Jarak scroll per langkah (persen tinggi layar). Kecil = "scroll sedikit langsung pindah". */
const SCROLL_PER_STEP = 55;

/* ------------------------------------------------------------------------------------------------ */
/* Panggung HP: Kani mengintip di belakang, HP 3D rebah → tegak, potongan layar pop up di depan       */
/* ------------------------------------------------------------------------------------------------ */

type StageSize = "sm" | "lg";

/**
 * Kani di pojok kanan atas: kepala & tangan mengintip dari balik HP, badan tertutup HP.
 * Potongan layar menempel di sisi kiri bawah HP. Total lebar panggung lg = 60 + 240 + 60 = 360px.
 */
const STAGE = {
  lg: { phone: "w-[240px]", kani: "-right-[60px] -top-[54px] w-[160px]", pop: "-left-[60px] top-[50%] w-[200px]" },
  sm: { phone: "w-[180px]", kani: "-right-[44px] -top-[40px] w-[120px]", pop: "-left-[48px] top-[52%] w-[160px]" },
} as const;

/** Urutan animasi: HP berdiri (0–0.8 dtk) → Kani mengintip (0.45) → potongan layar pop up (0.7). */
const PHONE_FROM: TargetAndTransition = { rotateX: 78, y: 36, opacity: 0 };
const PHONE_TO: TargetAndTransition = { rotateX: 0, y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE.fluid } };
const KANI_FROM: TargetAndTransition = { x: -48, y: 70, rotate: 0, opacity: 0 };
const KANI_TO: TargetAndTransition = {
  x: 0,
  y: 0,
  rotate: 12,
  opacity: 1,
  transition: { delay: 0.45, duration: 0.6, ease: EASE.fluid },
};
const POP_FROM: TargetAndTransition = { x: 90, y: 10, scale: 0.4, opacity: 0 };
const POP_TO: TargetAndTransition = {
  x: 0,
  y: 0,
  scale: 1,
  opacity: 1,
  transition: { delay: 0.7, type: "spring", stiffness: 260, damping: 20 },
};
const SHADOW_FROM: TargetAndTransition = { scaleX: 1.6, opacity: 0.35 };
const SHADOW_TO: TargetAndTransition = { scaleX: 1, opacity: 1, transition: { duration: 0.85, ease: EASE.fluid } };

/** Efek zoom in saat kursor di atas HP / potongan layar. Reduced motion: transisi dimatikan di globals.css. */
const HOVER_ZOOM = "transition-transform duration-300 ease-out";

function Cutout({ image }: { image: ImageAsset }) {
  if (image.src) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full rounded-2xl border-[3px] border-ink-900 shadow-lift"
      />
    );
  }
  return (
    <ImagePlaceholder
      label={`Potongan layar: ${image.alt}`}
      width={image.width}
      height={image.height}
      className="rounded-2xl bg-white shadow-lift [&>span:first-of-type]:text-[12px] [&>span:first-of-type]:leading-tight"
    />
  );
}

/** Cahaya putih tepat di tengah, di belakang HP (lingkaran lembut, pudar ke luar). */
function PhoneGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 z-0 aspect-square w-[200%] -translate-x-1/2 lg:w-[170%] -translate-y-1/2 rounded-full"
      style={{
        background:
          "radial-gradient(closest-side, #fff 0%, color-mix(in oklab, #fff 85%, transparent) 35%, color-mix(in oklab, #fff 40%, transparent) 65%, transparent 100%)",
      }}
    />
  );
}

/**
 * `trigger="mount"`: animasi jalan saat langkah aktif (desktop, dipakai bersama AnimatePresence).
 * `trigger="inView"`: animasi jalan saat terlihat di layar (mobile).
 */
function PhoneStage({
  feature,
  size,
  trigger,
  zoomEnabled = false,
  onZoomChange,
}: {
  feature: FeatureWithImage;
  size: StageSize;
  trigger: "mount" | "inView";
  /** false = hover tidak men-zoom (mis. section sudah tidak di-pin). Zoom yang sedang jalan ikut batal. */
  zoomEnabled?: boolean;
  /** Ada = mode zoom desktop: hover HP → HP membesar hampir setinggi layar di posisinya. */
  onZoomChange?: (zoomed: boolean) => void;
}) {
  const s = STAGE[size];
  const zoomable = Boolean(onZoomChange);
  const zoomRef = useRef<HTMLDivElement>(null);
  const [zoomState, setZoom] = useState<{ scale: number; y: number } | null>(null);
  const zoom = zoomEnabled ? zoomState : null;
  const reduceMotion = useReducedMotion();

  const startZoom = () => {
    const el = zoomRef.current;
    if (!el || zoom || !zoomEnabled) return;
    const r = el.getBoundingClientRect();
    // Faktor CSS zoom leluhur (0.84 di 1024–1279px): translate dihitung di koordinat lokal.
    const factor = r.height / el.offsetHeight || 1;
    const top = NAV_OFFSET + ZOOM_MARGIN;
    const bottom = window.innerHeight - ZOOM_MARGIN;
    const scale = (bottom - top) / r.height;
    if (scale <= 1) return;
    // Posisi horizontal tetap; vertikal digeser seperlunya supaya HP yang membesar tetap di dalam layar.
    setZoom({ scale, y: ((top + bottom) / 2 - (r.top + r.height / 2)) / factor });
    onZoomChange?.(true);
  };
  const endZoom = () => {
    setZoom(null);
    onZoomChange?.(false);
  };

  const anim = (from: TargetAndTransition, to: TargetAndTransition) =>
    trigger === "mount"
      ? { initial: from, animate: to }
      : { initial: from, whileInView: to, viewport: { once: true, amount: 0.45 } };

  return (
    <div className="relative mx-auto [perspective:1400px]" aria-label={feature.image.alt} role="img">
      <div className={cn("relative", s.phone)}>
        <PhoneGlow />

        {/* Kani mengintip dari balik HP */}
        <motion.div data-motion aria-hidden className={cn("absolute z-0", s.kani)} {...anim(KANI_FROM, KANI_TO)}>
          <Image src="/illustrations/kani/kani-wave.svg" alt="" width={384} height={512} className="h-auto w-full" />
        </motion.div>

        {/* Bayangan di "meja" */}
        <motion.div
          data-motion
          aria-hidden
          className={cn(
            "absolute -bottom-4 left-1/2 z-0 h-5 w-[86%] -translate-x-1/2 rounded-full bg-ink-900/15 blur-[6px]",
            zoom && "invisible",
          )}
          {...anim(SHADOW_FROM, SHADOW_TO)}
        />

        {/* HP 3D: rebah (rotateX) → tegak, poros di tepi bawah */}
        <motion.div
          data-motion
          aria-hidden
          className={cn("relative", zoom ? "z-30" : "z-10")}
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
          {...anim(PHONE_FROM, PHONE_TO)}
        >
          {/* Zoom saat hover (wrapper terpisah supaya tidak bentrok dengan transform animasi masuk) */}
          {zoomable ? (
            <motion.div
              ref={zoomRef}
              data-phone-zoom
              className={zoomEnabled ? "cursor-zoom-in" : undefined}
              onMouseEnter={startZoom}
              onMouseLeave={endZoom}
              initial={false}
              animate={zoom ?? { scale: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: EASE.fluid }}
            >
              {/* sizes 390px: gambar tetap tajam saat HP diperbesar */}
              <ProductFrame image={feature.image} sizes="390px" className="max-w-none" />
            </motion.div>
          ) : (
            <div className={cn(HOVER_ZOOM, "hover:scale-105")}>
              <ProductFrame image={feature.image} sizes="180px" className="max-w-none" />
            </div>
          )}
        </motion.div>

        {/* Potongan bagian penting, pop up keluar dari HP. Saat HP di-zoom: pindah ke belakang HP. */}
        <motion.div data-motion className={cn("absolute z-20", s.pop)} {...anim(POP_FROM, POP_TO)}>
          <div className={cn(HOVER_ZOOM, "hover:scale-110")}>
            <Cutout image={feature.highlight} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* Teks langkah                                                                                       */
/* ------------------------------------------------------------------------------------------------ */

/**
 * `showLabel={false}` di desktop: nomor & nama langkah sudah tampil di rute sebelah kiri.
 * `bodyClassName`: posisi blok isi (desktop: didorong ke bawah, sejajar dekat tepi bawah HP).
 */
function StepCopy({
  feature,
  showLabel = true,
  bodyClassName = "mt-6",
}: {
  feature: FeatureWithImage;
  showLabel?: boolean;
  bodyClassName?: string;
}) {
  return (
    <>
      {showLabel && (
        <p
          className={cn(
            "mb-5 inline-flex items-center gap-2 rounded-pill px-3 py-1 text-label uppercase",
            THEME_ACCENT[feature.theme],
          )}
        >
          <span aria-hidden>{feature.number}</span>
          {feature.label}
        </p>
      )}
      {/* 1024–1279px: kolom teks sempit, judul sedikit diperkecil supaya muat di area pin. */}
      <h3 className="font-display text-h2 text-balance text-ink-900 lg:max-xl:text-[2.5rem]">{feature.title}</h3>
      <div className={bodyClassName}>
        <p className="text-lead text-justify hyphens-auto text-ink-700">{feature.description}</p>
        {feature.benefit && (
          <p className="mt-5 border-l-4 border-grape-300 pl-4 text-body text-justify hyphens-auto text-ink-700">
            {feature.benefit}
          </p>
        )}
      </div>
    </>
  );
}


/* ------------------------------------------------------------------------------------------------ */
/* Rute langkah (desktop): jalur berkelok, Kani melompat ke titik langkah aktif                        */
/* ------------------------------------------------------------------------------------------------ */

/** Lebar kolom rute (px) dan posisi x titik langkah: bergantian kiri–kanan supaya jalurnya berkelok. */
const ROUTE_W = 72;
const stopX = (i: number) => (i % 2 === 0 ? 22 : 50);
/**
 * Titik pertama/terakhir = tengah baris label (h-10 → 20px) + padding wrapper.
 * Padding atas lebih besar supaya Kani yang berdiri di titik pertama tidak menempel ke navbar.
 */
const ROUTE_PAD_TOP = 56;
const ROUTE_PAD_BOTTOM = 8;

function StepRoute({ features, active }: { features: FeatureWithImage[]; active: number }) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const last = features.length - 1;

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setH(entry.contentRect.height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stopY = (i: number) => (h * i) / last;
  // Kurva S antar-titik (tangen vertikal) → tiap ruas sama panjang, jadi progres = active / last.
  const d = features
    .map((_, i) => {
      if (i === 0) return `M ${stopX(0)} 0`;
      const y0 = stopY(i - 1);
      const y1 = stopY(i);
      const mid = (y0 + y1) / 2;
      return `C ${stopX(i - 1)} ${mid} ${stopX(i)} ${mid} ${stopX(i)} ${y1}`;
    })
    .join(" ");

  return (
    <div className="relative h-full" style={{ paddingTop: ROUTE_PAD_TOP, paddingBottom: ROUTE_PAD_BOTTOM }}>
      {/* Area jalur: sejajar dengan titik tengah baris label pertama s.d. terakhir */}
      <div
        ref={areaRef}
        aria-hidden
        className="pointer-events-none absolute left-0"
        style={{ top: ROUTE_PAD_TOP + 20, bottom: ROUTE_PAD_BOTTOM + 20, width: ROUTE_W }}
      >
        {h > 0 && (
          <>
            <svg width={ROUTE_W} height={h} className="absolute inset-0 overflow-visible" fill="none">
              {/* Jalur yang belum dilalui: putus-putus */}
              <path
                d={d}
                className="stroke-(--ad-fox-fur) opacity-40"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="1 9"
              />
              {/* Jalur yang sudah dilalui */}
              <motion.path
                d={d}
                className="stroke-(--ad-fox-fur)"
                strokeWidth={4}
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: last ? active / last : 0 }}
                transition={{ duration: 0.55, ease: EASE.fluid }}
              />
            </svg>

            {/* Titik singgah tiap langkah */}
            {features.map((f, i) => (
              <span
                key={f.id}
                className={cn(
                  "absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-[3px] ring-ink-50 transition-colors duration-300",
                  i <= active ? "bg-(--ad-fox-fur)" : "bg-(--ad-fox-cream)",
                )}
                style={{ left: stopX(i), top: stopY(i) }}
              />
            ))}

            {/* Kani: berjalan ke titik langkah aktif, melompat kecil tiap pindah */}
            <motion.div
              className="absolute z-10 w-11 -translate-x-1/2 -translate-y-[92%]"
              initial={false}
              animate={{ left: stopX(active), top: stopY(active) }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
            >
              <motion.div
                key={active}
                initial={{ y: 0, rotate: 0 }}
                animate={{ y: [0, -14, 0, -5, 0], rotate: [0, -8, 6, 0, 0] }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Image src="/illustrations/kani/kani-jump.svg" alt="" width={384} height={512} className="h-auto w-full" />
              </motion.div>
            </motion.div>
          </>
        )}
      </div>

      <ol className="relative flex h-full flex-col justify-between" aria-label="Langkah">
        {features.map((f, i) => (
          <li
            key={f.id}
            className="flex h-10 items-center"
            style={{ paddingLeft: ROUTE_W + 12 }}
            aria-current={i === active ? "step" : undefined}
          >
            <span
              className={cn(
                "text-body-small leading-tight transition-colors duration-300",
                i === active ? "font-extrabold text-ink-900" : i < active ? "font-bold text-grape-700" : "font-bold text-ink-500",
              )}
            >
              <span className="sr-only">Langkah {f.number}: </span>
              {f.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* FeatureStory                                                                                       */
/* ------------------------------------------------------------------------------------------------ */

/**
 * DESAIN 1 — satu langkah = satu layar.
 *
 * Desktop (≥1024px): area di-pin setinggi layar. Tiap ~55% tinggi layar scroll = satu langkah (dengan snap).
 * Kolom: [daftar 01–07 membentang vertikal + garis progres] [teks besar, justify] [panggung HP].
 * Mobile: tiap langkah setinggi satu layar (tanpa pin, Technical Stack §31), panggung HP beranimasi saat terlihat.
 */
export function FeatureStory({ features }: { features: FeatureWithImage[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinActive, setPinActive] = useState(false);
  const tracked = useRef(new Set<number>());
  const last = features.length - 1;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktop, () => {
        const st = ScrollTrigger.create({
          trigger: pinRef.current,
          start: `top ${NAV_OFFSET}px`,
          end: `+=${last * SCROLL_PER_STEP}%`,
          pin: true,
          snap: { snapTo: 1 / last, duration: { min: 0.2, max: 0.5 }, ease: "power2.inOut", delay: 0.05 },
          onUpdate: (self) => setActive(Math.round(self.progress * last)),
        });

        // Zoom HP hanya boleh selama section ini sedang di-pin, bukan saat masuk/keluar section.
        // Tidak memakai `isActive`/onToggle: snap menaruh langkah pertama & terakhir TEPAT di start/end,
        // dan di titik itu GSAP menganggap trigger tidak aktif. Di sini batasnya inklusif.
        const syncPinActive = () => setPinActive(window.scrollY >= st.start - 1 && window.scrollY <= st.end + 1);
        syncPinActive();
        window.addEventListener("scroll", syncPinActive, { passive: true });
        return () => {
          window.removeEventListener("scroll", syncPinActive);
          setPinActive(false);
        };
      });
      return () => mm.revert();
    },
    { dependencies: [last] },
  );

  // Analytics: kirim event view sekali per langkah (desktop).
  useEffect(() => {
    if (tracked.current.has(active) || !window.matchMedia(MEDIA.desktop).matches) return;
    tracked.current.add(active);
    track(features[active].viewEvent);
  }, [active, features]);

  const feature = features[active];

  // HP yang sedang di-zoom (per langkah, jadi otomatis batal saat pindah langkah). Latar lain diblur.
  const [zoomedStep, setZoomedStep] = useState<number | null>(null);
  const zoomed = pinActive && zoomedStep === active;
  const backdrop = cn("transition-[filter,opacity] duration-300", zoomed && "blur-sm opacity-60");

  // Scroll dikunci selama HP di-zoom: scroll akan memindah langkah (pin) di bawah HP yang sedang dibesarkan.
  // Sengaja tidak memakai `overflow: hidden` di body (scrollbar hilang → lebar berubah → ScrollTrigger hitung ulang).
  useEffect(() => {
    if (!zoomed) return;
    const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
    const block = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.key)) e.preventDefault();
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);
    return () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
    };
  }, [zoomed]);

  return (
    <>
      {/* ---------- Desktop: di-pin, satu langkah per layar ---------- */}
      {/* Saat di-pin elemen ini position: fixed (tidak ikut terpotong body): isi jangan melewati tepi layar. */}
      <div ref={pinRef} className="relative hidden h-[calc(100vh-72px)] lg:block">
        <MathDecor variant="features" animated className={cn("transition-[filter,opacity] duration-300", zoomed ? "blur-sm opacity-30" : "opacity-60")} />

        <div className="relative grid h-full grid-rows-[minmax(0,1fr)] grid-cols-[200px_minmax(0,1fr)_300px] gap-8 pt-4 pb-10 xl:grid-cols-[250px_minmax(0,1fr)_380px] xl:gap-12">
          {/* Rute langkah: Kani berjalan dari satu titik ke titik berikutnya */}
          <div className={backdrop}>
            <StepRoute features={features} active={active} />
          </div>

          {/*
            Teks langkah aktif, dibingkai oleh tinggi HP:
            - judul mulai sedikit (~24px) di bawah tepi atas HP,
            - blok isi berakhir sedikit (~32px) di atas tepi bawah HP.
            HP berada di tengah kolom (+40px turun), tinggi ±496px (xl) / ±417px (lg, zoom 0.84);
            tinggi kolom = 100vh − 128px → tepi atas HP = 50vh − 272px (xl) / 50vh − 232px (lg) dari atas kolom,
            tepi bawah HP = 50vh − 352px (xl) / 50vh − 312px (lg) dari dasar kolom.
          */}
          {/* Jarak atas/bawah dibuat spacer yang bisa menyusut: judul panjang tidak membuat area pin melar. */}
          <div className={cn("flex min-h-0", backdrop)} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                data-motion
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: EASE.standard }}
                className="flex h-full max-w-[40rem] flex-col"
              >
                <div aria-hidden className="min-h-4 shrink basis-[calc(50vh-208px)] xl:basis-[calc(50vh-248px)]" />
                <StepCopy feature={feature} showLabel={false} bodyClassName="mt-auto pt-10" />
                <div aria-hidden className="min-h-4 shrink basis-[calc(50vh-280px)] xl:basis-[calc(50vh-320px)]" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Panggung HP: digeser sedikit ke kanan bawah supaya tidak mendekati judul */}
          <div className="flex translate-x-6 translate-y-10 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                data-motion
                exit={{ opacity: 0, y: -24, transition: { duration: 0.25 } }}
                // Layar 1024–1279px: panggung diperkecil supaya kolom teks tetap lega.
                className="max-xl:[zoom:0.84]"
              >
                <PhoneStage
                  feature={feature}
                  size="lg"
                  trigger="mount"
                  zoomEnabled={pinActive}
                  onZoomChange={(z) => setZoomedStep(z ? active : null)}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ---------- Mobile & tablet: satu langkah per layar, tanpa pin ---------- */}
      <ol className="lg:hidden">
        {features.map((f) => (
          <li key={f.id} className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center gap-10 py-12">
            <MathDecor variant="features-mobile" animated className="opacity-60" />
            <TrackView event={f.viewEvent} className="relative">
              <StepCopy feature={f} />
            </TrackView>
            <PhoneStage feature={f} size="sm" trigger="inView" />
          </li>
        ))}
      </ol>
    </>
  );
}
