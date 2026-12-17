"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { categories, opportunities, seasons, type Category, type SeasonId } from "@/data/opportunities";
import { Chip } from "@/components/ui";
import { OpportunityCard } from "@/components/OpportunityCard";

type Sort = "fit" | "cost" | "profit";

export function OpportunitiesClient() {
  const [season, setSeason] = useState<SeasonId | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("fit");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    const filtered = opportunities.filter(
      (o) =>
        (season === "all" || o.seasons.includes(season)) &&
        (category === "all" || o.category === category) &&
        (!query ||
          [o.title, o.tagline, o.location, o.inspiration.where, o.inspiration.idea, o.category]
            .join(" ")
            .toLowerCase()
            .includes(query)),
    );
    const profit = (o: (typeof opportunities)[number]) => (o.monthlyRevenueAED - o.monthlyCostAED) * o.activeMonths.length;
    return [...filtered].sort((a, b) =>
      sort === "fit" ? b.demand.score - a.demand.score : sort === "cost" ? a.startupCostAED - b.startupCostAED : profit(b) - profit(a),
    );
  }, [season, category, q, sort]);

  const reset = () => {
    setSeason("all");
    setCategory("all");
    setQ("");
  };

  return (
    <div className="mt-8">
      <div className="space-y-3 rounded-2xl border border-sand-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search opportunities</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by idea, place or country of inspiration"
              className="w-full rounded-xl border border-sand-200 bg-sand-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-xl border border-sand-200 bg-sand-50 px-3 py-2.5 text-sm font-bold text-ink outline-none focus:border-teal"
            >
              <option value="fit">Best demand fit</option>
              <option value="cost">Lowest start-up cost</option>
              <option value="profit">Highest profit / year</option>
            </select>
          </label>
        </div>
        <div className="scroll-row -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <Chip active={season === "all"} onClick={() => setSeason("all")}>All seasons</Chip>
          {seasons.map((s) => (
            <Chip key={s.id} active={season === s.id} onClick={() => setSeason(s.id)}>
              {s.name}
            </Chip>
          ))}
        </div>
        <div className="scroll-row -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <Chip active={category === "all"} onClick={() => setCategory("all")}>All types</Chip>
          {categories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <p className="font-semibold text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? "opportunity" : "opportunities"}
        </p>
        {(season !== "all" || category !== "all" || q) && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-bold text-sea hover:text-teal">
            <X className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {list.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((o) => (
            <OpportunityCard key={o.id} o={o} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-sand-300 bg-white p-10 text-center">
          <p className="font-extrabold">No opportunity matches these filters yet.</p>
          <p className="mt-1 text-sm text-muted">Clear the filters, or ask the AI Studio to create one.</p>
        </div>
      )}
    </div>
  );
}
