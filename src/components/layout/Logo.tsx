import Link from "next/link";
import { anchor, ANCHORS } from "@/lib/anchors";
import { cn } from "@/lib/utils";

/**
 * Logo Adaptify. Logo final belum ada (adaptify-design-system/assets/logo/README.md),
 * jadi sementara memakai wordmark teks Baloo 2 ExtraBold grape 600.
 * Setelah file logo tersedia di public/brand/, ganti isi komponen ini dengan <Image>.
 */
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <Link
      href={anchor(ANCHORS.top)}
      aria-label="Adaptify, kembali ke atas"
      className={cn("font-display text-2xl font-extrabold", inverse ? "text-white" : "text-grape-600", className)}
    >
      Adaptify
    </Link>
  );
}
