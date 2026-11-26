import type { ProductPreview } from "@/content/types";

export function ProductFrame({ preview }: { preview: ProductPreview }) {
  return (
    <figure className="mx-auto w-full max-w-[360px]">
      <div className="overflow-hidden rounded-[44px] border-[10px] border-ink-900 bg-white shadow-lift">
        <div className="bg-grape-600 px-6 py-4 font-display text-item-title text-white sm:px-8">
          {preview.title}
        </div>
        <div className="space-y-5 px-6 py-6 text-body text-ink-700 sm:px-8">
          <dl className="space-y-4">
            {preview.details.map(({ label, text }) => (
              <div key={label}>
                <dt className="font-bold text-ink-900">{label}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </dl>
          {preview.note && <p className="rounded-control bg-grape-50 p-4 text-grape-700">{preview.note}</p>}
          {preview.items && (
            <ul className="space-y-2">
              {preview.items.map((item) => (
                <li key={item} className="rounded-control bg-grape-50 px-4 py-3 text-grape-700">
                  {item}
                </li>
              ))}
            </ul>
          )}
          {preview.fractions && (
            <div aria-hidden className="space-y-3">
              {preview.fractions.map(({ numerator, denominator }) => (
                <div key={denominator} className="flex items-center gap-3">
                  <span className="w-7 font-bold tabular-nums">{numerator}/{denominator}</span>
                  <div className="flex h-8 flex-1 divide-x divide-white overflow-hidden rounded-control">
                    {Array.from({ length: denominator }, (_, i) => (
                      <span key={i} className={i < numerator ? "flex-1 bg-grape-600" : "flex-1 bg-grape-100"} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-4 text-center text-body-small text-ink-700">{preview.caption}</figcaption>
    </figure>
  );
}
