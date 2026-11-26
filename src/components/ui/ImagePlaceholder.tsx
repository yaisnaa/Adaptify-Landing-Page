import { ImageSquare } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/utils";

/**
 * Kotak pengganti gambar yang belum tersedia (`src: null` di konten).
 * Sengaja mencolok supaya tidak lolos ke produksi tanpa disadari.
 */
export function ImagePlaceholder({
  label,
  width,
  height,
  className,
}: {
  label: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-grape-300 bg-grape-50 p-4 text-center text-grape-700",
        className,
      )}
    >
      <ImageSquare size={32} weight="bold" aria-hidden />
      <span className="text-body-small font-bold">{label}</span>
      <span className="text-body-small text-ink-600">
        {width} × {height}
      </span>
    </div>
  );
}
