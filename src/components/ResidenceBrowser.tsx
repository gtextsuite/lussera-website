"use client";

import { useState } from "react";
import ResidenceCard from "./ResidenceCard";
import type { Residence } from "@/config/residences";

/** All residences, with area filters */
export default function ResidenceBrowser({ list }: { list: Residence[] }) {
  const areas = Array.from(new Set(list.map((r) => r.area)));
  const [area, setArea] = useState<string | null>(null);
  const shown = area ? list.filter((r) => r.area === area) : list;
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by area">
        <button type="button" className="chip" aria-pressed={area === null} onClick={() => setArea(null)}>
          All areas
        </button>
        {areas.map((a) => (
          <button key={a} type="button" className="chip" aria-pressed={area === a} onClick={() => setArea(a)}>
            {a}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} residences shown
      </p>
      <div className="res-grid">
        {shown.map((r) => (
          <ResidenceCard key={r.slug} residence={r} />
        ))}
      </div>
    </>
  );
}
