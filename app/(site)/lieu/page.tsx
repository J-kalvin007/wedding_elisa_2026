import type { Metadata } from "next";
import { getEventSettings } from "@/lib/server/content";
import { formatLongDate, formatTime, mapsSearchUrl } from "@/lib/format";

export const metadata: Metadata = { title: "Lieu de la cérémonie" };

export default async function LieuPage() {
  const s = await getEventSettings();
  const mapUrl = mapsSearchUrl(s);
  return (
    <div className="page-shell section">
      <p className="overline">Lieu de la cérémonie</p>
      <h1 className="display h-section mt-3">{s.venueName}</h1>
      <span className="rule mt-6" />
      <div className="mt-10 max-w-2xl space-y-6">
        <div className="surface p-8">
          <p className="text-[1.1rem] font-medium">{s.venueName}</p>
          {s.venueDirections && <p className="mt-2 text-pierre">{s.venueDirections}</p>}
          <p className="mt-2 font-medium text-laiton">{s.venueCity}</p>
          <p className="mt-4 text-pierre">
            <span className="font-medium text-nuit">{formatLongDate(s.date)}</span> à {formatTime(s.time)}
          </p>
          {mapUrl && (
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 inline-flex">
              Voir sur la carte
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
