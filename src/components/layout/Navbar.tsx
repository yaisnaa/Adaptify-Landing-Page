import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { MobileNavigation } from "./MobileNavigation";

/**
 * Navbar sticky, menyatu dengan latar hero (tanpa garis bawah).
 * Struktur: logo kiri · link di kanan · tombol outline + tombol utama paling kanan.
 */
export function Navbar() {
  const secondary = site.navSecondaryCta;

  return (
    <header className="sticky top-0 z-50 bg-ink-50/95 backdrop-blur-sm">
      <Container className="relative flex h-16 items-center gap-6 lg:h-18">
        <Logo />

        <nav aria-label="Navigasi utama" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-bold text-ink-700 transition-colors duration-200 hover:text-grape-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-8 hidden items-center gap-3 lg:flex">
          {secondary && (
            <Button href={secondary.href} variant="secondary" event={secondary.event}>
              {secondary.label}
            </Button>
          )}
          <Button href={site.primaryCta.href} event="nav_cta_click">
            {site.primaryCta.label}
          </Button>
        </div>

        <div className="ml-auto lg:hidden">
          <MobileNavigation links={site.nav} cta={site.primaryCta} secondaryCta={secondary} />
        </div>
      </Container>
    </header>
  );
}
