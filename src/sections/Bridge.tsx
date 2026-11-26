import { ArrowRight } from "@phosphor-icons/react/ssr";
import { bridge } from "@/content/bridge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";
import { cn } from "@/lib/utils";

function Flow({ label, steps, highlight }: { label: string; steps: string[]; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card p-6 sm:p-8",
        highlight ? "bg-grape-600 text-white shadow-ledge-grape" : "border border-ink-200 bg-white text-ink-700",
      )}
    >
      <p className={cn("text-label uppercase", highlight ? "text-grape-50" : "text-ink-600")}>{label}</p>
      <ol className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex items-center gap-3">
            <span
              className={cn(
                "rounded-pill px-4 py-2 font-display font-bold",
                highlight ? "bg-white text-grape-700" : "bg-ink-100 text-ink-700",
              )}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight size={16} weight="bold" aria-hidden className={highlight ? "text-grape-100" : "text-ink-300"} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Section 04 — Bridge (anchor "Cara Kerja"). Kandidat Level 3 motion (path animasi antar-langkah)
 * kalau waktu memungkinkan; versi dasar ini statis + reveal.
 */
export function Bridge() {
  return (
    <Section id={ANCHORS.howItWorks} labelledBy="bridge-title">
      <Reveal>
        <SectionHeading id="bridge-title" title={bridge.title} align="center" />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-4xl gap-6">
        <Reveal>
          <Flow label={bridge.without.label} steps={bridge.without.steps} />
        </Reveal>
        <Reveal delay={0.1}>
          <Flow label={bridge.with.label} steps={bridge.with.steps} highlight />
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <p className="mx-auto mt-14 max-w-2xl text-center font-display text-section-title text-ink-900">
          {bridge.transitionLine}
        </p>
      </Reveal>
    </Section>
  );
}
