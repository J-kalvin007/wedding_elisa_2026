import type { Metadata } from "next";
import Link from "next/link";
import { getProgram } from "@/lib/server/content";
import { formatLongDate, formatTime } from "@/lib/format";
import { Rosette } from "@/components/brand/ornament";

export const metadata: Metadata = {
  title: "Programme officiel des célébrations",
  description: "Déroulement et étapes officielles du mariage d'Élisabeth & Habib : Mariage civil, coutumier et religieux.",
};

const STAGE_META: Record<
  string,
  {
    step: string;
    tag: string;
    icon: string;
    atmosphere: string;
    highlight?: boolean;
  }
> = {
  "Célébration du mariage civil": {
    step: "Étape 01",
    tag: "Union Républicaine",
    icon: "🏛️",
    atmosphere:
      "Signature officielle de l'acte de mariage et engagement républicain devant l'officier d'état civil, entourés des familles et témoins.",
  },
  "Célébration du mariage coutumier": {
    step: "Étape 02",
    tag: "Traditions & Dot",
    icon: "✨",
    atmosphere:
      "Cérémonie traditionnelle de dot, honneur aux coutumes ancestrales et bénédictions solennelles des deux familles réunies.",
  },
  "Célébration du mariage religieux": {
    step: "Étape 03",
    tag: "Cérémonie Principale & Culte",
    icon: "🕊️",
    atmosphere:
      "Culte d'action de grâce, échange des vœux et des alliances sacrées devant Dieu, suivi des festivités et de la coupe de champagne.",
    highlight: true,
  },
};

export default async function ProgrammePage() {
  const items = await getProgram();

  // Regroupement des étapes par date
  const days = new Map<string, typeof items>();
  for (const item of items) {
    const list = days.get(item.day) ?? [];
    list.push(item);
    days.set(item.day, list);
  }

  // Tri chronologique
  const sortedDays = [...days.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="relative overflow-hidden bg-ivoire/30 py-16 sm:py-24">
      {/* Filets d'ambiance et halo supérieur */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(212,188,142,0.18),transparent_65%)]" />

      <div className="page-shell">
        {/* En-tête majestueux */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="overline text-[#80612C]">Célébrations Officielles</p>
          <h1 className="display h-section mt-3 text-nuit">
            Programme du Mariage
          </h1>
          <p className="lead mx-auto mt-4 max-w-xl text-pierre">
            Trois étapes solennelles pour sceller l&apos;union d&apos;Élisabeth &amp; Habib, de l&apos;engagement civil aux bénédictions traditionnelles et sacrées.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
            <Rosette className="h-6 w-6 text-champagne" />
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
          </div>
        </div>

        {/* Chronologie verticale de prestige */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Ligne verticale de la frise chronologique */}
          <div className="absolute left-4 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#D4BC8E]/20 via-[#D4BC8E]/60 to-[#D4BC8E]/20 sm:left-8" />

          <div className="space-y-12 sm:space-y-16">
            {sortedDays.map(([day, dayItems], dayIdx) => (
              <div key={day} className="relative pl-12 sm:pl-20">
                {/* Nœud doré de la timeline */}
                <div className="absolute left-1.5 sm:left-5.5 top-1.5 flex h-6 w-6 sm:h-7 sm:w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#D4BC8E] bg-white shadow-md">
                  <span className="h-2 w-2 rounded-full bg-[#80612C]" />
                </div>

                {/* En-tête de la journée */}
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-[0.8rem] font-semibold tracking-[0.25em] uppercase text-[#80612C]">
                    Jour 0{dayIdx + 1}
                  </span>
                  <span className="text-pierre/40">·</span>
                  <h2 className="text-lg font-medium tracking-wide text-nuit sm:text-xl capitalize">
                    {formatLongDate(day)}
                  </h2>
                </div>

                {/* Cartes d'événements pour ce jour */}
                <div className="mt-4 space-y-6">
                  {dayItems.map((item) => {
                    const meta = STAGE_META[item.title] ?? {
                      step: `Étape 0${dayIdx + 1}`,
                      tag: "Célébration",
                      icon: "✨",
                      atmosphere: "",
                      highlight: false,
                    };

                    return (
                      <article
                        key={item.id}
                        className={`relative overflow-hidden rounded-xl border transition-all duration-300 ${
                          meta.highlight
                            ? "border-[#D4BC8E] bg-gradient-to-b from-white to-[#FCFAF5] p-6 sm:p-8 shadow-xl shadow-[#D4BC8E]/10 ring-1 ring-[#D4BC8E]/40"
                            : "border-ligne/80 bg-white/90 p-6 sm:p-7 shadow-sm hover:border-[#D4BC8E]/60 hover:shadow-md"
                        }`}
                      >
                        {/* Ruban pour l'événement phare */}
                        {meta.highlight && (
                          <div className="absolute top-0 right-0 rounded-bl-lg bg-[#D4BC8E] px-3.5 py-1 text-[0.68rem] font-semibold uppercase tracking-widest text-[#121B33]">
                            Jour J · Culte Nuptial
                          </div>
                        )}

                        {/* Tag supérieur */}
                        <div className="flex items-center gap-2">
                          <span className="text-base">{meta.icon}</span>
                          <span className="text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#80612C]">
                            {meta.step} — {meta.tag}
                          </span>
                        </div>

                        {/* Titre et Heure */}
                        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-b border-ligne/60 pb-4">
                          <h3 className="text-xl font-medium tracking-tight text-nuit sm:text-2xl">
                            {item.title}
                          </h3>

                          {item.time && (
                            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D4BC8E]/15 px-3 py-1 border border-[#D4BC8E]/30">
                              <span className="text-[0.8rem] font-semibold text-[#80612C]">
                                {item.timePrefix ? `${item.timePrefix} ` : ""}{formatTime(item.time)}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Lieu & Repères */}
                        <div className="mt-4 space-y-2">
                          {item.location && (
                            <div className="flex items-start gap-2.5">
                              <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#80612C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <div>
                                <p className="text-[0.95rem] font-medium text-nuit">
                                  {item.location}
                                </p>
                                {item.note && (
                                  <p className="text-[0.85rem] text-pierre">
                                    {item.note}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Description de l'atmosphère */}
                          {meta.atmosphere && (
                            <p className="mt-3 text-[0.88rem] leading-relaxed text-pierre/90 pt-2 border-t border-ligne/40">
                              {meta.atmosphere}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cartes d'informations d'accompagnement */}
        <div className="mx-auto mt-20 max-w-4xl border-t border-[#D4BC8E]/30 pt-16">
          <p className="overline text-center text-[#80612C]">Préparer Votre Venue</p>
          <h2 className="display text-center text-2xl sm:text-3xl mt-2 text-nuit">
            Informations Pratiques
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Carte Dress Code */}
            <div className="flex flex-col justify-between rounded-xl border border-ligne bg-white p-6 shadow-sm hover:border-[#D4BC8E]/50 transition-colors">
              <div>
                <span className="text-2xl">🎨</span>
                <h3 className="mt-3 text-base font-medium text-nuit">Code Vestimentaire</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-pierre">
                  Nuances d&apos;Ivoire, Champagne et Nuit de Lomé pour une harmonie parfaite.
                </p>
              </div>
              <Link
                href="/couleurs"
                className="mt-6 inline-flex items-center text-[0.82rem] font-medium text-[#80612C] hover:text-nuit transition-colors"
              >
                <span>Voir la palette officielle</span>
                <span className="ml-1">→</span>
              </Link>
            </div>

            {/* Carte Itinéraire */}
            <div className="flex flex-col justify-between rounded-xl border border-ligne bg-white p-6 shadow-sm hover:border-[#D4BC8E]/50 transition-colors">
              <div>
                <span className="text-2xl">📍</span>
                <h3 className="mt-3 text-base font-medium text-nuit">Itinéraires &amp; Accès</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-pierre">
                  Plans d&apos;accès, repères géographiques et liens GPS pour les cérémonies à Lomé.
                </p>
              </div>
              <Link
                href="/lieu"
                className="mt-6 inline-flex items-center text-[0.82rem] font-medium text-[#80612C] hover:text-nuit transition-colors"
              >
                <span>Consulter le plan d&apos;accès</span>
                <span className="ml-1">→</span>
              </Link>
            </div>

            {/* Carte Confirmation RSVP */}
            <div className="flex flex-col justify-between rounded-xl border border-[#D4BC8E]/60 bg-gradient-to-b from-[#FCFAF5] to-white p-6 shadow-md ring-1 ring-[#D4BC8E]/30">
              <div>
                <span className="text-2xl">✉️</span>
                <h3 className="mt-3 text-base font-medium text-nuit">Votre Présence</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-pierre">
                  Merci de nous indiquer votre présence et le nombre d&apos;accompagnants prévus.
                </p>
              </div>
              <Link
                href="/presence"
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#D4BC8E] px-4 py-2 text-[0.82rem] font-semibold text-[#121B33] hover:bg-[#B89758] transition-colors shadow-sm"
              >
                Confirmer ma présence (RSVP)
              </Link>
            </div>
          </div>
        </div>

        {/* Bénédiction finale */}
        <div className="mx-auto mt-16 max-w-lg text-center">
          <p className="text-sm font-light italic text-[#80612C]">
            « Deux valent mieux qu&apos;un, car ils tirent un bon salaire de leur travail. Et si l&apos;un tombe, l&apos;autre relève son compagnon. »
          </p>
          <p className="mt-2 text-[0.72rem] tracking-widest uppercase text-pierre/70">
            Ecclésiaste 4:9-10
          </p>
        </div>
      </div>
    </div>
  );
}
