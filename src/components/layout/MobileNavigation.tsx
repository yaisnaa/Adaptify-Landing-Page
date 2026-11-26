"use client";

import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import type { Cta, NavLink } from "@/content/types";
import { Button } from "@/components/ui/Button";

/** Menu navigasi untuk layar < 1024px. Tutup dengan Escape atau saat link dipilih. */
export function MobileNavigation({
  links,
  cta,
  secondaryCta,
}: {
  links: NavLink[];
  cta: Cta;
  secondaryCta: Cta | null;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-12 items-center justify-center rounded-control text-ink-900 hover:bg-ink-100"
      >
        {open ? <X size={24} weight="bold" aria-hidden /> : <List size={24} weight="bold" aria-hidden />}
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi utama"
          className="absolute inset-x-0 top-full border-b border-ink-200 bg-white px-5 pb-6 shadow-soft"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-ink-100 font-display text-lg font-bold text-ink-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="secondary" event={secondaryCta.event} className="w-full">
                {secondaryCta.label}
              </Button>
            )}
            <Button href={cta.href} event="nav_cta_click" className="w-full">
              {cta.label}
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
