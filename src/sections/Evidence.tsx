import { evidenceSection } from "@/content/evidence";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SourceLink } from "@/components/ui/SourceLink";
import { Reveal } from "@/components/motion/Reveal";
import { TrackView } from "@/components/motion/TrackView";
import { ANCHORS } from "@/lib/anchors";

const LEVEL_COLORS = ["bg-grape-100", "bg-grape-300", "bg-grape-500", "bg-grape-700"];

export function Evidence() {
  const { title, description, distribution, examples, followUp } = evidenceSection;

  return (
    <Section id={ANCHORS.evidence} tone="canvas" labelledBy="evidence-title">
      <TrackView event="evidence_section_view">
        <Reveal>
          <SectionHeading id="evidence-title" title={title} description={description} />
        </Reveal>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <figure className="rounded-card border border-ink-200 bg-white p-6 shadow-soft sm:p-8">
              <figcaption className="font-display text-item-title text-ink-900">{distribution.title}</figcaption>
              <div aria-hidden className="mt-6 flex h-6 overflow-hidden rounded-pill">
                {distribution.levels.map(({ label, share }, i) => (
                  <span key={label} className={LEVEL_COLORS[i]} style={{ width: `${share}%` }} />
                ))}
              </div>
              <ul role="list" className="mt-5 grid grid-cols-2 gap-3">
                {distribution.levels.map(({ label, share }, i) => (
                  <li key={label} className="flex flex-wrap items-baseline gap-x-2 text-body-small text-ink-700">
                    <span aria-hidden className={`size-3 shrink-0 self-center rounded-full ${LEVEL_COLORS[i]}`} />
                    {label}
                    <strong className="text-ink-900 tabular-nums">{share}%</strong>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-body-small text-ink-700">{distribution.note}</p>
              <div className="mt-6 border-t border-ink-100 pt-4">
                <SourceLink source={distribution.source} />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-h3 text-balance text-ink-900">{examples.title}</h3>
            <p className="mt-3 text-body text-ink-700">{examples.description}</p>
            <dl className="mt-5 divide-y divide-ink-200">
              {examples.items.map((item) => (
                <div key={item.title} className="py-4">
                  <dt className="font-display text-item-title text-ink-900">{item.title}</dt>
                  <dd className="mt-1 text-body text-ink-700">{item.description}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal>
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <h3 className="font-display text-h3 text-balance text-ink-900">{followUp.title}</h3>
            <p className="mt-4 text-lead text-ink-700">{followUp.description}</p>
            <div className="mt-4">
              <SourceLink source={followUp.source} />
            </div>
          </div>
        </Reveal>
      </TrackView>
    </Section>
  );
}
