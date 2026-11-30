import type { Metadata } from "next";
import { Suspense } from "react";
import { getEventSettings } from "@/lib/server/content";
import { getSeatingPlan } from "@/lib/server/seating";
import { currentGuest } from "@/lib/server/guest-session";
import { SeatingViewer } from "@/components/site/seating-viewer";

export const metadata: Metadata = {
  title: "Plan de table",
  description: "Découvrez la disposition des tables pour la réception du mariage.",
};

async function SeatingContent() {
  const [s, guest] = await Promise.all([getEventSettings(), currentGuest()]);
  const tables = await getSeatingPlan(guest?.id ?? null);

  return (
    <SeatingViewer
      tables={tables}
      seatingMode={s.seatingMode}
      isExample={s.seatingIsExample}
    />
  );
}

export default function PlanDeTablePage() {
  return (
    <div className="page-shell section">
      <div className="mb-10 text-center">
        <p className="overline">Réception</p>
        <h1 className="display h-section mt-3">Plan de table</h1>
        <span className="rule mx-auto mt-4" />
        <p className="lead mx-auto mt-6 max-w-xl">
          Consultez la répartition des tables et des places pour le dîner de fête.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-16 text-center text-pierre">
            <p>Chargement du plan de table…</p>
          </div>
        }
      >
        <SeatingContent />
      </Suspense>
    </div>
  );
}
