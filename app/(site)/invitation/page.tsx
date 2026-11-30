import type { Metadata } from "next";
import { Suspense } from "react";
import { getEventSettings } from "@/lib/server/content";
import { coupleNames } from "@/lib/format";
import { LogoSymbol } from "@/components/brand/logo";
import { Poster } from "@/components/poster/poster";
import { InvitationForm } from "@/components/site/invitation-form";

export const metadata: Metadata = {
  title: "Recevoir l'invitation",
  description: "Demandez votre invitation officielle par email pour le mariage religieux d'Élisabeth & Habib.",
};

export default async function InvitationPage() {
  const s = await getEventSettings();

  return (
    <div className="page-shell section">
      <div className="mx-auto max-w-2xl text-center">
        <LogoSymbol className="mx-auto h-14 w-14 text-nuit" accent="#80612C" />
        <p className="overline mt-6">{s.ceremonyTitle}</p>
        <h1 className="display h-section mt-3">{coupleNames(s)}</h1>
        <span className="rule mx-auto mt-4" />
        <p className="lead mt-6">
          Recevez votre invitation personnelle au format PDF par email, accompagnée de votre lien d'accès pour confirmer votre présence.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-start">
        {/* Aperçu de l'affiche / carte */}
        <div className="surface overflow-hidden p-3 sm:p-5">
          <Poster settings={s} priority />
        </div>

        {/* Formulaire de demande */}
        <div className="flex flex-col justify-center">
          <div className="surface p-8 sm:p-10">
            <h2 className="display text-[1.4rem] font-normal text-nuit">Demander l'invitation</h2>
            <p className="field-hint mt-2 mb-6">
              Indiquez votre adresse email pour recevoir immédiatement l'invitation officielle.
            </p>
            <Suspense fallback={<div className="py-6 text-center text-pierre text-[0.88rem]">Chargement du formulaire…</div>}>
              <InvitationForm />
            </Suspense>
          </div>

          <p className="mt-6 text-center text-[0.78rem] text-pierre">
            Votre adresse email ne sera utilisée que pour l'organisation de la cérémonie.{" "}
            <a href="/confidentialite" className="link text-nuit">En savoir plus</a>
          </p>
        </div>
      </div>
    </div>
  );
}
