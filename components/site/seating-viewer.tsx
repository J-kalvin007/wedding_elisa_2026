"use client";

import type { TableView } from "@/lib/server/seating";

type Props = {
  tables: TableView[];
  seatingMode: "free" | "assigned" | "hidden";
  isExample: boolean;
};

export function SeatingViewer({ tables, seatingMode, isExample }: Props) {
  if (seatingMode === "hidden") {
    return (
      <div className="surface p-8 text-center text-pierre">
        <p>Le plan de table n'est pas encore accessible au public.</p>
      </div>
    );
  }

  const totalSeats = tables.reduce((acc, t) => acc + t.capacity, 0);
  const occupiedSeats = tables.reduce(
    (acc, t) => acc + t.seats.filter((s) => s.occupied).length,
    0
  );

  return (
    <div className="space-y-8">
      {isExample && (
        <div className="surface border-laiton/40 bg-laiton/5 p-4 text-center text-[0.88rem] text-laiton">
          <p className="font-medium">Plan indicatif</p>
          <p className="mt-0.5 text-pierre">
            La disposition des tables est présentée à titre d'exemple et pourra être affinée d'ici la cérémonie.
          </p>
        </div>
      )}

      {/* Résumé des places */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ligne pb-4 text-[0.88rem]">
        <div className="flex gap-6">
          <span>
            Total tables : <strong className="text-nuit">{tables.length}</strong>
          </span>
          <span>
            Places prévues : <strong className="text-nuit">{totalSeats}</strong>
          </span>
          <span>
            Places occupées : <strong className="text-nuit">{occupiedSeats}</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[0.8rem] text-pierre">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full border border-ligne bg-porcelaine" />
            Disponible
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full bg-ceremonie" />
            Occupée
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full bg-laiton" />
            Ma place
          </span>
        </div>
      </div>

      {/* Grille des tables */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {tables.map((table) => {
          const mySeatsInTable = table.seats.filter((s) => s.mine).length;
          const occupiedCount = table.seats.filter((s) => s.occupied).length;

          return (
            <div
              key={table.id}
              className={`surface p-6 transition-shadow hover:shadow-sm ${
                mySeatsInTable > 0 ? "border-laiton ring-1 ring-laiton" : ""
              }`}
            >
              <div className="flex items-center justify-between border-b border-ligne/60 pb-3">
                <h3 className="font-medium text-nuit">{table.label}</h3>
                <span className="text-[0.78rem] text-pierre">
                  {occupiedCount} / {table.capacity} places
                </span>
              </div>

              {mySeatsInTable > 0 && (
                <p className="mt-2 text-[0.78rem] font-medium text-laiton">
                  ★ Vous êtes à cette table
                </p>
              )}

              {/* Sièges */}
              <div className="mt-4 flex flex-wrap gap-2">
                {table.seats.map((seat) => (
                  <span
                    key={seat.id}
                    title={`Place ${seat.number}${seat.mine ? " (Votre place)" : seat.occupied ? " (Occupée)" : " (Libre)"}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-[0.75rem] font-medium transition-colors ${
                      seat.mine
                        ? "bg-laiton text-ivoire ring-2 ring-laiton/30"
                        : seat.occupied
                        ? "bg-ceremonie text-ivoire"
                        : "border border-ligne bg-porcelaine text-pierre hover:border-nuit/40"
                    }`}
                  >
                    {seat.number}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
