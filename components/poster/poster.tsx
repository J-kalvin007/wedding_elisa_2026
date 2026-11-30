import Image from "next/image";
import { dateParts, formatTime } from "@/lib/format";
import type { EventSettings } from "@/lib/validation/event";

type Props = {
  settings: EventSettings;
  /** Print/PDF rendering: original photo file, no lazy loading. */
  print?: boolean;
  /** Load the photo with high priority (LCP). */
  priority?: boolean;
  className?: string;
};

/**
 * Affiche officielle de prestige — Élisabeth & Habib.
 * Composition grand format avec photo du couple en fond, dorures La Mandorle,
 * typographie royale Poppins et cartouche architectural.
 */
export function Poster({ settings: s, print = false, priority = false, className = "" }: Props) {
  const d = dateParts(s.date);
  return (
    <div className={`@container w-full ${className}`}>
      <article
        aria-label={`Affiche d'invitation au ${s.ceremonyTitle.toLowerCase()} de ${s.brideFirstName} et ${s.groomFirstName}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#0E1528] text-ivoire shadow-2xl"
        style={{ fontSize: "1cqw" }}
      >
        {/* Photo du couple en plein fond */}
        <div className="absolute inset-0">
          <Image
            src="/photos/couple-soiree.jpg"
            alt={`${s.brideFirstName} et ${s.groomFirstName}`}
            fill
            unoptimized={print}
            priority={priority || print}
            quality={90}
            sizes="(max-width: 768px) 100vw, 1080px"
            className="object-cover"
            style={{ objectPosition: "50% 22%" }}
          />
        </div>

        {/* Dégradé cinématique haute joaillerie */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,21,40,0.92) 0%, rgba(14,21,40,0.55) 20%, rgba(14,21,40,0.25) 38%, rgba(14,21,40,0.45) 52%, rgba(14,21,40,0.88) 72%, rgba(14,21,40,0.98) 88%, #0E1528 100%)",
          }}
        />

        {/* Double filet doré extérieur & intérieur */}
        <div className="absolute inset-[3.2em] border border-[#D4BC8E] pointer-events-none" />
        <div className="absolute inset-[4.4em] border border-[#D4BC8E]/40 pointer-events-none" />

        {/* Ornements d'angles SVG */}
        <svg className="absolute w-[2.4em] h-[2.4em] top-[3.8em] left-[3.8em]" viewBox="0 0 24 24" fill="none">
          <path d="M0 0 L24 0 M0 0 L0 24" stroke="#D4BC8E" strokeWidth="1.5" />
          <circle cx="6" cy="6" r="2.5" fill="#D4BC8E" />
        </svg>
        <svg className="absolute w-[2.4em] h-[2.4em] top-[3.8em] right-[3.8em]" viewBox="0 0 24 24" fill="none">
          <path d="M24 0 L0 0 M24 0 L24 24" stroke="#D4BC8E" strokeWidth="1.5" />
          <circle cx="18" cy="6" r="2.5" fill="#D4BC8E" />
        </svg>
        <svg className="absolute w-[2.4em] h-[2.4em] bottom-[3.8em] left-[3.8em]" viewBox="0 0 24 24" fill="none">
          <path d="M0 24 L24 24 M0 24 L0 0" stroke="#D4BC8E" strokeWidth="1.5" />
          <circle cx="6" cy="18" r="2.5" fill="#D4BC8E" />
        </svg>
        <svg className="absolute w-[2.4em] h-[2.4em] bottom-[3.8em] right-[3.8em]" viewBox="0 0 24 24" fill="none">
          <path d="M24 24 L0 24 M24 24 L24 0" stroke="#D4BC8E" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="2.5" fill="#D4BC8E" />
        </svg>

        {/* Contenu textuel et architectural */}
        <div className="relative z-10 h-full flex flex-col items-center justify-between px-[6.5em] py-[5.5em] text-center">
          {/* En-tête Monogramme & Familles */}
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center justify-center w-[7em] h-[7em] rounded-full border border-[#D4BC8E] bg-[#D4BC8E]/15 shadow-lg mb-[1.2em]">
              <span className="text-[2.6em] font-light tracking-[0.2em] text-[#F6F1E7] pl-[0.1em]">E·H</span>
            </div>
            <p className="text-[1.3em] font-medium tracking-[0.45em] uppercase text-[#D4BC8E] mb-[0.6em]">
              Invitation Officielle · {s.ceremonyTitle}
            </p>
            <div className="flex items-center gap-[1em] mb-[1.2em]">
              <span className="w-[4em] h-[1px] bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
              <span className="w-[0.6em] h-[0.6em] bg-[#D4BC8E] rotate-45" />
              <span className="w-[4em] h-[1px] bg-gradient-to-r from-transparent via-[#D4BC8E] to-transparent" />
            </div>
            <p className="text-[1.25em] font-normal tracking-[0.25em] uppercase text-[#D4BC8E]">
              Les familles
            </p>
            <p className="text-[1.7em] font-medium tracking-[0.25em] uppercase text-white mt-[0.2em]">
              {s.groomLastName} &amp; {s.brideLastName}
            </p>
            <p className="text-[1.35em] font-light leading-relaxed text-[#E6DDCB] mt-[0.5em] max-w-[55em]">
              {s.invitationLine}
            </p>
          </div>

          {/* Noms majestueux du couple */}
          <div className="my-auto flex flex-col items-center">
            <div className="flex flex-col items-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              <h1 className="text-[7.2em] font-light tracking-[0.06em] leading-none text-white">
                {s.brideFirstName}
              </h1>
              <span className="text-[4em] font-light italic text-[#D4BC8E] my-[0.1em]">
                &amp;
              </span>
              <h1 className="text-[7.2em] font-light tracking-[0.06em] leading-none text-white">
                {s.groomFirstName}
              </h1>
            </div>
            <p className="text-[1.25em] font-light italic text-[#D4BC8E] tracking-wider mt-[1.2em]">
              {s.blessing}
            </p>
          </div>

          {/* Cartouche architectural des détails */}
          <div className="w-full max-w-[85em] bg-[#0E1528]/85 backdrop-blur-md border border-[#D4BC8E]/65 shadow-2xl px-[2.8em] py-[2em] rounded mb-[1.6em]">
            <div className="grid grid-cols-[1.1fr_auto_0.9fr_auto_1.4fr] items-center gap-[1.8em]">
              <div className="flex flex-col items-center">
                <span className="text-[1.15em] font-medium tracking-[0.25em] uppercase text-[#D4BC8E]">
                  {d.weekday}
                </span>
                <span className="text-[4.2em] font-light leading-none text-white my-[0.1em]">
                  {d.day}
                </span>
                <span className="text-[1.2em] font-medium tracking-[0.25em] uppercase text-[#E6DDCB]">
                  {d.month} {d.year}
                </span>
              </div>
              <div className="w-[1px] h-[5.5em] bg-gradient-to-b from-transparent via-[#D4BC8E]/50 to-transparent" />
              <div className="flex flex-col items-center">
                <span className="text-[2.8em] font-light text-white">
                  {formatTime(s.time)}
                </span>
                <span className="text-[1.05em] font-medium tracking-[0.25em] uppercase text-[#D4BC8E] mt-[0.3em]">
                  Précises
                </span>
              </div>
              <div className="w-[1px] h-[5.5em] bg-gradient-to-b from-transparent via-[#D4BC8E]/50 to-transparent" />
              <div className="flex flex-col items-start text-left">
                <span className="text-[1.3em] font-semibold text-white leading-tight">
                  {s.venueName}
                </span>
                <span className="text-[1.15em] font-light leading-snug text-[#E6DDCB] mt-[0.3em]">
                  {s.venueDirections}
                </span>
                <span className="text-[1.1em] font-medium tracking-[0.2em] uppercase text-[#D4BC8E] mt-[0.3em]">
                  {s.venueCity}
                </span>
              </div>
            </div>
          </div>

          {/* Pied de page et dress code */}
          <div className="flex flex-col items-center gap-[0.6em]">
            <p className="text-[1.15em] font-light tracking-[0.2em] uppercase text-[#D4BC8E]">
              Dress Code : Nuances d&apos;Ivoire, Champagne &amp; Nuit de Lomé
            </p>
            <p className="text-[1.15em] font-normal tracking-wide text-[#E6DDCB]">
              Prière de confirmer votre présence avant le 1er Décembre 2026
            </p>
            <p className="text-[1.25em] font-medium tracking-[0.2em] text-white border-b border-[#D4BC8E] pb-[0.2em] mt-[0.2em]">
              elisabeth-habib-2026.com
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
