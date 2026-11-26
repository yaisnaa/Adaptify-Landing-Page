import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { MobileNavigation } from "./MobileNavigation";

/** Navbar sticky, pendek (64px) supaya tidak memakan layar mobile (Handoff §31). */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/95 backdrop-blur-sm">
      <Container className="relative flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-bold text-ink-700 transition-colors duration-200 hover:text-grape-700">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href={site.primaryCta.href} event="nav_cta_click">
            {site.primaryCta.label}
          </Button>
        </div>

        <MobileNavigation links={site.nav} cta={site.primaryCta} />
      </Container>
    </header>
  );
}
