import type { Metadata } from "next";
import { PALETTE } from "@/lib/content/brand";

export const metadata: Metadata = { title: "Couleurs" };

export default function CouleursPage() {
  return (
    <div className="page-shell section">
      <p className="overline text-center">Identité visuelle</p>
      <h1 className="display h-section mt-3 text-center">Palette de couleurs</h1>
      <span className="rule mx-auto mt-6" />
      <p className="lead mx-auto mt-6 max-w-xl text-center">Les couleurs choisies pour notre mariage, inspirées de la mandorle et de l'élégance de la cérémonie.</p>
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PALETTE.map((c) => (
          <div key={c.token} className="surface overflow-hidden reveal">
            <div className="h-24" style={{ background: c.hex }} />
            <div className="p-4">
              <p className="text-[0.85rem] font-medium">{c.name}</p>
              <p className="mt-1 font-mono text-[0.78rem] text-pierre">{c.hex}</p>
              <p className="mt-1 text-[0.72rem] text-pierre">{c.rgb}</p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-pierre">{c.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
