"use client";

import { useState } from "react";
import { opportunities, seasons } from "@/data/opportunities";
import { MONTHS } from "@/lib/liwa";
import { useCurrentMonth } from "@/lib/store";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SeasonBadge } from "@/components/ui";

export function MonthPicker() {
  const now = useCurrentMonth();
  const [picked, setPicked] = useState<number | null>(null);
  const month = picked ?? (now || 12);
  const live = opportunities
    .filter((o) => o.activeMonths.includes(month))
    .sort((a, b) => b.demand.score - a.demand.score);
  const inSeason = seasons.filter((s) => s.months.includes(month));

  return (
    <div>
      <div className="scroll-row -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Choose a month">
        {MONTHS.map((m, i) => {
          const active = month === i + 1;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setPicked(i + 1)}
              aria-pressed={active}
              className={`min-w-14 rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                active ? "border-navy bg-navy text-white" : "border-sand-200 bg-white text-ink hover:border-sand-300"
              }`}
            >
              {m}
              {now === i + 1 && <span className="block text-[9px] font-bold uppercase tracking-wider opacity-70">Now</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <p className="text-lg font-extrabold">
          {live.length} open in {MONTHS[month - 1]}
        </p>
        {inSeason.map((s) => (
          <SeasonBadge key={s.id} id={s.id} />
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {live.map((o) => (
          <OpportunityCard key={o.id} o={o} highlightMonth={month} />
        ))}
      </div>
    </div>
  );
}
