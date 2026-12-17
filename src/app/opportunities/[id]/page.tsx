import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  Radar,
  Rocket,
  Sparkles,
  Ticket,
  Users,
  Wrench,
} from "lucide-react";
import { opportunities } from "@/data/opportunities";
import { finance, formatAED, formatNumber, getOpportunity, getSeason } from "@/lib/liwa";
import { Card, Eyebrow, MonthStrip, ScoreBadge, SeasonBadge, SimTag } from "@/components/ui";
import { OppIcon } from "@/components/OppIcon";
import { OpportunityCard } from "@/components/OpportunityCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return opportunities.map((o) => ({ id: o.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const o = getOpportunity(id);
  return { title: o ? o.title : "Opportunity", description: o?.tagline };
}

function Row({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-sand-100 py-2.5 last:border-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={`tabular text-sm font-extrabold ${tone ?? "text-ink"}`}>{value}</dd>
    </div>
  );
}

export default async function OpportunityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const o = getOpportunity(id);
  if (!o) notFound();
  const f = finance(o);
  const related = opportunities.filter((x) => x.id !== o.id && x.seasons.some((s) => o.seasons.includes(s))).slice(0, 3);

  return (
    <>
      <section
        className="relative overflow-hidden text-white"
        style={{ backgroundImage: `linear-gradient(135deg, #0a1a28 0%, ${o.gradient[0]} 55%, ${o.gradient[1]} 100%)` }}
      >
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <Link href="/opportunities" className="inline-flex items-center gap-1 text-sm font-bold text-sand-200/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All opportunities
          </Link>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <OppIcon name={o.icon} className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-bold uppercase tracking-wider">{o.category}</span>
                <ScoreBadge score={o.demand.score} />
              </div>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{o.title}</h1>
              <p className="mt-2 text-lg text-sand-100/90">{o.tagline}</p>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-sand-200/85">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {o.location}
              </p>
            </div>
            <Link
              href={`/opportunities/${o.id}/launch`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-sea-2"
            >
              <Rocket className="h-4 w-4" aria-hidden="true" /> Adopt this opportunity
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          {/* AI transformation */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <Eyebrow>How the AI designed it</Eyebrow>
              <Sparkles className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>
            <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-xl bg-sand-50 p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" /> Global idea
                </p>
                <p className="mt-1 font-extrabold">{o.inspiration.idea}</p>
                <p className="text-sm text-muted">{o.inspiration.where}</p>
              </div>
              <div className="flex items-center justify-center text-teal">
                <ArrowRight className="h-6 w-6 rotate-90 sm:rotate-0" aria-hidden="true" />
              </div>
              <div className="rounded-xl bg-teal-soft p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sea">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Made in Al Dhafra
                </p>
                <p className="mt-1 font-extrabold">{o.title}</p>
                <p className="text-sm text-sea">{o.location}</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-ink">{o.localTwist}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{o.description}</p>
          </Card>

          {/* Season */}
          <Card className="p-5 sm:p-6">
            <Eyebrow>Season window</Eyebrow>
            <div className="mt-3 flex flex-wrap gap-2">
              {o.seasons.map((s) => (
                <SeasonBadge key={s} id={s} />
              ))}
            </div>
            <div className="mt-4">
              <MonthStrip active={o.activeMonths} />
            </div>
            <ul className="mt-4 space-y-2">
              {o.seasons.map((s) => {
                const season = getSeason(s);
                return (
                  <li key={s} className="text-sm leading-relaxed text-muted">
                    <span className="font-bold text-ink">{season.name}</span> ({season.window}): {season.note}
                  </li>
                );
              })}
            </ul>
          </Card>

          {/* People & skills */}
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="p-5 sm:p-6">
              <p className="flex items-center gap-2 font-extrabold">
                <Users className="h-5 w-5 text-sea" aria-hidden="true" /> Who it is for
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {o.forWhom.map((w) => (
                  <li key={w} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-palm" aria-hidden="true" /> {w}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-5 sm:p-6">
              <p className="flex items-center gap-2 font-extrabold">
                <Wrench className="h-5 w-5 text-sea" aria-hidden="true" /> Skills needed
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {o.skills.map((s) => (
                  <li key={s} className="rounded-full border border-sand-200 bg-sand-50 px-3 py-1 text-xs font-bold text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Steps */}
          <Card className="p-5 sm:p-6">
            <Eyebrow>Launch plan</Eyebrow>
            <ol className="mt-4 space-y-3">
              {o.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="tabular inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-xs font-bold text-teal-soft">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm font-semibold text-ink">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 border-t border-sand-100 pt-4">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Building2 className="h-4 w-4 text-sea" aria-hidden="true" /> Potential supporters
              </p>
              <p className="mt-1 text-sm text-muted">{o.supporters.join(" · ")}</p>
              <p className="mt-1 text-xs text-sand-500">Potential, not confirmed partners.</p>
            </div>
          </Card>
        </div>

        {/* Side */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="font-extrabold">Business case</p>
              <SimTag />
            </div>
            <dl className="mt-2">
              <Row label="Start-up cost" value={formatAED(o.startupCostAED)} />
              <Row label="Active months / year" value={String(f.months)} />
              <Row label="Revenue per active month" value={formatAED(o.monthlyRevenueAED)} />
              <Row label="Running cost per active month" value={formatAED(o.monthlyCostAED)} />
              <Row label="Profit per year" value={formatAED(f.annualProfit)} tone="text-palm" />
              <Row label="Profit margin" value={`${f.margin}%`} />
              <Row label="Pays back in" value={`${f.breakEvenActiveMonths} active months`} />
            </dl>
          </Card>
          <Card className="p-5 sm:p-6">
            <p className="flex items-center gap-2 font-extrabold">
              <Ticket className="h-5 w-5 text-sea" aria-hidden="true" /> What visitors buy
            </p>
            <p className="mt-2 text-sm text-ink">{o.offer.item}</p>
            <p className="tabular text-2xl font-extrabold text-ink">
              AED {o.offer.priceAED} <span className="text-sm font-semibold text-muted">{o.offer.unit}</span>
            </p>
          </Card>
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-extrabold">
                <Radar className="h-5 w-5 text-sea" aria-hidden="true" /> Demand signals
              </p>
              <SimTag />
            </div>
            <p className="tabular mt-2 text-2xl font-extrabold">{formatNumber(o.demand.visitorsReached)}</p>
            <p className="text-xs text-muted">Visitors the project can reach per year</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {o.demand.signals.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </Card>
          <Link
            href={`/opportunities/${o.id}/launch`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-bold text-white hover:bg-navy-2"
          >
            <Rocket className="h-4 w-4" aria-hidden="true" /> Adopt and launch
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
          <h2 className="text-xl font-extrabold tracking-tight">More in the same season</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <OpportunityCard key={r.id} o={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
