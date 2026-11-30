"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, LogoSymbol } from "@/components/brand/logo";

type NavItem = {
  href: string;
  label: string;
  num: string;
  hint: string;
  badge?: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Accueil", num: "01", hint: "Bienvenue" },
  { href: "/invitation", label: "Invitation", num: "02", hint: "Affiche & PDF officiel" },
  { href: "/presence", label: "Présence (RSVP)", num: "03", hint: "Confirmer votre venue", badge: "Important" },
  { href: "/programme", label: "Programme", num: "04", hint: "Civil, Coutumier, Religieux" },
  { href: "/lieu", label: "Lieu & Accès", num: "05", hint: "Église Rencontre Prophétique" },
  { href: "/plan-de-table", label: "Plan de table", num: "06", hint: "Placement des convives" },
  { href: "/galerie", label: "Galerie", num: "07", hint: "Portraits des mariés" },
  { href: "/contact", label: "Contact", num: "08", hint: "Organisation & Dédicace" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Verrouillage du défilement lorsque le menu plein écran est ouvert sur smartphone
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Fermeture automatique à la touche Échap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Fermeture automatique au changement d'URL
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#D4BC8E]/30 bg-[#F6F1E7]/95 backdrop-blur-md">
        <div className="page-shell flex items-center justify-between py-3.5">
          <Link href="/" aria-label="Accueil" onClick={() => setOpen(false)} className="flex items-center gap-3">
            <Logo names="Élisabeth & Habib" date="19 · 12 · 2026" className="text-[0.7rem] text-nuit" />
          </Link>

          {/* Navigation Grand Écran (Desktop) */}
          <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative text-[0.82rem] tracking-wider transition-all duration-200 ${
                    active
                      ? "font-semibold text-nuit after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-[2px] after:bg-[#D4BC8E]"
                      : "font-normal text-nuit/75 hover:text-nuit"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Bouton CTA Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/presence"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[0.78rem] font-medium tracking-wider text-nuit bg-[#D4BC8E]/30 hover:bg-[#D4BC8E]/50 border border-[#D4BC8E]/60 rounded transition-all duration-200"
            >
              <span>Confirmer ma présence</span>
              <span className="text-[0.7rem]">→</span>
            </Link>

            {/* Bouton Discret d'Administration Desktop */}
            <Link
              href="/admin/login"
              title="Espace Organisateur / Administration"
              className="flex items-center justify-center w-8 h-8 rounded-full text-nuit/60 hover:text-nuit hover:bg-[#D4BC8E]/25 border border-transparent hover:border-[#D4BC8E]/50 transition-all duration-200"
              aria-label="Accès Administration"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </Link>
          </div>

          {/* Bouton Hamburger Mobile Haute Joaillerie */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden relative flex items-center justify-center w-10 h-10 rounded-full border border-[#D4BC8E]/50 bg-[#FCFAF5] text-nuit shadow-sm hover:border-[#D4BC8E] active:scale-95 transition-all duration-200"
            aria-label={open ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
            aria-expanded={open}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <div className="flex flex-col items-center justify-center gap-1.5 w-5">
                <span className="block w-5 h-[1.5px] bg-nuit rounded-full" />
                <span className="block w-3.5 h-[1.5px] bg-[#80612C] rounded-full self-start" />
                <span className="block w-5 h-[1.5px] bg-nuit rounded-full" />
              </div>
            )}
          </button>
        </div>
      </header>

      {/* Menu Mobile Plein Écran Haute Joaillerie */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="lg:hidden fixed inset-0 z-50 flex flex-col bg-[#0E1528] text-ivoire animate-in fade-in duration-200 overflow-y-auto"
        >
          {/* Filets et dorures d'ambiance */}
          <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_top_right,rgba(212,188,142,0.15),transparent_50%)]" />
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4BC8E]/60 to-transparent pointer-events-none" />

          {/* Barre supérieure du tiroir mobile */}
          <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-[#D4BC8E]/20 bg-[#121B33]/80 backdrop-blur-md">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
              <LogoSymbol className="w-7 h-7 text-[#D4BC8E]" />
              <div className="flex flex-col text-left">
                <span className="text-[0.78rem] font-light tracking-[0.2em] uppercase text-white">Élisabeth &amp; Habib</span>
                <span className="text-[0.62rem] tracking-widest text-[#D4BC8E]">19 · 12 · 2026</span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-[#D4BC8E]/50 bg-[#18233C] text-[#F6F1E7] hover:border-[#D4BC8E] active:scale-95 transition-all"
              aria-label="Fermer le menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Corps de navigation */}
          <div className="relative z-10 flex-1 px-6 py-6 flex flex-col justify-between max-w-md mx-auto w-full">
            <div>
              <p className="text-[0.68rem] font-medium tracking-[0.35em] uppercase text-[#D4BC8E] text-center mb-5">
                — Navigation Officielle —
              </p>

              <nav className="flex flex-col divide-y divide-[#D4BC8E]/15">
                {NAV_ITEMS.map(({ href, label, num, hint, badge }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between py-3.5 transition-all duration-200 ${
                        active ? "text-[#D4BC8E] pl-2" : "text-[#F6F1E7]/90 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`text-[0.68rem] font-mono tracking-wider transition-colors ${
                            active ? "text-[#D4BC8E]" : "text-[#D4BC8E]/50 group-hover:text-[#D4BC8E]"
                          }`}
                        >
                          {num}
                        </span>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className={`text-[1.05rem] font-light tracking-wide ${active ? "font-normal text-white" : ""}`}>
                              {label}
                            </span>
                            {badge && (
                              <span className="px-2 py-0.5 text-[0.62rem] font-medium uppercase tracking-wider bg-[#D4BC8E]/20 text-[#D4BC8E] border border-[#D4BC8E]/40 rounded-full">
                                {badge}
                              </span>
                            )}
                          </div>
                          <span className="text-[0.72rem] text-[#8E8980] font-light mt-0.5">{hint}</span>
                        </div>
                      </div>

                      <span
                        className={`text-sm transition-transform duration-200 ${
                          active ? "text-[#D4BC8E] translate-x-1" : "text-[#D4BC8E]/40 group-hover:translate-x-1 group-hover:text-[#D4BC8E]"
                        }`}
                      >
                        →
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Actions Rapides en bas de tiroir */}
            <div className="pt-8 pb-4 flex flex-col gap-3">
              <Link
                href="/presence"
                onClick={() => setOpen(false)}
                className="w-full text-center py-3.5 px-4 rounded bg-[#D4BC8E] hover:bg-[#B89758] text-[#121B33] text-[0.82rem] font-semibold uppercase tracking-[0.18em] shadow-lg transition-all duration-200"
              >
                Confirmer ma présence (RSVP)
              </Link>
              <Link
                href="/invitation"
                onClick={() => setOpen(false)}
                className="w-full text-center py-2.5 px-4 rounded border border-[#D4BC8E]/50 hover:border-[#D4BC8E] bg-[#121B33]/60 text-[#D4BC8E] text-[0.76rem] font-medium uppercase tracking-wider transition-all duration-200"
              >
                Demander / Télécharger l&apos;Affiche
              </Link>

              {/* Bouton Discret d'Administration Mobile */}
              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 text-[0.74rem] font-medium tracking-wider text-[#D4BC8E]/75 hover:text-white py-1.5 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Accès Espace Administrateur</span>
              </Link>

              {/* Dédicace et bénédiction en bas */}
              <div className="text-center mt-3 pt-3 border-t border-[#D4BC8E]/15">
                <p className="text-[0.72rem] font-light italic text-[#D4BC8E]/85">
                  « Ce que Dieu a uni, que l&apos;homme ne le sépare pas »
                </p>
                <p className="text-[0.65rem] tracking-widest text-[#8E8980] uppercase mt-1">
                  19 Décembre 2026 · Lomé, Togo
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
