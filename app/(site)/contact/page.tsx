import type { Metadata } from "next";
import Image from "next/image";
import { getEventSettings } from "@/lib/server/content";
import { Rosette } from "@/components/brand/ornament";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const s = await getEventSettings();
  return (
    <div className="page-shell section">
      <p className="overline text-center">Nous contacter</p>
      <h1 className="display h-section mt-3 text-center">Contact</h1>
      <Rosette className="mx-auto mt-6 h-6 w-6 text-champagne" />

      {s.contacts.length > 0 && (
        <div className="mx-auto mt-12 grid max-w-2xl gap-6 sm:grid-cols-2">
          {s.contacts.map((c, i) => (
            <div key={i} className="surface p-6">
              <p className="overline">{c.role}</p>
              {c.name && <p className="mt-2 font-medium">{c.name}</p>}
              {c.phone && <p className="mt-1 text-[0.9rem] text-pierre">{c.phone}</p>}
              {c.email && <a href={`mailto:${c.email}`} className="link mt-1 block text-[0.9rem] text-ceremonie">{c.email}</a>}
            </div>
          ))}
        </div>
      )}

      {/* Dedication */}
      <div className="mx-auto mt-16 max-w-xl text-center">
        <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full">
          <Image src="/photos/couple-coeur-nb.jpg" alt="Couple" fill className="object-cover" sizes="192px" />
        </div>
        <h2 className="display mt-8 text-[1.6rem]">{s.dedication.title}</h2>
        <p className="lead mt-4">{s.dedication.text}</p>
        <p className="mt-4 text-[0.85rem] font-medium italic text-laiton">{s.dedication.signature}</p>
        {s.dedication.role && <p className="mt-1 text-[0.78rem] text-pierre">{s.dedication.role}</p>}
      </div>
    </div>
  );
}
