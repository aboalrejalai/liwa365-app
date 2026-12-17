"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { opportunities, seasons } from "@/data/opportunities";
import { MONTHS, finance, formatAED, totals } from "@/lib/liwa";
import { useCurrentMonth } from "@/lib/store";
import { OppIcon } from "./OppIcon";
import { SimTag } from "./ui";

/** Hero widget: what is open in Al Dhafra this month. Falls back to December while rendering on the server. */
export function SeasonNow() {
  const clientMonth = useCurrentMonth();
  const month = clientMonth || 12;
  const live = opportunities.filter((o) => o.activeMonths.includes(month)).sort((a, b) => b.demand.score - a.demand.score);
  const inSeason = seasons.filter((s) => s.months.includes(month));
  const top = live.slice(0, 3);
  const yearProfit = top.reduce((s, o) => s + finance(o).annualProfit, 0);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-teal-soft/80">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Open this month · {MONTHS[month - 1]}
          </p>
          <p className="mt-1 text-lg font-extrabold">{live.length} opportunities in season</p>
        </div>
        <div className="flex flex-wrap justify-end gap-1">
          {inSeason.map((s) => (
            <span key={s.id} className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-sand-100">
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-4 space-y-2.5">
        {top.map((o) => (
          <li key={o.id}>
            <Link
              href={`/opportunities/${o.id}`}
              className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundImage: `linear-gradient(135deg, ${o.gradient[0]}, ${o.gradient[1]})` }}
              >
                <OppIcon name={o.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold">{o.title}</span>
                <span className="block truncate text-xs text-sand-200/75">{o.location}</span>
              </span>
              <span className="tabular shrink-0 text-right text-xs font-bold text-teal-soft">{o.demand.score}% fit</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-palm/20 p-3 ring-1 ring-palm/40">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#b9e2c2]">Profit / year, top 3</p>
          <p className="tabular mt-1 text-xl font-extrabold">{formatAED(yearProfit)}</p>
        </div>
        <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-sand-200/70">Months with openings</p>
          <p className="tabular mt-1 text-xl font-extrabold">{totals.monthsCovered} / 12</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <SimTag />
        <Link href="/seasons" className="inline-flex items-center gap-1 text-xs font-bold text-teal-soft hover:text-white">
          See the year <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
