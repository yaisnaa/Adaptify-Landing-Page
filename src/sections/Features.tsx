import { features, featuresSection } from "@/content/features";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureStory } from "@/components/motion/FeatureStory";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

/** Alur belajar dengan ilustrasi produk yang berganti saat desktop digulir. */
export function Features() {
  return (
    <Section id={ANCHORS.howItWorks} tone="canvas" labelledBy={ANCHORS.features}>
      <Reveal>
        <SectionHeading id={ANCHORS.features} title={featuresSection.title} description={featuresSection.description} />
      </Reveal>
      <nav aria-label="Langkah cara kerja" className="mt-8">
        <ol role="list" className="flex flex-wrap gap-2">
          {features.map((feature) => (
            <li key={feature.id}>
              <a
                href={`#${feature.id}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-ink-200 bg-white px-4 py-2 text-body-small font-bold text-grape-700 hover:border-grape-300 hover:bg-grape-50"
              >
                <span aria-hidden className="tabular-nums">{feature.number}</span>
                {feature.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-16 lg:mt-0">
        <FeatureStory features={features} />
      </div>
    </Section>
  );
}
