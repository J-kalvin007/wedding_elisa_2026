import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { currentGuest } from "@/lib/server/guest-session";
import { getRsvp } from "@/lib/server/guests";
import { getEventSettings } from "@/lib/server/content";
import { coupleNames, formatLongDate, formatTime } from "@/lib/format";
import { RsvpForm } from "@/components/site/rsvp-form";
import { Rosette } from "@/components/brand/ornament";

export const metadata: Metadata = {
  title: "Confirmer ma présence",
  description: "Répondez à l'invitation pour le mariage religieux d'Élisabeth & Habib.",
};

async function PresenceContent() {
  const guest = await currentGuest();

  if (!guest) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <p className="overline">Accès personnel</p>
        <h1 className="display h-section mt-3">Lien requis</h1>
        <span className="rule mx-auto mt-4" />
        <p className="lead mt-6">
          Pour confirmer ou modifier votre présence, veuillez utiliser le lien personnel sécurisé reçu par email avec votre invitation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/invitation" className="btn btn-primary">
            Demander mon invitation
          </Link>
          <Link href="/" className="btn btn-secondary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const [s, rsvp] = await Promise.all([getEventSettings(), getRsvp(guest.id)]);

  return (
    <div className="mx-auto max-w-xl">
      <div className="text-center">
        <Rosette className="mx-auto h-8 w-8 text-champagne" />
        <p className="overline mt-4">{s.ceremonyTitle}</p>
        <h1 className="display h-section mt-3">{coupleNames(s)}</h1>
        <p className="mt-3 text-[1.05rem] capitalize text-pierre">
          {formatLongDate(s.date)} à {formatTime(s.time)}
        </p>
        <p className="mt-1 text-[0.9rem] text-pierre">{s.venueName}</p>

        {guest.displayName ? (
          <p className="mt-6 text-[1.1rem]">
            Bienvenue, <span className="font-semibold text-nuit">{guest.displayName}</span>
          </p>
        ) : (
          <p className="mt-6 text-[0.95rem] text-pierre">
            Connecté avec <span className="font-mono text-nuit">{guest.email}</span>
          </p>
        )}
      </div>

      {rsvp && (
        <div
          className={`mt-8 surface p-5 text-center ${
            rsvp.status === "attending"
              ? "border-succes/40 bg-succes/5 text-succes"
              : "border-pierre/30 bg-pierre/5 text-pierre"
          }`}
        >
          <p className="font-medium text-[1rem]">
            {rsvp.status === "attending"
              ? `Votre présence est confirmée${
                  rsvp.companions > 0
                    ? ` (${1 + rsvp.companions} personnes : vous et ${rsvp.companions} accompagnant${rsvp.companions > 1 ? "s" : ""})`
                    : ""
                }`
              : "Vous avez indiqué ne pas pouvoir être présent·e"}
          </p>
          <p className="mt-1 text-[0.8rem] opacity-80">
            Vous pouvez mettre à jour votre réponse à tout moment ci-dessous.
          </p>
        </div>
      )}

      <div className="mt-8 surface p-8 sm:p-10">
        <RsvpForm
          currentStatus={rsvp?.status}
          currentCompanions={rsvp?.companions}
          currentMessage={rsvp?.message}
          maxCompanions={guest.maxCompanions}
        />
      </div>

      <div className="mt-8 text-center">
        <Link href="/plan-de-table" className="text-[0.88rem] font-medium text-ceremonie hover:underline">
          Consulter le plan de table →
        </Link>
      </div>
    </div>
  );
}

export default function PresencePage() {
  return (
    <div className="page-shell section">
      <Suspense
        fallback={
          <div className="mx-auto max-w-md py-16 text-center">
            <p className="text-pierre">Chargement de votre invitation…</p>
          </div>
        }
      >
        <PresenceContent />
      </Suspense>
    </div>
  );
}
