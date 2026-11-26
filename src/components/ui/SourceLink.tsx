import { ArrowSquareOut } from "@phosphor-icons/react/ssr";
import type { EvidenceSource } from "@/content/types";

/** Link ke sumber eksternal. Selalu buka tab baru dan beri tahu pembaca screen reader. */
export function SourceLink({ source }: { source: EvidenceSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-body-small font-bold text-grape-700 underline-offset-4 hover:underline"
    >
      Sumber: {source.label}
      <ArrowSquareOut size={14} weight="bold" aria-hidden />
      <span className="sr-only">(membuka tab baru)</span>
    </a>
  );
}
