"use server";

import { redirect } from "next/navigation";
import { login, logout, requireAdmin } from "@/lib/server/auth/session";
import { clientIp } from "@/lib/server/request";
import { adminLoginSchema, fieldErrors, type FieldErrors } from "@/lib/validation/forms";
import { sendInvitationTo, submitRsvp } from "@/lib/server/guests";
import { db, schema } from "@/lib/server/db";
import { eq } from "drizzle-orm";

export type AdminLoginState = {
  success?: boolean;
  errors?: FieldErrors;
};

export async function adminLoginAction(
  _prev: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const raw = Object.fromEntries(formData);
  const parsed = adminLoginSchema.safeParse(raw);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const ip = await clientIp();
  const outcome = await login(parsed.data.email, parsed.data.password, ip);

  if (!outcome.ok) {
    if (outcome.reason === "locked") {
      return { errors: { form: "Compte temporairement verrouillé suite à de trop nombreuses tentatives. Réessayez dans 15 minutes." } };
    }
    if (outcome.reason === "rate_limited") {
      return { errors: { form: "Trop de tentatives. Veuillez patienter avant de réessayer." } };
    }
    return { errors: { form: "Identifiants invalides." } };
  }

  redirect("/admin");
}

export async function adminLogoutAction(): Promise<void> {
  await logout("current");
  redirect("/admin/login");
}

export async function resendInvitationAction(guestId: string): Promise<{ success: boolean; message: string }> {
  await requireAdmin();
  const guest = await db().query.guests.findFirst({ where: eq(schema.guests.id, guestId) });
  if (!guest) return { success: false, message: "Invité introuvable." };

  const outcome = await sendInvitationTo(guest.id, guest.email, guest.displayName);
  if (outcome === "sent") {
    return { success: true, message: `Invitation réexpédiée à ${guest.email}.` };
  }
  return { success: false, message: "Échec de l'envoi." };
}

export async function adminUpdateRsvpAction(
  guestId: string,
  status: "attending" | "declined",
  companions: number,
): Promise<{ success: boolean; message: string }> {
  await requireAdmin();
  const guest = await db().query.guests.findFirst({ where: eq(schema.guests.id, guestId) });
  if (!guest) return { success: false, message: "Invité introuvable." };

  const outcome = await submitRsvp(
    guest,
    { status, companions, message: "Modifié par l'administrateur" },
    { byAdmin: true },
  );

  if (outcome.status === "saved") {
    return { success: true, message: "Réponse mise à jour avec succès." };
  }
  return { success: false, message: "Impossible de modifier la réponse." };
}
