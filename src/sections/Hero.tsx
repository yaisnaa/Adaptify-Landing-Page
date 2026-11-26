import Image from "next/image";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { HeroAnimation } from "@/components/motion/HeroAnimation";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";
import { cn } from "@/lib/utils";

/** Warna lingkaran ikon highlight, berurutan (soft fill + ikon strong dari design system). */
const HIGHLIGHT_TONES = ["bg-mint-50 text-mint-600", "bg-tomato-100 text-tomato-600", "bg-ocean-50 text-ocean-600"];

/** Bintang kecil 4 sudut untuk dekorasi latar gelap (mobile). */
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
 * Desktop (≥ 1024px), latar terang, dua kolom:
 *   [ copy + tombol + link play ]  [ ilustrasi di atas lingkaran bertumpuk ]
 *   [ bar highlight 3 item menumpang di bagian bawah hero                ]
 */
export function Hero() {
  return (
    <>
      <section
        id={ANCHORS.top}
        aria-labelledby="hero-title"
        className="relative overflow-hidden bg-ink-50"
      >
        <Container className="grid grid-cols-1 items-center gap-10 pt-10 lg:grid-cols-2 lg:gap-8 lg:pt-6">
          {/* ---------- Copy ---------- */}
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:pb-28 lg:text-left">
            {hero.eyebrow && (
              <p className="mb-4 text-body-small font-extrabold text-grape-700 lg:text-label lg:uppercase">
                {hero.eyebrow}
              </p>
            )}
            <Reveal>
              <h1 id="hero-title" className="font-display text-hero text-balance text-ink-900">
                {hero.title} <span className="block text-grape-600">{hero.titleHighlight}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lead text-pretty text-ink-700">{hero.description}</p>
            </Reveal>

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
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                size="lg"
                event={hero.secondaryCta.event}
                className="w-full rounded-pill!"
              >
                {hero.secondaryCta.label}
              </Button>
            </Reveal>

            {/* Tombol desktop: tombol utama + link dengan ikon play */}
            <Reveal delay={0.2} className="mt-8 hidden flex-wrap items-center gap-x-8 gap-y-4 lg:flex">
              <Button href={site.primaryCta.href} size="lg" event="hero_primary_cta_click">
                {site.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="tertiary" withPlayIcon event={hero.secondaryCta.event}>
                {hero.secondaryCta.label}
              </Button>
            </Reveal>
          </div>

          {/* ---------- Ilustrasi ---------- */}
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[540px] lg:self-end">
            {/* Mobile: blob + bintang */}
            <div aria-hidden className="lg:hidden">
              <svg viewBox="0 0 400 300" className="absolute inset-x-0 bottom-6 w-full text-grape-100">
                <path
                  d="M58 120C70 50 150 18 220 30c70 12 140 44 150 110c10 66-40 130-130 140c-90 10-200-10-196-80c2-30 8-50 14-80z"
                  fill="currentColor"
                />
              </svg>
              <Sparkle className="top-4 left-6 size-4 text-grape-300" />
              <Sparkle className="top-16 right-4 size-3 text-mango-500" />
              <Sparkle className="top-1/2 left-0 size-3 text-ocean-300" />
            </div>

            {/* Desktop: lingkaran bertumpuk */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 hidden translate-y-1/4 justify-center lg:flex">
              <div className="flex aspect-square w-full items-center justify-center rounded-full bg-grape-100">
                <div className="aspect-square w-[72%] rounded-full bg-grape-300/60" />
              </div>
            </div>

            <HeroAnimation className="relative -mb-4 lg:-mb-16">
              <Image
                src="/illustrations/kani/kani-hug.svg"
                alt={hero.illustrationAlt}
                width={500}
                height={512}
                priority
                className="h-auto w-full"
              />
            </HeroAnimation>
          </div>
        </Container>

        {/* Mobile: tepi bawah bergelombang */}
        <svg
          aria-hidden
          viewBox="0 0 400 40"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-8 w-full text-white sm:h-12 lg:hidden"
        >
          <path d="M0 22C80 0 160 0 240 14s120 18 160 6V40H0z" fill="currentColor" />
        </svg>
      </section>

      {/* ---------- Bar highlight ---------- */}
      <div className="relative z-10 bg-white pt-6 lg:pt-0">
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-1/2 bg-ink-50 lg:block" />
        <Container className="relative">
          <ul className="grid gap-6 rounded-card bg-white px-6 py-8 shadow-lift sm:grid-cols-3 sm:gap-4 lg:px-12 lg:py-10">
            {hero.highlights.map((item, i) => (
              <li key={i} className="flex items-center gap-4 sm:justify-center">
                <span
                  className={cn(
                    "inline-flex size-14 shrink-0 items-center justify-center rounded-full lg:size-16",
                    HIGHLIGHT_TONES[i % HIGHLIGHT_TONES.length],
                  )}
                >
                  <Icon name={item.icon} size={28} />
                </span>
                <span className="max-w-[12ch] font-display text-item-title font-bold text-ink-900 lg:text-[1.375rem] lg:leading-tight">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </>
  );
}
