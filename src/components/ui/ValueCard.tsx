import type { ValueItem } from "@/content/types";
import { Icon } from "./Icon";

export function ValueCard({ item }: { item: ValueItem }) {
  return (
    <article className="h-full rounded-card border border-ink-200 bg-white p-6 shadow-soft">
      <span className="mb-5 inline-flex size-12 items-center justify-center rounded-control bg-grape-50 text-grape-600">
        <Icon name={item.icon} />
      </span>
      <h3 className="font-display text-item-title text-ink-900">{item.title}</h3>
      <p className="mt-2 text-body text-ink-700">{item.description}</p>
    </article>
  );
}
