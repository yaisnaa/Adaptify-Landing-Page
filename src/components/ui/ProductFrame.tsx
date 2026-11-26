import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "./ImagePlaceholder";

/**
 * Bingkai screenshot produk (Technical Stack §15). Dibangun dengan CSS, bukan PNG mockup,
 * jadi screenshot bisa diganti hanya dengan mengubah konten.
 * Layer: frame → screen → (highlight/annotation ditambahkan lewat children).
 */
export function ProductFrame({
  image,
  priority = false,
  sizes = "(max-width: 768px) 80vw, 360px",
  className,
  children,
}: {
  image: ImageAsset;
  priority?: boolean;
  sizes?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[360px] rounded-[44px] border-[10px] border-ink-900 bg-ink-900 shadow-lift",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[34px] bg-white">
        {image.src ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        ) : (
          <ImagePlaceholder label={image.alt} width={image.width} height={image.height} className="rounded-[34px]" />
        )}
      </div>
      {children}
    </div>
  );
}
