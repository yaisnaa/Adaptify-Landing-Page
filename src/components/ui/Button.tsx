"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { ArrowRight } from "@phosphor-icons/react";
import type { AnalyticsEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Variant = "primary" | "play" | "secondary" | "secondary-inverse" | "tertiary";

/**
 * Tombol berbentuk link, gaya "ledge" dari design system (sisi bawah tegas, turun saat ditekan).
 * Aturan: satu tombol terisi (primary/play) per section.
 */
const VARIANTS: Record<Variant, string> = {
  primary: "bg-grape-600 text-white shadow-ledge-grape hover:bg-grape-500 active:shadow-none",
  play: "bg-mango-500 text-ink-900 shadow-ledge-mango hover:bg-mango-300 active:shadow-none",
  secondary: "border-2 border-ink-200 bg-white text-grape-700 shadow-ledge-ink hover:border-grape-300 active:shadow-none",
  "secondary-inverse": "border-2 border-night-100/40 text-white hover:border-white hover:bg-white/10",
  tertiary: "text-grape-700 underline-offset-4 hover:underline",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  event,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  withArrow?: boolean;
  event?: AnalyticsEvent;
  className?: string;
}) {
  const filled = variant !== "tertiary";
  return (
    <Link
      href={href}
      onClick={event ? () => track(event) : undefined}
      className={cn(
        "group inline-flex items-center justify-center gap-2 font-display font-bold",
        "transition-[transform,background-color,border-color,box-shadow] duration-200 ease-standard",
        filled && "rounded-control px-6 hover:-translate-y-0.5 active:translate-y-[3px]",
        filled && (size === "lg" ? "min-h-14 text-lg" : "min-h-12 text-base"),
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      {withArrow && (
        <ArrowRight
          size={18}
          weight="bold"
          aria-hidden
          className="transition-transform duration-200 ease-standard group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
