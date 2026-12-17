import Link from "next/link";
import { ArrowRight, Globe, MapPin } from "lucide-react";
import type { Opportunity } from "@/data/opportunities";
import { finance, formatAED } from "@/lib/liwa";
import { OppIcon } from "./OppIcon";
import { MonthStrip, ScoreBadge, SeasonBadge } from "./ui";

export function OpportunityCard({ o, highlightMonth }: { o: Opportunity; highlightMonth?: number }) {
  const f = finance(o);
  return (
    <Link
      href={`/opportunities/${o.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_1px_2px_rgba(10,26,40,0.04)] transition hover:-translate-y-0.5 hover:border-sand-300 hover:shadow-lg hover:shadow-ink/5"
    >
      <div
        className="relative flex h-28 items-end justify-between p-4 text-white"
        style={{ backgroundImage: `linear-gradient(135deg, ${o.gradient[0]}, ${o.gradient[1]})` }}
      >
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
          <OppIcon name={o.icon} className="h-6 w-6" />
        </span>
        <span className="relative rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
          {o.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {o.seasons.slice(0, 3).map((s) => (
            <SeasonBadge key={s} id={s} />
          ))}
        </div>
        <h3 className="mt-3 text-lg font-extrabold leading-tight tracking-tight text-ink">{o.title}</h3>
        <p className="mt-1 text-sm text-muted">{o.tagline}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-sand-700">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {o.location}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-sand-700">
          <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Inspired by {o.inspiration.where}
        </p>
        <div className="mt-4">
          <MonthStrip active={o.activeMonths} highlight={highlightMonth} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-sand-50 p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Start-up</p>
            <p className="tabular font-extrabold text-ink">{formatAED(o.startupCostAED)}</p>
          </div>
          <div className="rounded-xl bg-sand-50 p-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Profit / year</p>
            <p className="tabular font-extrabold text-palm">{formatAED(f.annualProfit)}</p>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <ScoreBadge score={o.demand.score} />
          <span className="inline-flex items-center gap-1 text-xs font-bold text-sea group-hover:text-teal">
            View <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
