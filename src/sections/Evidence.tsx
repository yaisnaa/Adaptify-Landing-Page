import { evidence, evidenceSection } from "@/content/evidence";
import { EvidenceCard } from "@/components/ui/EvidenceCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TrackView } from "@/components/motion/TrackView";
import { ANCHORS } from "@/lib/anchors";
import { STAGGER } from "@/lib/animation";

/** Section 07 — Mengapa Ini Penting (external evidence, bukan social proof). */
export function Evidence() {
  return (
    <Section id={ANCHORS.evidence} tone="canvas" labelledBy="evidence-title">
      <TrackView event="evidence_section_view">
        <Reveal>
          <SectionHeading id="evidence-title" title={evidenceSection.title} />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {evidence.map((item, i) => (
            <li key={item.id}>
              <Reveal delay={i * STAGGER} className="h-full">
                <EvidenceCard item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <p className="font-display text-h3 text-balance text-ink-900">{evidenceSection.closingStatement}</p>
            <p className="mt-4 text-lead text-ink-700">{evidenceSection.followUp}</p>
          </div>
        </Reveal>
      </TrackView>
    </Section>
  );
}
