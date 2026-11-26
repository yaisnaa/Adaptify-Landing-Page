import { featuresSection } from "@/content/features";
import { featuresWithScreens } from "@/content/features-screens";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureStory } from "@/components/motion/FeatureStory";
import { Reveal } from "@/components/motion/Reveal";
import { WaveEdge } from "@/components/decor/WaveEdge";
import { ANCHORS } from "@/lib/anchors";

/** Tujuh langkah (anchor "Cara kerja") — DESAIN 1: satu langkah per layar (pin + snap di desktop). */
export function Features() {
  return (
    // Wadah lebih lebar (1400px) dari halaman lain supaya kolom teks langkah tidak sempit di samping daftar & HP.
    <Section
      id={ANCHORS.howItWorks}
      tone="canvas"
      labelledBy={ANCHORS.features}
      className="relative"
      containerClassName="max-w-[1400px]!"
    >
      {/* Tepi atas & bawah bergelombang seperti hero (section tetangga: Highlights & WhyAdaptify, putih). */}
      <WaveEdge position="top" />
      {/* Judul tetap sejajar dengan konten halaman lain (lebar isi 1104px = 1200px − padding). */}
      <Reveal className="mx-auto w-full max-w-[1104px] pt-6 lg:pt-10">
        <SectionHeading
          id={ANCHORS.features}
          title={featuresSection.title}
          description={featuresSection.description}
        />
      </Reveal>
      <div className="mt-16 pb-6 lg:mt-0 lg:pb-10">
        <FeatureStory features={featuresWithScreens} />
      </div>
      <WaveEdge position="bottom" />
    </Section>
  );
}
