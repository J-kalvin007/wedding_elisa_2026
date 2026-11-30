import Image from "next/image";
import Link from "next/link";
import { Sprig } from "@/components/brand/ornament";
import { LogoSymbol } from "@/components/brand/logo";
import { OpeningIntro } from "@/components/site/opening-intro";
import { getEventSettings } from "@/lib/server/content";
import { formatLongDate, formatTime, coupleNames } from "@/lib/format";

export default async function HomePage() {
  const s = await getEventSettings();
  const names = coupleNames(s);
  const longDate = formatLongDate(s.date);

  return (
    <>
      <OpeningIntro names={names} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-nuit text-ivoire on-dark">
        <div className="page-shell section flex flex-col items-center text-center" style={{ paddingBlock: "clamp(5rem, 12vw, 10rem)" }}>
          <LogoSymbol className="h-20 w-20 text-ivoire" accent="#D4BC8E" title="Élisabeth & Habib" />
          <p className="overline-light mt-8">{s.ceremonyTitle}</p>
          <h1 className="display h-section mt-4">{names}</h1>
          <span className="rule mx-auto mt-6" />
          <p className="mt-6 text-[1.1rem] font-light capitalize text-ivoire/90">{longDate}</p>
          <p className="mt-1 text-[0.9rem] font-medium tracking-widest text-champagne">{formatTime(s.time)}</p>
          <p className="mt-4 text-[0.95rem] font-light text-ivoire/75">{s.venueName} — {s.venueCity}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/invitation" className="btn btn-primary">Recevoir l'invitation</Link>
            <Link href="/programme" className="btn btn-secondary">Découvrir le programme</Link>
          </div>
          <Sprig className="absolute -bottom-4 -left-6 h-40 w-40 text-ceremonie opacity-30" strokeWidth={0.8} />
          <Sprig className="absolute -right-6 -top-4 h-40 w-40 rotate-180 text-ceremonie opacity-30" strokeWidth={0.8} />
        </div>
      </section>

      {/* Welcome message */}
      <section className="section">
        <div className="page-shell flex flex-col items-center text-center">
          <p className="overline">Les familles {s.groomLastName} & {s.brideLastName}</p>
          <p className="lead mt-6 max-w-xl">{s.invitationLine}</p>
          <p className="mt-6 text-[1.4rem] font-light italic text-pierre">{s.welcomeMessage}</p>
          <span className="rule mx-auto mt-6" />
          <p className="mt-4 text-[0.85rem] font-light italic text-pierre">{s.blessing}</p>
        </div>
      </section>

      {/* Photo + CTA */}
      <section className="section bg-porcelaine">
        <div className="page-shell flex flex-col items-center gap-10 md:flex-row md:gap-16">
          <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden">
            <Image src="/photos/couple-soiree.jpg" alt={names} fill className="object-cover" sizes="(max-width: 768px) 90vw, 400px" quality={85} />
          </div>
          <div className="flex flex-1 flex-col items-start">
            <p className="overline">Invitation</p>
            <h2 className="display h-section mt-3">Nous vous attendons</h2>
            <p className="lead mt-4">Recevez votre invitation personnelle par email, accompagnée de toutes les informations pratiques pour ce jour unique.</p>
            <Link href="/invitation" className="btn btn-primary mt-8">Recevoir l'invitation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
