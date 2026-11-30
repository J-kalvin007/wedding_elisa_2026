"use server";

import { invitationRequestSchema, rsvpSchema, fieldErrors, type FieldErrors } from "@/lib/validation/forms";
import { requestInvitation, submitRsvp, getRsvp } from "@/lib/server/guests";
import { currentGuest } from "@/lib/server/guest-session";
import { clientIp } from "@/lib/server/request";

const MIN_FORM_DURATION_MS = 1500;

export type InvitationActionState = {
  success?: boolean;
  errors?: FieldErrors;
  message?: string;
  downloadToken?: string;
};

export async function requestInvitationAction(
  _prev: InvitationActionState,
  formData: FormData,
): Promise<InvitationActionState> {
  const raw = Object.fromEntries(formData);
  const parsed = invitationRequestSchema.safeParse(raw);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (parsed.data.website) return { success: true, message: "Votre demande a été prise en compte." };

  if (parsed.data.startedAt > 0) {
    const elapsed = Date.now() - parsed.data.startedAt;
    if (elapsed < MIN_FORM_DURATION_MS) return { success: true, message: "Votre demande a été prise en compte." };
  }

  const ip = await clientIp();
  const result = await requestInvitation({ email: parsed.data.email, name: parsed.data.name, ip });
  switch (result.status) {
    case "sent":
    case "recently_sent":
      return { success: true, message: "Votre invitation a été envoyée ! Vérifiez votre boîte email.", downloadToken: result.downloadToken };
    case "rate_limited":
      return { errors: { form: "Trop de demandes. Veuillez réessayer dans quelques minutes." } };
    case "failed":
      return { errors: { form: "L'envoi a échoué. Veuillez réessayer ou nous contacter." } };
  }
}

export type RsvpActionState = {
  success?: boolean;
  errors?: FieldErrors;
  message?: string;
};

export async function submitRsvpAction(
  _prev: RsvpActionState,
  formData: FormData,
): Promise<RsvpActionState> {
  const guest = await currentGuest();
  if (!guest) return { errors: { form: "Votre session a expiré. Utilisez le lien reçu par email." } };

  const raw = Object.fromEntries(formData);
  const parsed = rsvpSchema.safeParse(raw);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const result = await submitRsvp(guest, parsed.data);
  switch (result.status) {
    case "saved":
      return {
        success: true,
        message: parsed.data.status === "attending"
          ? "Votre présence est confirmée ! Un email de confirmation vous a été envoyé."
          : "Votre réponse a bien été enregistrée. Merci.",
      };
    case "too_many_companions":
      return { errors: { companions: `Maximum ${result.max} accompagnant${result.max > 1 ? "s" : ""} autorisé${result.max > 1 ? "s" : ""}.` } };
    case "closed":
      return { errors: { form: "Les réponses sont actuellement fermées." } };
  }
}
