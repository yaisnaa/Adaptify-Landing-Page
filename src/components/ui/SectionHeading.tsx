import { cn } from "@/lib/utils";

/** Heading section (h2) + eyebrow dan deskripsi opsional. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "start",
  inverse = false,
  className,
}: {
  id: string;
  eyebrow?: string;
  /** Teks, atau node bila sebagian judul perlu di-highlight. */
  title: React.ReactNode;
  description?: string;
  align?: "start" | "center";
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-3 text-label uppercase tracking-wide", inverse ? "text-night-100" : "text-grape-700")}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn("font-display text-h2 text-balance", inverse ? "text-white" : "text-ink-900")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-lead text-pretty", inverse ? "text-night-100" : "text-ink-700")}>{description}</p>
      )}
    </div>
  );
}
