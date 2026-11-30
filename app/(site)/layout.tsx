import type { ReactNode } from "react";
import { BrandDefs } from "@/components/brand/brand-defs";
import { LogoSymbol } from "@/components/brand/logo";
import { SiteHeader } from "@/components/site/header";
import Link from "next/link";

const FOOTER_GROUPS = [
  {
    title: "Célébrations",
    links: [
      { href: "/", label: "Accueil" },
      { href: "/programme", label: "Programme officiel" },
      { href: "/lieu", label: "Lieu & Itinéraire GPS" },
      { href: "/galerie", label: "Galerie des mariés" },
    ],
  },
  {
    title: "Espace Invités",
    links: [
      { href: "/invitation", label: "Affiche & PDF officiel" },
      { href: "/presence", label: "Confirmer ma présence (RSVP)" },
      { href: "/plan-de-table", label: "Plan de table" },
      { href: "/couleurs", label: "Palette & Dress code" },
    ],
  },
  {
    title: "Informations",
    links: [
      { href: "/contact", label: "Contact & Dédicace" },
      { href: "/confidentialite", label: "Confidentialité & Données" },
      { href: "/admin/login", label: "Administration" },
    ],
  },
] as const;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BrandDefs />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      
      {/* Footer Haute Joaillerie — Élisabeth & Habib */}
      <footer className="border-t border-[#D4BC8E]/30 bg-[#0E1528] text-ivoire">
        {/* Lueur supérieure dorée */}
        <div className="pointer-events-none h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4BC8E]/40 to-transparent" />

        <div className="page-shell py-16 sm:py-20">
          {/* En-tête du Footer avec Monogramme et Noms */}
          <div className="flex flex-col items-center text-center pb-12 border-b border-[#D4BC8E]/15">
            <div className="flex items-center justify-center w-14 h-14 rounded-full border border-[#D4BC8E]/50 bg-[#121B33] shadow-lg mb-4">
              <LogoSymbol className="w-8 h-8 text-[#D4BC8E]" />
            </div>

            <p className="text-[0.72rem] font-medium tracking-[0.35em] uppercase text-[#D4BC8E]">
              Mariage Religieux
            </p>
            <h2 className="text-2xl sm:text-3xl font-light tracking-[0.1em] text-white mt-1">
              Élisabeth &amp; Habib
            </h2>

            <div className="flex items-center gap-3 my-4">
              <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#D4BC8E]" />
              <span className="text-[0.68rem] tracking-[0.25em] text-[#D4BC8E]">19 · 12 · 2026</span>
              <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#D4BC8E]" />
            </div>

            <p className="text-xs font-light italic text-[#E6DDCB]/80 max-w-md">
              « Ce que Dieu a uni, que l&apos;homme ne le sépare pas. »
            </p>
          </div>

          {/* Grille des liens de navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 py-12 max-w-3xl mx-auto">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col">
                <h3 className="text-[0.72rem] font-semibold tracking-[0.22em] uppercase text-[#D4BC8E] mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-[0.82rem] font-light text-ivoire/75 hover:text-white transition-colors duration-200"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Barre de crédits et signature John Terry Moise */}
          <div className="pt-8 border-t border-[#D4BC8E]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="text-[0.74rem] text-ivoire/50">
              <p>© 2026 · Mariage d&apos;Élisabeth Takoudjou &amp; Habib Koko · Lomé, Togo</p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 text-[0.78rem] text-ivoire/70">
              <div>
                <span>Conception &amp; Réalisation par </span>
                <a
                  href="https://kalvin.dealandconsinting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#D4BC8E] hover:text-white underline underline-offset-4 decoration-[#D4BC8E]/60 transition-colors"
                >
                  John Terry Moise
                </a>
              </div>

              <Link
                href="/admin/login"
                title="Accès Administrateur"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4BC8E]/30 bg-[#121B33] px-3 py-1 text-[0.68rem] font-medium text-[#D4BC8E] hover:border-[#D4BC8E] hover:text-white transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Espace Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
