"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import type { AnalyticsEvent } from "@/lib/analytics";

/** Kirim event analytics sekali saat elemen terlihat ≥ 50%. Tidak merender apa pun selain pembungkus. */
export function TrackView({
  event,
  className,
  children,
}: {
  event: AnalyticsEvent;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          track(event);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [event]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
