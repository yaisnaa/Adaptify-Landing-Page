import { CaretRight } from "@phosphor-icons/react/ssr";
import { intro } from "@/content/intro";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

/** Section 03 — Kenalkan Adaptify + mini principle 3 langkah. */
export function Intro() {
  return (
    <Section id={ANCHORS.intro} tone="canvas" labelledBy="intro-title">
      <Reveal>
        <SectionHeading id="intro-title" title={intro.title} description={intro.subtitle} align="center" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-body text-ink-700">{intro.description}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <ol className="mx-auto mt-14 flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row">
          {intro.principles.map((p, i) => (
            <li key={i} className="flex items-center gap-4">
              <span className="inline-flex items-center gap-3 rounded-pill border border-ink-200 bg-white px-5 py-3 font-display text-item-title text-ink-900 shadow-soft">
                <Icon name={p.icon} className="text-grape-600" />
                {p.label}
              </span>
              {i < intro.principles.length - 1 && (
                <CaretRight size={20} weight="bold" aria-hidden className="hidden text-ink-300 sm:block" />
              )}
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
