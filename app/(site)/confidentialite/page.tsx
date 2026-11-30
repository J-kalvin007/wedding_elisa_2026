import type { Metadata } from "next";

export const metadata: Metadata = { title: "Confidentialité", robots: { index: false } };

export default function ConfidentialitePage() {
  return (
    <div className="page-shell section">
      <h1 className="display h-section">Politique de confidentialité</h1>
      <span className="rule mt-4" />
      <article className="prose-body mx-auto mt-8 max-w-2xl space-y-6">
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Responsable du site</h2>
          <p>Ce site événementiel est édité dans un cadre strictement familial à l'occasion du mariage religieux d'Élisabeth et Habib. Il n'a aucune vocation commerciale.</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Données collectées</h2>
          <p>Le site collecte uniquement :</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>L'adresse email saisie pour recevoir l'invitation ;</li>
            <li>Le nom (facultatif) pour personnaliser les échanges ;</li>
            <li>La réponse de présence et le nombre d'accompagnants ;</li>
            <li>Un éventuel message laissé avec la réponse.</li>
          </ul>
          <p className="mt-2">Aucune adresse IP n'est stockée en clair. Les données de limitation de fréquence sont anonymisées par hachage irréversible.</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Finalité</h2>
          <p>Les données sont utilisées exclusivement pour l'organisation du mariage : envoi de l'invitation, confirmation de présence, plan de table.</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Hébergement</h2>
          <p>Le site est hébergé par Vercel Inc. (États-Unis). La base de données est hébergée par Neon Inc. (États-Unis).</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Conservation</h2>
          <p>Les données seront supprimées dans un délai raisonnable après la célébration.</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Vos droits</h2>
          <p>Vous pouvez demander la consultation, la modification ou la suppression de vos données à tout moment en nous contactant via la page <a href="/contact" className="link text-ceremonie">Contact</a>.</p>
        </section>
        <section>
          <h2 className="mb-2 text-[1.1rem] font-medium">Cookies</h2>
          <p>Le site utilise uniquement des cookies techniques strictement nécessaires à son fonctionnement (session d'identification). Aucun cookie de suivi ou publicitaire n'est utilisé.</p>
        </section>
      </article>
    </div>
  );
}
