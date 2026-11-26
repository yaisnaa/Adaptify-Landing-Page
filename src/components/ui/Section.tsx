import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "surface" | "canvas" | "child" | "night";

const TONES: Record<Tone, string> = {
  surface: "bg-white text-ink-900",
  canvas: "bg-ink-50 text-ink-900",
  child: "bg-ocean-50 text-ink-900",
  night: "bg-night-900 text-white",
};

/** Pembungkus section: semantic <section>, anchor id, tone latar, dan padding vertikal yang konsisten. */
export function Section({
  id,
  tone = "surface",
  labelledBy,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-section", TONES[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
