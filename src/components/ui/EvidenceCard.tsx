import type { EvidenceItem } from "@/content/types";
import { SourceLink } from "./SourceLink";

export function EvidenceCard({ item }: { item: EvidenceItem }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-ink-200 bg-white p-6 shadow-soft">
      <p className="font-display text-stat text-grape-600">{item.value}</p>
      <p className="mt-3 flex-1 text-body text-ink-700">{item.description}</p>
      <div className="mt-6 border-t border-ink-100 pt-4">
        <SourceLink source={item.source} />
      </div>
    </article>
  );
}
