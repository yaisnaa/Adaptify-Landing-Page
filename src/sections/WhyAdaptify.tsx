import Image from "next/image";
import { whyAdaptify } from "@/content/why-adaptify";
import type { ImageAsset, ValueItem } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Reveal } from "@/components/motion/Reveal";
import { TrackView } from "@/components/motion/TrackView";
import { ANCHORS } from "@/lib/anchors";
import { STAGGER } from "@/lib/animation";
import { cn } from "@/lib/utils";

/**
 * Visual per kartu, urut sama dengan `whyAdaptify.values` (0 = anak, 1 = orang tua).
 * Screenshot: screen catalog aplikasi (data uji sintetis), 390×844.
 * Ilustrasi orang: scripts/illustrations/build-people.mjs.
 */
const MODE_VISUALS: { screen: ImageAsset; person: ImageAsset; tint: string }[] = [
  {
    screen: {
      src: "/images/modes/child-home.webp", // CHOME-1
      alt: "Beranda Mode Anak: latihan singkat hari ini dan perjalanan 14 hari bersama Kani",
      width: 390,
      height: 844,
    },
    person: { src: "/illustrations/people/child.svg", alt: "", width: 186, height: 278 },
    tint: "bg-mango-50",
  },
  {
    screen: {
      src: "/images/modes/parent-home.webp", // HOME-2
      alt: "Beranda Mode Orang Tua: latihan hari ini, tombol serahkan HP ke anak, dan rencana belajar",
      width: 390,
      height: 844,
    },
    person: { src: "/illustrations/people/parent.svg", alt: "", width: 176, height: 340 },
    tint: "bg-grape-50",
  },
];

/**
 * Kartu mode: judul + deskripsi di atas, HP di dalam kartu diturunkan 10% (bagian bawahnya terpotong
 * tepi kartu), orang (anak / orang tua) berdiri di depan sisi kanan bawah HP.
 */
function ModeCard({ item, visual }: { item: ValueItem; visual: (typeof MODE_VISUALS)[number] }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-card border border-ink-200 px-6 pt-8 text-center shadow-soft sm:px-8 sm:pt-10",
        visual.tint,
      )}
    >
      <h3 className="font-display text-h3 text-ink-900">{item.title}</h3>
      <p className="mx-auto mt-3 max-w-[30rem] text-body text-ink-700">{item.description}</p>

      {/*
        HP turun 10%: margin bawah negatif = 10% tinggi HP (HP 390×844 + bingkai 20px →
        tinggi ≈ 2,16 × lebar + 20: 200px → ±452px, 240px → ±540px), lalu terpotong tepi kartu (overflow-hidden).
      */}
      <div className="relative mx-auto mt-8 -mb-[45px] w-[200px] sm:-mb-[54px] sm:w-[240px]">
        <ProductFrame image={visual.screen} sizes="240px" className="max-w-none" />
        {/* Kaki orang tepat di atas garis potong kartu (garis potong = 90% tinggi HP). */}
        <Image
          src={visual.person.src!}
          alt={visual.person.alt}
          width={visual.person.width}
          height={visual.person.height}
          className="absolute -right-[26%] bottom-[calc(10%+10px)] h-auto w-[46%] drop-shadow-[0_6px_10px_rgba(29,24,66,0.15)] sm:-right-[38%] sm:w-[52%]"
        />
      </div>
    </article>
  );
}

/** Bungkus kata-kata `words` di dalam `text` dengan span berwarna oranye (Kani). Kata yang tidak ada diabaikan. */
function highlight(text: string, words: string[]) {
  if (!words.length) return text;
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`, "g")).map((part, i) =>
    words.includes(part) ? (
      <span key={i} className="text-(--ad-fox-fur)">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Section 06 — Satu Perangkat untuk Anak dan Orang Tua: dua kartu mode. */
export function WhyAdaptify() {
  return (
    <Section id={ANCHORS.whyAdaptify} labelledBy="why-title">
      <TrackView event="why_adaptify_view">
        <Reveal>
          <SectionHeading id="why-title" title={highlight(whyAdaptify.title, whyAdaptify.titleHighlights)} align="center" />
        </Reveal>
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {whyAdaptify.values.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * STAGGER} className="h-full">
                <ModeCard item={item} visual={MODE_VISUALS[i % MODE_VISUALS.length]} />
              </Reveal>
            </li>
          ))}
        </ul>
      </TrackView>
    </Section>
  );
}
