import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  CalendarDays,
  Coins,
  Database,
  Flag,
  GraduationCap,
  Handshake,
  Home,
  Megaphone,
  Percent,
  Plane,
  Rocket,
  Sparkles,
  Store,
  Target,
  Users,
} from "lucide-react";
import { finance, formatAED, totals } from "@/lib/liwa";
import { opportunities } from "@/data/opportunities";
import { Card, Eyebrow, KpiTile, SimTag } from "@/components/ui";

export const metadata: Metadata = { title: "Impact" };

const beneficiaries = [
  {
    icon: GraduationCap,
    who: "Al Dhafra youth",
    gain: "Own a project with a ready plan, brand and booking page, instead of waiting for seasonal jobs.",
    proof: "Number of youth-owned ventures launched and still active after 12 months.",
  },
  {
    icon: Home,
    who: "Families, farms and local producers",
    gain: "New buyers for dates, crafts and home products, during the festival and online after it.",
    proof: "Share of sales made after the visitor has left the region.",
  },
  {
    icon: Plane,
    who: "Visitors and tourists",
    gain: "Authentic local experiences across the whole region and the whole year, easy to find and book.",
    proof: "Returning visitors: bookings from people who visited a previous season.",
  },
  {
    icon: Building2,
    who: "The region",
    gain: "Tourism spread across 12 months and value that stays in Al Dhafra.",
    proof: "Months per year with active bookings, and spend kept by local businesses.",
  },
];

const revenue = [
  { icon: Percent, title: "Booking commission", text: "A small commission on each booking and online sale (proposed 8%)." },
  { icon: Sparkles, title: "Founder tools", text: "Optional paid tools: advanced brand kits, marketing campaigns, analytics." },
  { icon: Handshake, title: "Seasonal programmes", text: "Sponsored season launches with public entities and companies." },
  { icon: Megaphone, title: "Featured listings", text: "Visibility packages during festival weeks." },
];

const roadmap = [
  { icon: Flag, when: "Dec 2026", title: "MVP", text: "Catalogue, AI Studio, brand kit, booking demo and season calendar (this site)." },
  { icon: Users, when: "Q1 2027", title: "First cohort", text: "10 youth founders from Liwa and Madinat Zayed, mentoring and permits." },
  { icon: Store, when: "Jul 2027", title: "Pilot season", text: "Live bookings and online sales around the Liwa Date Festival." },
  { icon: CalendarDays, when: "2027 – 2028", title: "All seasons", text: "Winter, Ramadan, Eid and festival cycles across Al Dhafra." },
];

export default function ImpactPage() {
  const avgStartup = Math.round(totals.startup / opportunities.length);
  const avgProfit = Math.round(opportunities.reduce((s, o) => s + finance(o).annualProfit, 0) / opportunities.length);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-navy to-sea text-white">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Eyebrow light>Impact</Eyebrow>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            From visitors to opportunities
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-sand-200/85">
            Who benefits in Al Dhafra, what they gain, and how we will prove that the idea works.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {beneficiaries.map((b) => (
            <Card key={b.who} className="p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-teal-soft">
                  <b.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-extrabold">{b.who}</h2>
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-teal">What they gain</p>
              <p className="mt-1 text-sm leading-relaxed text-ink">{b.gain}</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-sand-700">How we measure it</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{b.proof}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <Eyebrow>Pilot targets</Eyebrow>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">What success looks like in year one</h2>
            </div>
            <SimTag label="Targets, simulated" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <KpiTile icon={Rocket} tone="sea" label="Youth ventures" value="20" sub="Launched in the first year" simulated />
            <KpiTile icon={Target} tone="palm" label="Bookings and orders" value="5,000" sub="Across all seasons" simulated />
            <KpiTile icon={Users} tone="night" label="Returning visitors" value="30%" sub="Book again in another season" simulated />
            <KpiTile icon={Coins} tone="amber" label="Kept in the region" value={formatAED(1_800_000)} sub="Spend going to local ventures" simulated />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="p-5 sm:p-6">
              <p className="text-sm font-extrabold">Average opportunity in the catalogue</p>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-sand-50 p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Start-up cost</dt>
                  <dd className="tabular text-xl font-extrabold">{formatAED(avgStartup)}</dd>
                </div>
                <div className="rounded-xl bg-palm-soft p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-palm">Profit / year</dt>
                  <dd className="tabular text-xl font-extrabold text-palm">{formatAED(avgProfit)}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-muted">Simulated averages across {opportunities.length} catalogue opportunities.</p>
            </Card>
            <Card className="p-5 sm:p-6">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Database className="h-4 w-4 text-sea" aria-hidden="true" /> Real vs simulated in this MVP
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <span className="font-bold text-ink">Real:</span> places in Al Dhafra, the season calendar, the Liwa Date
                  Festival, Al Dhafra Festival and Liwa Festival, and the heritage elements (Al Sadu, falconry, camels, dates).
                </li>
                <li>
                  <span className="font-bold text-ink">Simulated:</span> visitor numbers, costs, prices, revenue, demand scores
                  and pilot targets.
                </li>
                <li>
                  <span className="font-bold text-ink">AI:</span> the studio and brand kit run on rules and templates offline. The
                  production version uses a language model with live market data.
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Eyebrow>Business model</Eyebrow>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">How LIWA 365 sustains itself</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {revenue.map((r) => (
            <Card key={r.title} className="p-5">
              <r.icon className="h-6 w-6 text-sea" aria-hidden="true" />
              <p className="mt-3 font-extrabold">{r.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{r.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <Eyebrow>Roadmap</Eyebrow>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">From MVP to every season</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <li key={r.title} className="rounded-2xl border border-sand-200 bg-sand-50 p-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-teal-soft">
                    <r.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="tabular text-xs font-bold text-sand-500">0{i + 1}</span>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-teal">{r.when}</p>
                <p className="mt-1 font-extrabold">{r.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{r.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/opportunities" className="rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-sea-2">
              Explore opportunities
            </Link>
            <Link
              href="/studio"
              className="rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-bold text-ink hover:border-sand-300"
            >
              Try the AI Studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
