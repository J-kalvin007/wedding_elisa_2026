"use client";

import { useActionState, useRef, useEffect, useState } from "react";
import { requestInvitationAction, type InvitationActionState } from "@/app/(site)/actions";

const initial: InvitationActionState = {};

export function InvitationForm() {
  const [state, action, pending] = useActionState(requestInvitationAction, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const [startedAt, setStartedAt] = useState(0);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <form ref={formRef} action={action} className="mx-auto max-w-md space-y-5">
      <input type="hidden" name="startedAt" value={startedAt} />
      {/* Honeypot — invisible aux utilisateurs */}
      <div aria-hidden className="absolute -left-[9999px] opacity-0">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="field-label">Votre nom <span className="text-pierre/60">(facultatif)</span></label>
        <input id="name" name="name" type="text" className="field" placeholder="Prénom Nom" autoComplete="name" maxLength={80} />
      </div>

      <div>
        <label htmlFor="email" className="field-label">Votre adresse email</label>
        <input id="email" name="email" type="email" className="field" placeholder="exemple@email.com" autoComplete="email" required aria-invalid={!!state.errors?.email} />
        {state.errors?.email && <p className="field-error" role="alert">{state.errors.email}</p>}
      </div>

      {state.errors?.form && (
        <p className="text-[0.85rem] text-erreur" role="alert">{state.errors.form}</p>
      )}

      {state.success && state.message && (
        <div className="surface border-succes/30 bg-succes/5 p-4 text-[0.9rem] text-succes" role="status">
          <p className="font-medium">{state.message}</p>
          {state.downloadToken && (
            <a href={`/api/invitation/pdf?token=${state.downloadToken}`} className="link mt-2 inline-block text-ceremonie" target="_blank" rel="noopener noreferrer">
              Télécharger l'invitation (PDF)
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Envoi en cours…" : "Recevoir l'invitation"}
      </button>
    </form>
  );
}
