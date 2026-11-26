import Image from "next/image";
import { problem } from "@/content/problem";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ANCHORS } from "@/lib/anchors";

/** Section 02 — Problem. Tenang, banyak ruang kosong, satu ilustrasi Kani. */
export function Problem() {
  return (
    <Section id={ANCHORS.problem} labelledBy="problem-title" containerClassName="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
      <Reveal>
        <h2 id="problem-title" className="font-display text-h2 text-balance text-ink-900">
          {problem.title}
        </h2>
        <p className="mt-6 max-w-2xl text-lead text-pretty text-ink-700">{problem.description}</p>
        <p className="mt-8 max-w-2xl border-l-4 border-mango-500 pl-5 font-display text-item-title text-ink-900">
          {problem.transitionLine}
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mx-auto w-48 lg:w-64">
        <Image src="/illustrations/kani/kani-think.svg" alt="" width={384} height={512} aria-hidden />
      </Reveal>
    </Section>
  );
}
