import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/server/auth/session";
import { db, schema } from "@/lib/server/db";
import { desc, eq } from "drizzle-orm";
import { formatDateTime } from "@/lib/format";
import { ResendButton } from "@/components/admin/resend-button";

export const metadata: Metadata = {
  title: "Administration — Liste des invités",
  robots: { index: false, follow: false },
};

async function AdminInvitesContent() {
  await requireAdmin();

  let guests: Array<{
    id: string;
    email: string;
    displayName: string | null;
    maxCompanions: number;
    invitationRequestedAt: Date | null;
    invitationRequestCount: number;
    rsvpStatus: "attending" | "declined" | null;
    companions: number | null;
    message: string | null;
    respondedAt: Date | null;
  }> = [];

  try {
    guests = await db()
      .select({
        id: schema.guests.id,
        email: schema.guests.email,
        displayName: schema.guests.displayName,
        maxCompanions: schema.guests.maxCompanions,
        invitationRequestedAt: schema.guests.invitationRequestedAt,
        invitationRequestCount: schema.guests.invitationRequestCount,
        rsvpStatus: schema.rsvps.status,
        companions: schema.rsvps.companions,
        message: schema.rsvps.message,
        respondedAt: schema.rsvps.respondedAt,
      })
      .from(schema.guests)
      .leftJoin(schema.rsvps, eq(schema.rsvps.guestId, schema.guests.id))
      .orderBy(desc(schema.guests.createdAt));
  } catch {
    // Si la base est hors ligne
  }

  return (
    <div className="page-shell space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-nuit">Invités</h1>
          <p className="text-[0.88rem] text-pierre">
            {guests.length} invité{guests.length > 1 ? "s" : ""} enregistré{guests.length > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <a href="/api/admin/export" className="btn btn-secondary text-[0.82rem]">
            Exporter CSV
          </a>
        </div>
      </div>

      <div className="surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[0.85rem]">
            <thead>
              <tr className="border-b border-ligne bg-porcelaine text-pierre">
                <th className="px-4 py-3 font-medium">Invité</th>
                <th className="px-4 py-3 font-medium">Statut présence</th>
                <th className="px-4 py-3 font-medium">Accompagnants</th>
                <th className="px-4 py-3 font-medium">Demande reçue</th>
                <th className="px-4 py-3 font-medium">Réponse</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne/60">
              {guests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-pierre">
                    Aucun invité enregistré pour le moment.
                  </td>
                </tr>
              ) : (
                guests.map((g) => (
                  <tr key={g.id} className="hover:bg-porcelaine/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-nuit">
                        {g.displayName || <span className="text-pierre italic">Non renseigné</span>}
                      </div>
                      <div className="font-mono text-[0.78rem] text-pierre">{g.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      {g.rsvpStatus === "attending" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-succes/10 px-2.5 py-0.5 text-[0.75rem] font-medium text-succes">
                          ● Présent
                        </span>
                      ) : g.rsvpStatus === "declined" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-erreur/10 px-2.5 py-0.5 text-[0.75rem] font-medium text-erreur">
                          ● Absent
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pierre/10 px-2.5 py-0.5 text-[0.75rem] font-medium text-pierre">
                          En attente
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {g.rsvpStatus === "attending" ? (
                        <span>
                          {g.companions} <span className="text-pierre text-[0.78rem]">/ max {g.maxCompanions}</span>
                        </span>
                      ) : (
                        <span className="text-pierre">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[0.8rem] text-pierre">
                      {formatDateTime(g.invitationRequestedAt)}
                    </td>
                    <td className="px-4 py-3 text-[0.8rem] text-pierre">
                      {formatDateTime(g.respondedAt)}
                    </td>
                    <td className="px-4 py-3 max-w-[200px] truncate text-[0.8rem] text-pierre" title={g.message ?? ""}>
                      {g.message || "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ResendButton guestId={g.id} email={g.email} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function AdminInvitesPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-16 text-center text-pierre">
          <p>Chargement des invités…</p>
        </div>
      }
    >
      <AdminInvitesContent />
    </Suspense>
  );
}
