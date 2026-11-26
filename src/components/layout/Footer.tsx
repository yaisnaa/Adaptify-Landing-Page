import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

/** Footer. Link dengan `href: null` tidak dirender, kolom tanpa link juga disembunyikan. */
export function Footer() {
  const columns = site.footer.columns
    .map((col) => ({ ...col, links: col.links.filter((l): l is { label: string; href: string } => !!l.href) }))
    .filter((col) => col.links.length > 0);

  return (
    <footer className="bg-night-950 py-16 text-night-100">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo inverse />
            <p className="mt-4 text-body">{site.footer.description}</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-display text-item-title text-white">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-white hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-night-700 pt-6 text-body-small">
          <p>{site.footer.copyright}</p>
          <a href={site.footer.backToTop.href} className="font-bold hover:text-white hover:underline">
            {site.footer.backToTop.label}
          </a>
        </div>
      </Container>
    </footer>
  );
}
