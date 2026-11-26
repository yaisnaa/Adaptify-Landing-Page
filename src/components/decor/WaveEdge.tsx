import { cn } from "@/lib/utils";

/**
 * Tepi bergelombang di atas/bawah section (bentuk sama dengan tepi bawah hero).
 * Warna isi = warna section TETANGGA (default putih), jadi gelombang "menggigit" section ini.
 * Section induk harus `relative`.
 */
export function WaveEdge({ position, className }: { position: "top" | "bottom"; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-8 w-full text-white sm:h-12 lg:h-16",
        // Tepi atas: dibalik vertikal & horizontal supaya puncak gelombang tidak sejajar dengan tepi bawah.
        position === "top" ? "-top-px -scale-100" : "-bottom-px",
        className,
      )}
    >
      <path d="M0 22C80 0 160 0 240 14s120 18 160 6V40H0z" fill="currentColor" />
    </svg>
  );
}
