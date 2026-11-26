import Image from "next/image";
import { highlights } from "@/content/highlights";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { STAGGER } from "@/lib/animation";

/**
 * Section highlight tepat di bawah hero.
 * Susunan: judul + subjudul (tengah) → 3 kolom [ilustrasi spot → judul → deskripsi] → satu tombol pill di tengah.
 * Mobile: kolom bertumpuk, tetap rata tengah.
 */
export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="bg-white py-16 lg:py-20">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="highlights-title" className="font-display text-h3 text-balance text-ink-900 lg:text-[2.5rem] lg:leading-tight">
            {highlights.title}
          </h2>
          <p className="mt-3 text-lead text-pretty text-ink-700">{highlights.description}</p>
        </Reveal>

        <ul className="mt-12 grid gap-12 sm:grid-cols-3 sm:gap-8 lg:mt-14">
          {highlights.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * STAGGER} className="flex flex-col items-center text-center">
                <Image
                  src={`/illustrations/spots/${item.art}.svg`}
                  alt=""
                  width={160}
                  height={140}
                  className="h-auto w-36 lg:w-40"
                />
                <h3 className="mt-5 font-display text-section-title text-ink-900 lg:text-[1.375rem]">{item.title}</h3>
                <p className="mt-2 max-w-xs text-body text-pretty text-ink-700">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center lg:mt-14">
          <Button href={site.primaryCta.href} size="lg" event="highlights_cta_click" className="min-w-56 rounded-pill!">
            {site.primaryCta.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
