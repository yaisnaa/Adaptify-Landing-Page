import { site } from "@/content/site";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Bridge } from "@/sections/Bridge";
import { ClosingCTA } from "@/sections/ClosingCTA";
import { Evidence } from "@/sections/Evidence";
import { Features } from "@/sections/Features";
import { Hero } from "@/sections/Hero";
import { Intro } from "@/sections/Intro";
import { Problem } from "@/sections/Problem";
import { WhyAdaptify } from "@/sections/WhyAdaptify";

/** Urutan section mengikuti Information Architecture final (Handoff §7). */
export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    ...(site.organization.legalName && { legalName: site.organization.legalName }),
    ...(site.organization.sameAs.length > 0 && { sameAs: site.organization.sameAs }),
  };

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-control focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
      >
        Langsung ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Hero />
        <Problem />
        <Intro />
        <Bridge />
        <Features />
        <WhyAdaptify />
        <Evidence />
        <ClosingCTA />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
