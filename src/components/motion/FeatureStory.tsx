"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Feature, FeatureTheme } from "@/content/types";
import { MEDIA } from "@/lib/animation";
import { cn } from "@/lib/utils";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { TrackView } from "./TrackView";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Nuansa per fase cerita (Technical Stack §14). */
const THEME_ACCENT: Record<FeatureTheme, string> = {
  understand: "text-grape-700 bg-grape-50",
  child: "text-mango-700 bg-mango-50",
  parent: "text-indigo-600 bg-indigo-50",
};

/**
 * Sticky product story (Technical Stack §13 Option B).
 * - Desktop (≥1024px): copy di kiri bergulir, screenshot di kanan sticky dan berganti (crossfade).
 *   GSAP ScrollTrigger hanya dipakai untuk menentukan langkah aktif.
 * - Tablet/mobile: tumpukan biasa, urutan copy → visual (Dev Checklist), tanpa pinning.
 */
export function FeatureStory({ features }: { features: Feature[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktop, () => {
        gsap.utils.toArray<HTMLElement>("[data-feature-step]").forEach((step, i) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="lg:grid lg:grid-cols-2 lg:gap-16">
      <ol role="list" className="space-y-20 lg:space-y-0">
        {features.map((feature) => (
          <li key={feature.id} data-feature-step className="lg:flex lg:min-h-[85vh] lg:items-center">
            <TrackView event={feature.viewEvent} className="w-full">
              <div id={feature.legacyAnchor} className="max-w-xl">
                <p
                  className={cn(
                    "inline-flex items-center gap-2 rounded-pill px-3 py-1 text-label uppercase",
                    THEME_ACCENT[feature.theme],
                  )}
                >
                  <span aria-hidden>{feature.number}</span>
                  {feature.label}
                </p>
                <h3 id={feature.id} tabIndex={-1} className="mt-4 scroll-mt-14 font-display text-h3 text-balance text-ink-900">
                  {feature.title}
                </h3>
                <p className="mt-4 text-lead text-pretty text-ink-700">{feature.description}</p>
                <p className="mt-5 max-w-prose rounded-control bg-white px-5 py-4 text-body text-ink-700">
                  <strong className="text-grape-700">Manfaatnya.</strong>{" "}{feature.benefit}
                </p>
              </div>
              <div className="mt-10 lg:sr-only">
                <ProductFrame preview={feature.preview} />
              </div>
            </TrackView>
          </li>
        ))}
      </ol>

      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-24 flex h-[calc(100vh-8rem)] items-center justify-center">
          <div className="relative w-full max-w-[360px]">
            {features.map((feature, i) => (
              <div
                key={feature.id}
                className={cn(
                  "transition-[opacity,transform] duration-500 ease-standard",
                  i === 0 ? "relative" : "absolute inset-0",
                  i === active ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0",
                )}
              >
                <ProductFrame preview={feature.preview} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
