"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/logo";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/invitation", label: "Invitation" },
  { href: "/presence", label: "Présence" },
  { href: "/programme", label: "Programme" },
  { href: "/lieu", label: "Lieu" },
  { href: "/plan-de-table", label: "Plan de table" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-ligne bg-ivoire/95 backdrop-blur-sm">
      <div className="page-shell flex items-center justify-between py-3">
        <Link href="/" aria-label="Accueil" onClick={() => setOpen(false)}>
          <Logo names="Élisabeth & Habib" date="19 · 12 · 2026" className="text-[0.7rem] text-nuit" />
        </Link>

        {/* Navigation Desktop */}
        <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`text-[0.78rem] font-medium tracking-wide transition-colors ${
                  active ? "text-ceremonie font-semibold underline underline-offset-4" : "text-nuit/80 hover:text-nuit"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bouton Mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-nuit focus:outline-none"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu Déroulant Mobile */}
      {open && (
        <div className="lg:hidden border-b border-ligne bg-porcelaine px-6 py-5 shadow-lg">
          <nav aria-label="Menu mobile" className="flex flex-col gap-4">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`text-[0.95rem] font-medium transition-colors ${
                    active ? "text-ceremonie font-semibold" : "text-nuit/80 hover:text-nuit"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
