import { whyAdaptify } from "@/content/why-adaptify";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ValueCard } from "@/components/ui/ValueCard";
import { Reveal } from "@/components/motion/Reveal";
import { TrackView } from "@/components/motion/TrackView";
import { ANCHORS } from "@/lib/anchors";
import { STAGGER } from "@/lib/animation";

/** Section 06 — Why Adaptify, empat value card. */
export function WhyAdaptify() {
  return (
    <Section id={ANCHORS.whyAdaptify} labelledBy="why-title">
      <TrackView event="why_adaptify_view">
        <Reveal>
          <SectionHeading id="why-title" title={whyAdaptify.title} />
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyAdaptify.values.map((item, i) => (
            <li key={i}>
              <Reveal delay={i * STAGGER} className="h-full">
                <ValueCard item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </TrackView>
    </Section>
  );
}
