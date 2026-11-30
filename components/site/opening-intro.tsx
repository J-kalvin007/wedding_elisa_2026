"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Sprig } from "@/components/brand/ornament";
import { LogoSymbol } from "@/components/brand/logo";

export function OpeningIntro({ names }: { names: string }) {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  const dismiss = useCallback(() => {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem("wedding_intro_seen", "1");
      } catch {
        // Ignoré si sessionStorage désactivé
      }
    }, 450);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("wedding_intro_seen")) {
        return;
      }
    } catch {
      return;
    }

    // Vérifier prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    setVisible(true);

    const timer = setTimeout(() => {
      dismiss();
    }, 4200);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss]);

  if (!visible) return null;

  return (
    <aside
      aria-label="Animation d'ouverture"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-nuit text-ivoire transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Bouton passer */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-6 right-6 z-20 text-[0.78rem] font-medium uppercase tracking-widest text-champagne/80 hover:text-champagne transition-colors border border-champagne/30 px-3 py-1.5"
      >
        Passer [Échap]
      </button>

      {/* Rameaux décoratifs */}
      <Sprig className="absolute -top-8 -left-8 h-48 w-48 text-ceremonie/40" strokeWidth={1} />
      <Sprig className="absolute -bottom-8 -right-8 h-48 w-48 rotate-180 text-ceremonie/40" strokeWidth={1} />

      {/* Composition centrale */}
      <div className="relative flex flex-col items-center px-6 text-center">
        {/* Photo des mains formant le cœur */}
        <div className="relative aspect-square w-48 sm:w-60 overflow-hidden border border-champagne/50 shadow-2xl">
          <Image
            src="/photos/couple-coeur.jpg"
            alt={names}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 640px) 192px, 240px"
          />
        </div>

        <LogoSymbol className="mt-8 h-12 w-12 text-ivoire" accent="#D4BC8E" />

        <p className="overline-light mt-4 tracking-[0.3em] text-[0.72rem]">
          Mariage religieux
        </p>
        <h2 className="display text-2xl sm:text-3xl font-light text-ivoire mt-2 tracking-wide">
          {names}
        </h2>
        <p className="mt-3 text-[0.85rem] font-light italic text-champagne">
          19 décembre 2026 · Lomé
        </p>
      </div>
    </aside>
  );
}
