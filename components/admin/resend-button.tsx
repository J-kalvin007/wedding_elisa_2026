"use client";

import { useState, useTransition } from "react";
import { resendInvitationAction } from "@/app/admin/actions";

export function ResendButton({ guestId, email }: { guestId: string; email: string }) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);

  function handleResend() {
    if (!confirm(`Renvoyer l'invitation à ${email} ?`)) return;
    startTransition(async () => {
      const res = await resendInvitationAction(guestId);
      setResult(res.message);
      setTimeout(() => setResult(null), 4000);
    });
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        disabled={isPending}
        onClick={handleResend}
        className="text-[0.75rem] font-medium text-ceremonie hover:underline disabled:opacity-50"
      >
        {isPending ? "Envoi…" : "Renvoyer"}
      </button>
      {result && <span className="text-[0.72rem] text-pierre font-mono">{result}</span>}
    </div>
  );
}
