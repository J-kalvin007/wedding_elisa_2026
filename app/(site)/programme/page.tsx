import type { Metadata } from "next";
import { getProgram } from "@/lib/server/content";
import { formatLongDate, formatTime } from "@/lib/format";
import { Rosette } from "@/components/brand/ornament";

export const metadata: Metadata = { title: "Programme" };

export default async function ProgrammePage() {
  const items = await getProgram();
  // Group items by day
  const days = new Map<string, typeof items>();
  for (const item of items) {
    const list = days.get(item.day) ?? [];
    list.push(item);
    days.set(item.day, list);
  }
  return (
    <div className="page-shell section">
      <p className="overline text-center">Célébrations</p>
      <h1 className="display h-section mt-3 text-center">Programme</h1>
      <Rosette className="mx-auto mt-6 h-6 w-6 text-champagne" />
      <div className="mx-auto mt-12 max-w-2xl space-y-12">
        {[...days.entries()].map(([day, dayItems]) => (
          <div key={day} className="reveal">
            <p className="overline">{formatLongDate(day)}</p>
            <div className="mt-4 space-y-6">
              {dayItems.map((item) => (
                <article key={item.id} className="surface p-6">
                  <div className="flex items-baseline gap-3">
                    {item.time && (
                      <span className="text-[0.85rem] font-medium text-laiton">
                        {item.timePrefix ? `${item.timePrefix} ` : ""}{formatTime(item.time)}
                      </span>
                    )}
                    <h3 className="text-[1.05rem] font-medium">{item.title}</h3>
                  </div>
                  {item.location && <p className="mt-2 text-[0.9rem] text-pierre">{item.location}</p>}
                  {item.note && <p className="mt-1 text-[0.82rem] italic text-pierre/80">{item.note}</p>}
                  {item.description && <p className="prose-body mt-3">{item.description}</p>}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
