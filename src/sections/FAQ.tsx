import { CaretDown } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";
import { ANCHORS } from "@/lib/anchors";

export function FAQ() {
  return (
    <Section id={ANCHORS.faq} labelledBy="faq-title">
      <Reveal>
        <SectionHeading id="faq-title" title={faq.title} align="center" />
      </Reveal>
      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {faq.items.map(({ question, answer }) => (
          <details key={question} className="group rounded-card border border-ink-200 bg-white shadow-soft">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-6 py-5 font-display text-item-title text-ink-900 transition-colors hover:text-grape-700 [&::-webkit-details-marker]:hidden">
              {question}
              <CaretDown size={20} weight="bold" aria-hidden className="shrink-0 text-grape-700 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-6 text-body text-ink-700">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
