import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { HeroAnimation } from "@/components/motion/HeroAnimation";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

/** Section 01 — Hero. Desktop: copy | visual. Tablet & mobile: copy di atas, visual di bawah. */
export function Hero() {
  return (
    <section id={ANCHORS.top} aria-labelledby="hero-title" className="relative overflow-hidden bg-ink-50 pt-12 pb-section lg:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,var(--color-grape-100),transparent)]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="max-w-2xl">
          {hero.eyebrow && <p className="mb-4 text-label uppercase text-grape-700">{hero.eyebrow}</p>}
          <Reveal>
            <h1 id="hero-title" className="font-display text-hero text-balance text-ink-900">
              {hero.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lead text-pretty text-ink-700">{hero.description}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={site.primaryCta.href} size="lg" withArrow event="hero_primary_cta_click">
              {site.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" size="lg" event={hero.secondaryCta.event}>
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
        </div>

        <HeroAnimation
          back={<ProductFrame image={hero.parentScreen} priority sizes="(max-width: 1024px) 55vw, 300px" />}
          front={<ProductFrame image={hero.childScreen} priority sizes="(max-width: 1024px) 55vw, 300px" />}
        />
      </Container>
    </section>
  );
}
