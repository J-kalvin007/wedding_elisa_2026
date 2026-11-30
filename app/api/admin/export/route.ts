import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/server/auth/session";
import { db, schema } from "@/lib/server/db";
import { asc, eq } from "drizzle-orm";
import { audit } from "@/lib/server/audit";

export async function GET() {
  const admin = await requireAdmin();
  const guests = await db()
    .select({
      email: schema.guests.email,
      name: schema.guests.displayName,
      status: schema.rsvps.status,
      companions: schema.rsvps.companions,
      message: schema.rsvps.message,
      respondedAt: schema.rsvps.respondedAt,
    })
    .from(schema.guests)
    .leftJoin(schema.rsvps, eq(schema.rsvps.guestId, schema.guests.id))
    .orderBy(asc(schema.guests.email));

  const header = "Email,Nom,Statut,Accompagnants,Message,Date de réponse\n";
  const csv = header + guests.map((g) => {
    const esc = (v: string | null) => v ? `"${v.replace(/"/g, '""')}"` : "";
    return [esc(g.email), esc(g.name), g.status ?? "sans réponse", g.companions ?? 0, esc(g.message), g.respondedAt ? new Date(g.respondedAt).toISOString() : ""].join(",");
  }).join("\n");

  await audit(admin.id, "admin.export_csv");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="invites-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
