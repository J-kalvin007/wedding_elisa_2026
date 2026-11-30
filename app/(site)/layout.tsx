import type { ReactNode } from "react";
import { BrandDefs } from "@/components/brand/brand-defs";
import { Logo } from "@/components/brand/logo";
import { SiteHeader } from "@/components/site/header";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/invitation", label: "Invitation" },
  { href: "/presence", label: "Présence" },
  { href: "/programme", label: "Programme" },
  { href: "/lieu", label: "Lieu" },
  { href: "/plan-de-table", label: "Plan de table" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
] as const;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BrandDefs />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-ligne bg-nuit text-ivoire on-dark">
        <div className="page-shell section flex flex-col items-center gap-6 text-center">
          <Logo
            names="Élisabeth & Habib"
            date="19 · 12 · 2026"
            orientation="vertical"
            className="text-[0.65rem] text-ivoire"
            accent="#D4BC8E"
          />
          <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.78rem] text-ivoire/70">
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="transition-colors hover:text-ivoire">
                {label}
              </Link>
            ))}
            <Link href="/confidentialite" className="transition-colors hover:text-ivoire">
              Confidentialité
            </Link>
          </nav>
          <div className="flex flex-col items-center gap-1 text-[0.72rem] text-ivoire/50">
            <p>© 2026 · Mariage d'Élisabeth Takoudjou & Habib Koko</p>
            <p>Lomé, Togo · Fait avec amour et dévouement</p>
          </div>
        </div>
      </footer>
    </>
  );
}
