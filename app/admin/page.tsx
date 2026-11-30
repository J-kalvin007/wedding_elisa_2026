import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/server/auth/session";
import { getDashboardStats } from "@/lib/server/stats";

export const metadata: Metadata = {
  title: "Administration — Tableau de bord",
  robots: { index: false, follow: false },
};

async function AdminDashboardContent() {
  await requireAdmin();
  const stats = await getDashboardStats();

  const totalResponses = stats.attending + stats.declined;
  const attendanceRate = totalResponses > 0 ? Math.round((stats.attending / totalResponses) * 100) : 0;

  return (
    <div className="page-shell space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-nuit">Tableau de bord</h1>
          <p className="text-[0.88rem] text-pierre">Vue d'ensemble des réponses et présences</p>
        </div>
        <div className="flex gap-3">
          <a href="/api/admin/export" className="btn btn-secondary text-[0.82rem]">
            Exporter les invités (CSV)
          </a>
          <Link href="/admin/invites" className="btn btn-primary text-[0.82rem]">
            Gérer les invités
          </Link>
        </div>
      </div>

      {/* Cartes de statistiques clés */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface p-5">
          <p className="overline text-[0.7rem]">Personnes attendues</p>
          <p className="mt-2 text-3xl font-light text-nuit">{stats.totalAttendees}</p>
          <p className="mt-1 text-[0.8rem] text-pierre">
            Dont {stats.attending} invités confirmés
          </p>
        </div>

        <div className="surface p-5">
          <p className="overline text-[0.7rem]">Taux de présence</p>
          <p className="mt-2 text-3xl font-light text-succes">{attendanceRate}%</p>
          <p className="mt-1 text-[0.8rem] text-pierre">
            {stats.declined} absence{stats.declined > 1 ? "s" : ""} signalée{stats.declined > 1 ? "s" : ""}
          </p>
        </div>

        <div className="surface p-5">
          <p className="overline text-[0.7rem]">Invitations envoyées</p>
          <p className="mt-2 text-3xl font-light text-nuit">{stats.guestsWithInvitationSent}</p>
          <p className="mt-1 text-[0.8rem] text-pierre">
            {stats.noAnswer} en attente de réponse
          </p>
        </div>

        <div className="surface p-5">
          <p className="overline text-[0.7rem]">Téléchargements PDF</p>
          <p className="mt-2 text-3xl font-light text-ceremonie">{stats.downloads}</p>
          <p className="mt-1 text-[0.8rem] text-pierre">
            {stats.emailsSent} emails délivrés avec succès
          </p>
        </div>
      </div>

      {/* Détails du plan de table */}
      <div className="surface p-6">
        <div className="flex items-center justify-between border-b border-ligne pb-4">
          <div>
            <h2 className="text-lg font-medium text-nuit">Occupation des tables</h2>
            <p className="text-[0.82rem] text-pierre">
              {stats.seatsTaken} places occupées sur {stats.seatsTotal} disponibles
            </p>
          </div>
          <Link href="/plan-de-table" target="_blank" className="text-[0.82rem] text-ceremonie hover:underline">
            Voir le plan public ↗
          </Link>
        </div>

        {stats.tables.length === 0 ? (
          <p className="mt-6 text-[0.88rem] text-pierre">Aucune table configurée.</p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {stats.tables.map((table) => {
              const percent = table.capacity > 0 ? Math.round((table.taken / table.capacity) * 100) : 0;
              return (
                <div key={table.label} className="border border-ligne/70 bg-porcelaine p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[0.9rem] text-nuit">{table.label}</span>
                    <span className="text-[0.78rem] text-pierre">
                      {table.taken} / {table.capacity}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-ligne/60 overflow-hidden">
                    <div
                      className={`h-full ${percent >= 100 ? "bg-laiton" : "bg-ceremonie"}`}
                      style={{ width: `${Math.min(100, percent)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Chronologie des réponses */}
      {stats.timeline.length > 0 && (
        <div className="surface p-6">
          <h2 className="text-lg font-medium text-nuit">Historique des réponses</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[0.85rem]">
              <thead>
                <tr className="border-b border-ligne text-pierre">
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium text-succes">Présences</th>
                  <th className="pb-2 font-medium text-erreur">Absences</th>
                  <th className="pb-2 font-medium">Total du jour</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ligne/50">
                {stats.timeline.map((entry) => (
                  <tr key={entry.day}>
                    <td className="py-2.5 font-mono text-pierre">{entry.day}</td>
                    <td className="py-2.5 font-medium text-succes">+{entry.attending}</td>
                    <td className="py-2.5 font-medium text-erreur">+{entry.declined}</td>
                    <td className="py-2.5 font-medium">{entry.attending + entry.declined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-16 text-center text-pierre">
          <p>Chargement du tableau de bord…</p>
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
