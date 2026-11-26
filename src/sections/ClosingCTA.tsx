import Image from "next/image";
import { closingCta } from "@/content/closing-cta";
import { site } from "@/content/site";
import type { ClosingContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

const content: ClosingContent = closingCta;

/** Penutup ("Tentang") di band gelap (night 900). Tombol utama mango. Subjudul & CTA sekunder opsional. */
export function ClosingCTA() {
  return (
    <Section
      id={ANCHORS.about}
      tone="night"
      labelledBy="closing-title"
      containerClassName="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]"
    >
      <Reveal>
        <h2 id="closing-title" className="font-display text-h2 text-balance text-white">
          {content.title}
        </h2>
        {content.subtitle && (
          <p className="mt-3 font-display text-h3 text-balance text-mango-300">{content.subtitle}</p>
        )}
        <p className="mt-6 max-w-xl text-lead text-night-100">{content.description}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href={site.primaryCta.href} variant="play" size="lg" withArrow event="closing_cta_click">
            {site.primaryCta.label}
          </Button>
          {content.secondaryCta && (
            <Button
              href={content.secondaryCta.href}
              variant="secondary-inverse"
              size="lg"
              event={content.secondaryCta.event}
            >
              {content.secondaryCta.label}
            </Button>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto w-48 lg:w-64">
        <Image src="/illustrations/kani/kani-cheer.svg" alt="" width={384} height={512} aria-hidden />
      </Reveal>
    </Section>
  );
}
