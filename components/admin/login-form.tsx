"use client";

import { useActionState } from "react";
import { adminLoginAction, type AdminLoginState } from "@/app/admin/actions";

const initial: AdminLoginState = {};

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLoginAction, initial);

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="email" className="field-label">Adresse email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
          placeholder="admin@mariage.com"
          aria-invalid={!!state.errors?.email}
        />
        {state.errors?.email && <p className="field-error" role="alert">{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="password" className="field-label">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
          aria-invalid={!!state.errors?.password}
        />
        {state.errors?.password && <p className="field-error" role="alert">{state.errors.password}</p>}
      </div>

      {state.errors?.form && (
        <div className="surface border-erreur/30 bg-erreur/5 p-3 text-[0.85rem] text-erreur" role="alert">
          {state.errors.form}
        </div>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
