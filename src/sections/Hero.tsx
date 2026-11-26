import Image from "next/image";
import { hero as heroContent } from "@/content/hero";
import { site } from "@/content/site";
import type { HeroContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MathDecor } from "@/components/decor/MathDecor";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { HeroAnimation } from "@/components/motion/HeroAnimation";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";
import { cn } from "@/lib/utils";

/** Konten hero dibaca lewat kontrak HeroContent: eyebrow & CTA sekunder opsional. */
const hero: HeroContent = heroContent;

/** Dekorasi matematika di latar hero: `true` = mengambang pelan, `false` = statis. */
const MATH_DECOR_ANIMATED = true;

/** Bintang kecil 4 sudut di sekitar ilustrasi. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("absolute", className)}>
      <path d="M12 0c1 7 5 11 12 12c-7 1-11 5-12 12c-1-7-5-11-12-12c7-1 11-5 12-12z" fill="currentColor" />
    </svg>
  );
}

/**
 * Section 01 — Hero. Dua komposisi berbeda (Technical Stack §10):
 *
 * Warna sama di semua ukuran (latar ink 50). Yang berbeda hanya komposisinya.
 *
 * Mobile & tablet (< 1024px), semua rata tengah:
 *   eyebrow → headline → deskripsi → 2 tombol penuh (bertumpuk) → ilustrasi di atas blob → tepi bawah bergelombang
 *
 * Desktop (≥ 1024px), dua kolom:
 *   [ copy + tombol + link play ]  [ ilustrasi di atas blob + bintang ]
 *   tepi bawah bergelombang. Highlight (Kuis Awal, Rencana Belajar, Cek Kemajuan) = section sendiri: Highlights.tsx
 *
 * Bentuk objek (blob, bintang, gelombang) sama di semua ukuran.
 */
export function Hero() {
  return (
    <>
      <section
        id={ANCHORS.top}
        aria-labelledby="hero-title"
        // lg:pb-10 = ruang gelombang; bagian bawah ilustrasi terpotong tepi section dan tertutup gelombang.
        className="relative overflow-hidden bg-ink-50 lg:pb-10"
      >
        <MathDecor animated={MATH_DECOR_ANIMATED} />
        <Container className="relative grid grid-cols-1 items-center gap-10 pt-10 lg:grid-cols-2 lg:gap-8 lg:pt-6">
          {/* ---------- Copy ---------- */}
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:pb-28 lg:text-left">
            {hero.eyebrow && (
              <p className="mb-4 text-body-small font-extrabold text-grape-700 lg:text-label lg:uppercase">
                {hero.eyebrow}
              </p>
            )}
            {/* Headline & deskripsi sengaja tanpa animasi masuk: langsung terbaca saat halaman terbuka. */}
            <h1 id="hero-title" className="font-display text-hero text-balance text-ink-900">
              {hero.title} <span className="block text-grape-600">{hero.titleHighlight}</span>
            </h1>
            <p className="mt-5 text-lead text-pretty text-ink-700">{hero.description}</p>

            {/* Tombol mobile: dua tombol penuh, bertumpuk */}
            <Reveal delay={0.2} className="mx-auto mt-8 flex max-w-sm flex-col gap-4 lg:hidden">
              <Button
                href={site.primaryCta.href}
                size="lg"
                event="hero_primary_cta_click"
                className="w-full rounded-pill!"
              >
                {site.primaryCta.label}
              </Button>
              {hero.secondaryCta && (
                <Button
                  href={hero.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  event={hero.secondaryCta.event}
                  className="w-full rounded-pill!"
                >
                  {hero.secondaryCta.label}
                </Button>
              )}
            </Reveal>

            {/* Tombol desktop: tombol utama + link dengan ikon play */}
            <Reveal delay={0.2} className="mt-8 hidden flex-wrap items-center gap-x-8 gap-y-4 lg:flex">
              <Button href={site.primaryCta.href} size="lg" event="hero_primary_cta_click">
                {site.primaryCta.label}
              </Button>
              {hero.secondaryCta && (
                <Button href={hero.secondaryCta.href} variant="tertiary" withPlayIcon event={hero.secondaryCta.event}>
                  {hero.secondaryCta.label}
                </Button>
              )}
            </Reveal>
          </div>

          {/* ---------- Ilustrasi ---------- */}
          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[420px] lg:max-w-[540px] lg:self-end">
            {/* Blob + bintang di belakang ilustrasi (semua ukuran) */}
            <div aria-hidden>
              <svg viewBox="0 0 400 300" className="absolute inset-x-0 bottom-6 w-full text-grape-100 lg:bottom-20">
                <path
                  d="M58 120C70 50 150 18 220 30c70 12 140 44 150 110c10 66-40 130-130 140c-90 10-200-10-196-80c2-30 8-50 14-80z"
                  fill="currentColor"
                />
              </svg>
              <Sparkle className="top-4 left-6 size-4 text-grape-300 lg:size-5" />
              <Sparkle className="top-16 right-4 size-3 text-mango-500 lg:size-4" />
              <Sparkle className="top-1/2 left-0 size-3 text-ocean-300 lg:size-4" />
            </div>

            <HeroAnimation className="relative -mb-4 lg:-mb-16">
              <Image
                src="/illustrations/kani/kani-hug.svg"
                alt={hero.illustrationAlt}
                width={524}
                height={512}
                priority
                className="h-auto w-full"
              />
            </HeroAnimation>
          </div>
        </Container>

        {/* Tepi bawah bergelombang (semua ukuran) */}
        <WaveEdge position="bottom" />
      </section>
    </>
  );
}
