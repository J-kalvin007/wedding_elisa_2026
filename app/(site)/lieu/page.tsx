import type { Metadata } from "next";
import Link from "next/link";
import { getEventSettings } from "@/lib/server/content";
import { formatLongDate, formatTime } from "@/lib/format";
import { Rosette } from "@/components/brand/ornament";

export const metadata: Metadata = {
  title: "Lieu & Accès de la cérémonie",
  description:
    "Itinéraire, carte Google Maps et repères d'accès pour l'Église Rencontre Prophétique Internationale à Lomé, Togo.",
};

const EXACT_MAPS_URL = "https://maps.app.goo.gl/RvRhHWLK683iaXo7A";

export default async function LieuPage() {
  const s = await getEventSettings();

  return (
    <div className="relative overflow-hidden bg-ivoire/30 py-16 sm:py-24">
      {/* Filets d'ambiance et halo lumineux */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(212,188,142,0.2),transparent_65%)]" />

      <div className="page-shell">
        {/* En-tête de la page */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="overline text-[#80612C]">Sanctuaire de la Célébration</p>
          <h1 className="display h-section mt-3 text-nuit">
            {s.venueName}
          </h1>
          <p className="lead mx-auto mt-4 max-w-2xl text-pierre">
            C&apos;est au cœur de cette église à Lomé qu&apos;Élisabeth &amp; Habib scelleront leur union sacrée devant Dieu, leurs familles et leurs proches.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
            <Rosette className="h-6 w-6 text-champagne" />
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
          </div>
        </div>

        {/* Bloc Principal : Carte Google Maps & Boutons d'Itinéraire */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-[#D4BC8E]/60 bg-white shadow-2xl shadow-[#D4BC8E]/10 ring-1 ring-[#D4BC8E]/30">
            {/* Barre de commande supérieure de la carte */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#D4BC8E]/30 bg-[#121B33] p-5 sm:px-8 text-ivoire">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4BC8E]/60 bg-[#18233C] text-lg text-[#D4BC8E]">
                  ⛪
                </div>
                <div>
                  <h2 className="text-base font-medium tracking-wide text-white">
                    {s.venueName}
                  </h2>
                  <p className="text-xs font-light text-[#D4BC8E]">
                    Carrefour Limousine d&apos;Avédji · Cathédrale Le Saint · Lomé
                  </p>
                </div>
              </div>

              {/* Bouton de Navigation Principale vers Google Maps */}
              <a
                href={EXACT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4BC8E] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#121B33] hover:bg-[#B89758] active:scale-95 transition-all shadow-md"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span>Ouvrir l&apos;itinéraire GPS</span>
                <span className="text-xs">↗</span>
              </a>
            </div>

            {/* Carte Google Maps Interactive Intégrée */}
            <div className="relative aspect-[16/9] w-full min-h-[360px] sm:min-h-[460px] bg-[#E6DDCB]/30">
              <iframe
                title="Carte d'accès - Église Rencontre Prophétique Internationale"
                src="https://maps.google.com/maps?q=652H%2B4GG+Rencontre+Proph%C3%A9tique+Internationale,+Cath%C3%A9drale+Le+Saint,+Avedji,+Lom%C3%A9&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>

            {/* Pied de carte avec adresse complète et coordonnées */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ligne bg-[#FCFAF5] p-5 sm:px-8 text-xs text-pierre">
              <div className="flex items-center gap-2">
                <span className="text-[#80612C] font-medium">Repère géographique :</span>
                <span>Dans le von de la station April, face à la Cathédrale Le Saint (652H+4GG Lomé)</span>
              </div>
              <a
                href={EXACT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#80612C] hover:text-nuit font-medium underline underline-offset-4 transition-colors"
              >
                Partager la position géographique →
              </a>
            </div>
          </div>
        </div>

        {/* Grille de Repères & Conseils Pratiques */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Carte Date & Heure */}
            <div className="rounded-xl border border-ligne bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4BC8E]/20 text-lg text-[#80612C]">
                📅
              </div>
              <h3 className="mt-4 text-base font-medium text-nuit">Date &amp; Horaire</h3>
              <p className="mt-2 text-sm text-[#80612C] font-semibold">
                {formatLongDate(s.date)}
              </p>
              <p className="mt-1 text-xs text-pierre leading-relaxed">
                Cérémonie à <strong className="text-nuit">{formatTime(s.time)} précises</strong>. Nous vous invitons à prendre place dès 09 h 15.
              </p>
            </div>

            {/* Carte Repères d'Accès */}
            <div className="rounded-xl border border-ligne bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4BC8E]/20 text-lg text-[#80612C]">
                🚗
              </div>
              <h3 className="mt-4 text-base font-medium text-nuit">Accès &amp; Repères</h3>
              <p className="mt-2 text-xs text-pierre leading-relaxed">
                Depuis le <strong>carrefour Limousine d&apos;Avédji</strong>, empruntez le von de la <strong>station-service April</strong>. L&apos;église se situe à quelques mètres sur votre droite.
              </p>
              <p className="mt-2 text-xs text-[#80612C] font-medium">
                Stationnement sécurisé prévu aux abords.
              </p>
            </div>

            {/* Carte Accueil & Présence */}
            <div className="rounded-xl border border-[#D4BC8E]/50 bg-gradient-to-b from-[#FCFAF5] to-white p-6 shadow-sm ring-1 ring-[#D4BC8E]/20">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4BC8E]/30 text-lg text-[#80612C]">
                ✍️
              </div>
              <h3 className="mt-4 text-base font-medium text-nuit">Votre Présence</h3>
              <p className="mt-2 text-xs text-pierre leading-relaxed">
                Afin de faciliter l&apos;accueil par le comité d&apos;honneur et l&apos;organisation des places, merci de confirmer votre venue.
              </p>
              <Link
                href="/presence"
                className="mt-4 inline-flex items-center text-xs font-semibold text-[#80612C] hover:text-nuit transition-colors"
              >
                <span>Confirmer ma présence (RSVP)</span>
                <span className="ml-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Rappel des autres célébrations */}
        <div className="mx-auto mt-16 max-w-3xl rounded-xl border border-dashed border-[#D4BC8E]/60 bg-white/70 p-6 sm:p-8 text-center">
          <p className="text-[0.72rem] font-semibold tracking-widest uppercase text-[#80612C]">
            Pour Rappel · Programme Global
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs">
            <div className="rounded-lg bg-[#FCFAF5] p-4 border border-ligne">
              <p className="font-semibold text-nuit">Mariage Civil</p>
              <p className="text-pierre mt-0.5">Mardi 15 Décembre 2026 à 08 h 30</p>
              <p className="text-pierre/80 mt-1 italic">Mairie d&apos;Adidogomé (Golfe 7), von Ecobank</p>
            </div>
            <div className="rounded-lg bg-[#FCFAF5] p-4 border border-ligne">
              <p className="font-semibold text-nuit">Mariage Coutumier &amp; Dot</p>
              <p className="text-pierre mt-0.5">Mercredi 16 Décembre 2026 dès 10 h 00</p>
              <p className="text-pierre/80 mt-1 italic">Maison familiale, Avédji Limousine</p>
            </div>
          </div>
          <Link
            href="/programme"
            className="mt-5 inline-flex items-center text-xs font-medium text-[#80612C] hover:text-nuit underline underline-offset-4"
          >
            Consulter l&apos;intégralité du programme chronologique →
          </Link>
        </div>
      </div>
    </div>
  );
}
