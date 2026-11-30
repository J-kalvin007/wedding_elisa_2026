"use client";

import { useActionState } from "react";
import { submitRsvpAction, type RsvpActionState } from "@/app/(site)/actions";

const initial: RsvpActionState = {};

type Props = {
  currentStatus?: "attending" | "declined" | null;
  currentCompanions?: number;
  currentMessage?: string | null;
  maxCompanions: number;
};

export function RsvpForm({ currentStatus, currentCompanions = 0, currentMessage, maxCompanions }: Props) {
  const [state, action, pending] = useActionState(submitRsvpAction, initial);

  return (
    <form action={action} className="space-y-6">
      <fieldset>
        <legend className="field-label">Votre réponse</legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value="attending"
              defaultChecked={currentStatus === "attending" || !currentStatus}
              className="accent-ceremonie"
              required
            />
            <span className="text-[0.95rem]">Je serai présent·e</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value="declined"
              defaultChecked={currentStatus === "declined"}
              className="accent-ceremonie"
            />
            <span className="text-[0.95rem]">Je ne pourrai pas venir</span>
          </label>
        </div>
        {state.errors?.status && <p className="field-error" role="alert">{state.errors.status}</p>}
      </fieldset>

      <div>
        <label htmlFor="companions" className="field-label">Nombre d'accompagnants</label>
        <select id="companions" name="companions" className="field" defaultValue={currentCompanions}>
          {Array.from({ length: maxCompanions + 1 }, (_, i) => (
            <option key={i} value={i}>
              {i === 0 ? "Aucun accompagnant (je viens seul·e)" : `${i} accompagnant${i > 1 ? "s" : ""}`}
            </option>
          ))}
        </select>
        <p className="field-hint">Maximum {maxCompanions} accompagnant{maxCompanions > 1 ? "s" : ""}</p>
        {state.errors?.companions && <p className="field-error" role="alert">{state.errors.companions}</p>}
      </div>

      <div>
        <label htmlFor="message" className="field-label">Message aux mariés <span className="text-pierre/60">(facultatif)</span></label>
        <textarea
          id="message"
          name="message"
          className="field min-h-[6rem] resize-y"
          maxLength={500}
          defaultValue={currentMessage ?? ""}
          placeholder="Un mot, un vœu ou une précision pour les mariés…"
        />
      </div>

      {state.errors?.form && (
        <p className="text-[0.85rem] text-erreur" role="alert">{state.errors.form}</p>
      )}

      {state.success && state.message && (
        <div className="surface border-succes/30 bg-succes/5 p-4 text-[0.9rem] text-succes" role="status">
          <p className="font-medium">{state.message}</p>
        </div>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Enregistrement en cours…" : currentStatus ? "Mettre à jour ma réponse" : "Confirmer ma présence"}
      </button>
    </form>
  );
}
