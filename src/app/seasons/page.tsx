import type { Metadata } from "next";
import Link from "next/link";
import { opportunities, seasons } from "@/data/opportunities";
import { MONTHS } from "@/lib/liwa";
import { Card, Eyebrow, SeasonBadge } from "@/components/ui";
import { OppIcon } from "@/components/OppIcon";
import { MonthPicker } from "./MonthPicker";

export const metadata: Metadata = { title: "Season calendar" };

export default function SeasonsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <Eyebrow>Season calendar</Eyebrow>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">A reason to visit Al Dhafra every month</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          LIWA 365 plans opportunities around the seasons and occasions of the year, so the region does not depend on one
          festival. Pick a month to see what is open.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <MonthPicker />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <h2 className="text-xl font-extrabold tracking-tight">Seasons and occasions</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s) => {
            const count = opportunities.filter((o) => o.seasons.includes(s.id)).length;
            return (
              <Card key={s.id} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <SeasonBadge id={s.id} />
                  <span className="tabular text-xs font-bold text-muted">{count} opportunities</span>
                </div>
                <p className="mt-3 text-sm font-extrabold text-ink">{s.window}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.note}</p>
              </Card>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">
          Ramadan and Eid dates follow the lunar calendar and are approximate. Festival months follow recent editions and may
          change.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <h2 className="text-xl font-extrabold tracking-tight">The year at a glance</h2>
        <Card className="relative mt-4 overflow-x-auto p-4 sm:p-5">
          <table className="w-full min-w-[720px] border-separate border-spacing-y-1.5 text-left">
            <thead>
              <tr>
                <th scope="col" className="w-56 pb-2 text-xs font-bold uppercase tracking-wider text-muted">
                  Opportunity
                </th>
                {MONTHS.map((m) => (
                  <th key={m} scope="col" className="pb-2 text-center text-[11px] font-bold uppercase text-muted">
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {opportunities.map((o) => (
                <tr key={o.id}>
                  <th scope="row" className="pr-3 font-normal">
                    <Link href={`/opportunities/${o.id}`} className="flex items-center gap-2 text-sm font-bold text-ink hover:text-sea">
                      <span
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                        style={{ backgroundImage: `linear-gradient(135deg, ${o.gradient[0]}, ${o.gradient[1]})` }}
                      >
                        <OppIcon name={o.icon} className="h-4 w-4" />
                      </span>
                      <span className="truncate">{o.title}</span>
                    </Link>
                  </th>
                  {MONTHS.map((m, i) => {
                    const on = o.activeMonths.includes(i + 1);
                    return (
                      <td key={m} className="px-0.5">
                        <div
                          className={`h-6 rounded-md ${on ? "bg-gradient-to-r from-sea to-teal" : "bg-sand-100"}`}
                          title={on ? `${o.title}: open in ${m}` : undefined}
                        />
                        <span className="sr-only">{on ? "Open" : "Closed"}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>
    </>
  );
}
