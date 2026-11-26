import { features, featuresSection } from "@/content/features";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureStory } from "@/components/motion/FeatureStory";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

/** Section 05 — Tujuh fitur (sticky product story di desktop). */
export function Features() {
  return (
    <Section id={ANCHORS.features} tone="canvas" labelledBy="features-title">
      <Reveal>
        <SectionHeading id="features-title" title={featuresSection.title} />
      </Reveal>
      <div className="mt-16 lg:mt-0">
        <FeatureStory features={features} />
      </div>
      <Reveal>
        <p className="mx-auto mt-20 max-w-3xl text-center font-display text-h3 text-balance text-ink-900">
          {featuresSection.closingLine}
        </p>
      </Reveal>
    </Section>
  );
}
