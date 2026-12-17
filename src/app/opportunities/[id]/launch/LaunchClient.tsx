"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Palette,
  RefreshCw,
  Rocket,
  Sparkles,
  Store,
  UserRound,
} from "lucide-react";
import type { Opportunity } from "@/data/opportunities";
import { generateBrand, type Vibe } from "@/lib/generators";
import { finance, formatAED } from "@/lib/liwa";
import { saveVenture, useCustomConcept, type Venture } from "@/lib/store";
import { Card, SimTag } from "@/components/ui";
import { BrandMark, Storefront } from "@/components/Storefront";

const STEPS = [
  { label: "You", icon: UserRound },
  { label: "Brand", icon: Palette },
  { label: "Plan", icon: ClipboardList },
  { label: "Go live", icon: Store },
];

const vibes: { id: Vibe; label: string; text: string }[] = [
  { id: "heritage", label: "Heritage", text: "Warm, traditional, rooted in local names" },
  { id: "modern", label: "Modern", text: "Clean, confident, minimal" },
  { id: "playful", label: "Playful", text: "Friendly, bright, made for families" },
];

export function LaunchClient({ opportunity, custom = false }: { opportunity?: Opportunity; custom?: boolean }) {
  const stored = useCustomConcept();
  const o = custom ? stored : (opportunity ?? null);

  if (!o) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <Sparkles className="mx-auto h-8 w-8 text-teal" aria-hidden="true" />
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight">No AI concept yet</h1>
        <p className="mt-2 text-muted">Create a concept in the AI Studio first, then launch it from there.</p>
        <Link href="/studio" className="mt-6 inline-flex rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-sea-2">
          Open the AI Studio
        </Link>
      </section>
    );
  }
  return <Wizard key={o.id + o.title} o={o} custom={custom} />;
}

function Wizard({ o, custom }: { o: Opportunity; custom: boolean }) {
  const [step, setStep] = useState(0);
  const [owner, setOwner] = useState("");
  const [team, setTeam] = useState(2);
  const [vibe, setVibe] = useState<Vibe>("heritage");
  const [nameIdx, setNameIdx] = useState(0);
  const [taglineEdit, setTaglineEdit] = useState<string | null>(null);
  const [price, setPrice] = useState(o.offer.priceAED);
  const [checks, setChecks] = useState<boolean[]>(() => o.steps.map(() => false));
  const [venture, setVenture] = useState<Venture | null>(null);

  const brand = useMemo(() => generateBrand(o, owner || "Founder", vibe), [o, owner, vibe]);
  const brandName = brand.names[nameIdx] ?? brand.names[0];
  const tagline = taglineEdit ?? brand.tagline;

  // Simple simulated price response: higher price, fewer customers.
  const forecast = useMemo(() => {
    const ratio = price / o.offer.priceAED;
    const demandFactor = Math.pow(1 / ratio, 0.6);
    const monthlyRevenue = Math.round(o.monthlyRevenueAED * ratio * demandFactor);
    const monthlyCost = Math.round(o.monthlyCostAED * (0.6 + 0.4 * demandFactor));
    return finance({ ...o, monthlyRevenueAED: monthlyRevenue, monthlyCostAED: monthlyCost });
  }, [price, o]);

  const canNext = step === 0 ? owner.trim().length > 1 : step === 2 ? price > 0 : true;

  const cycleVibe = () => {
    const i = vibes.findIndex((v) => v.id === vibe);
    setVibe(vibes[(i + 1) % vibes.length].id);
    setNameIdx(0);
    setTaglineEdit(null);
  };

  const publish = () => {
    const v: Venture = {
      id: `${o.id}-${Date.now().toString(36)}`,
      opportunity: o,
      owner: owner.trim(),
      team,
      brandName,
      tagline,
      palette: brand.palette,
      voice: brand.voice,
      handle: `@${brandName.toLowerCase().replace(/[^a-z0-9]+/g, "")}.liwa`,
      priceAED: price,
      checklist: checks,
      bookings: [],
      createdAt: new Date().toISOString(),
    };
    saveVenture(v);
    setVenture(v);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={custom ? "/studio" : `/opportunities/${o.id}`}
        className="inline-flex items-center gap-1 text-sm font-bold text-sea hover:text-teal"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {custom ? "Back to the AI Studio" : o.title}
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Adopt {o.title}</h1>
      <p className="mt-2 text-muted">Four short steps: tell us who you are, get your brand, set your plan and go live.</p>

      {/* Stepper */}
      <ol className="mt-6 grid grid-cols-4 gap-2" aria-label="Launch steps">
        {STEPS.map((s, i) => {
          const state = i < step ? "done" : i === step ? "current" : "todo";
          return (
            <li key={s.label} aria-current={state === "current" ? "step" : undefined}>
              <div className={`h-1.5 rounded-full ${state === "todo" ? "bg-sand-200" : state === "current" ? "bg-teal" : "bg-sea"}`} />
              <p
                className={`mt-2 flex items-center gap-1.5 text-xs font-bold sm:text-sm ${
                  state === "todo" ? "text-sand-500" : "text-ink"
                }`}
              >
                {state === "done" ? (
                  <Check className="h-4 w-4 text-palm" aria-hidden="true" />
                ) : (
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="truncate">{s.label}</span>
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-6">
        {step === 0 && (
          <Card className="space-y-5 p-5 sm:p-7">
            <label className="block">
              <span className="text-sm font-bold text-ink">Your name</span>
              <input
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                placeholder="e.g. Mariam Al Mansouri"
                className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50 px-3 py-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </label>
            <fieldset>
              <legend className="text-sm font-bold text-ink">Team size</legend>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTeam(n)}
                    aria-pressed={team === n}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold ${
                      team === n ? "border-navy bg-navy text-white" : "border-sand-200 bg-white text-ink hover:border-sand-300"
                    }`}
                  >
                    {n === 3 ? "3+" : n}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-bold text-ink">Brand style</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {vibes.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVibe(v.id)}
                    aria-pressed={vibe === v.id}
                    className={`rounded-xl border p-3 text-left transition ${
                      vibe === v.id ? "border-teal bg-teal-soft" : "border-sand-200 bg-white hover:border-sand-300"
                    }`}
                  >
                    <span className="block text-sm font-extrabold text-ink">{v.label}</span>
                    <span className="block text-xs text-muted">{v.text}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </Card>
        )}

        {step === 1 && (
          <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
            <Card className="space-y-5 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 font-extrabold">
                  <Sparkles className="h-5 w-5 text-teal" aria-hidden="true" /> AI brand kit
                </p>
                <button
                  type="button"
                  onClick={cycleVibe}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sand-200 px-3 py-1.5 text-xs font-bold hover:border-sand-300"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Try another style
                </button>
              </div>
              <fieldset>
                <legend className="text-sm font-bold text-ink">Pick a name</legend>
                <div className="mt-2 space-y-2">
                  {brand.names.map((n, i) => (
                    <button
                      key={n + i}
                      type="button"
                      onClick={() => setNameIdx(i)}
                      aria-pressed={nameIdx === i}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm font-bold ${
                        nameIdx === i ? "border-teal bg-teal-soft text-ink" : "border-sand-200 bg-white text-ink hover:border-sand-300"
                      }`}
                    >
                      {n}
                      {nameIdx === i && <Check className="h-4 w-4 text-sea" aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="text-sm font-bold text-ink">Tagline</span>
                <input
                  value={tagline}
                  onChange={(e) => setTaglineEdit(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sand-200 bg-sand-50 px-3 py-2.5 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
              </label>
              <div>
                <p className="text-sm font-bold text-ink">Voice</p>
                <p className="mt-1 text-sm text-muted">{brand.voice}</p>
              </div>
            </Card>
            <Card className="p-5 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Preview</p>
              <div className="mt-4 flex items-center gap-3">
                <BrandMark name={brandName} palette={brand.palette} size={64} />
                <div className="min-w-0">
                  <p className="truncate text-xl font-extrabold">{brandName}</p>
                  <p className="truncate text-sm text-muted">{tagline}</p>
                  <p className="text-xs font-semibold text-sea">@{brandName.toLowerCase().replace(/[^a-z0-9]+/g, "")}.liwa</p>
                </div>
              </div>
              <p className="mt-6 text-sm font-bold text-ink">Colours</p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {brand.palette.map((c) => (
                  <div key={c}>
                    <div className="h-12 rounded-xl ring-1 ring-sand-200" style={{ backgroundColor: c }} />
                    <p className="mt-1 text-center font-mono text-[10px] text-muted">{c}</p>
                  </div>
                ))}
              </div>
              <div
                className="mt-6 rounded-2xl p-4 text-white"
                style={{ backgroundImage: `linear-gradient(135deg, ${brand.palette[0]}, ${o.gradient[1]})` }}
              >
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">Social post</p>
                <p className="mt-1 font-extrabold">{o.offer.item} is open for the season</p>
                <p className="text-sm opacity-90">{tagline}</p>
              </div>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
            <Card className="p-5 sm:p-7">
              <p className="font-extrabold">Launch checklist</p>
              <p className="mt-1 text-sm text-muted">Tick what you already have. The rest stays on your venture page.</p>
              <ul className="mt-4 space-y-2">
                {o.steps.map((s, i) => (
                  <li key={s}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sand-200 p-3 hover:border-sand-300">
                      <input
                        type="checkbox"
                        checked={checks[i]}
                        onChange={(e) => setChecks((c) => c.map((x, j) => (j === i ? e.target.checked : x)))}
                        className="mt-0.5 h-4 w-4 accent-teal"
                      />
                      <span className="text-sm font-semibold text-ink">{s}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <p className="font-extrabold">Price and forecast</p>
                <SimTag />
              </div>
              <label className="mt-4 block">
                <span className="text-sm font-bold text-ink">
                  Price for “{o.offer.item}” ({o.offer.unit})
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={Math.max(5, Math.round(o.offer.priceAED * 0.5))}
                    max={Math.round(o.offer.priceAED * 1.8)}
                    step={5}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="flex-1 accent-teal"
                    aria-label="Price in AED"
                  />
                  <span className="tabular w-24 text-right text-lg font-extrabold">AED {price}</span>
                </div>
                <p className="mt-1 text-xs text-muted">AI suggestion: AED {o.offer.priceAED}</p>
              </label>
              <dl className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-sand-50 p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Start-up</dt>
                  <dd className="tabular font-extrabold">{formatAED(o.startupCostAED)}</dd>
                </div>
                <div className="rounded-xl bg-sand-50 p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Revenue / year</dt>
                  <dd className="tabular font-extrabold">{formatAED(forecast.annualRevenue)}</dd>
                </div>
                <div className="rounded-xl bg-palm-soft p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-palm">Profit / year</dt>
                  <dd className="tabular font-extrabold text-palm">{formatAED(forecast.annualProfit)}</dd>
                </div>
                <div className="rounded-xl bg-sand-50 p-3">
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Pays back in</dt>
                  <dd className="tabular font-extrabold">
                    {Number.isFinite(forecast.breakEvenActiveMonths) ? `${forecast.breakEvenActiveMonths} active mo.` : "Not yet"}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-muted">
                Per founder (team of {team === 3 ? "3+" : team}):{" "}
                <span className="tabular font-bold text-ink">{formatAED(Math.round(forecast.annualProfit / team))}</span> a year.
              </p>
            </Card>
          </div>
        )}

        {step === 3 &&
          (venture ? (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 rounded-2xl border border-palm/30 bg-palm-soft p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Check className="h-5 w-5 text-palm" aria-hidden="true" /> {venture.brandName} is live. Try booking as a visitor below.
                </p>
                <Link
                  href="/my-ventures"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-navy-2"
                >
                  Open my ventures <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <Storefront venture={venture} />
            </div>
          ) : (
            <Card className="p-6 text-center sm:p-10">
              <BrandMark name={brandName} palette={brand.palette} size={72} />
              <h2 className="mt-4 text-2xl font-extrabold">Ready to publish {brandName}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                Your page gets a booking calendar for {o.activeMonths.length} active months, a price of AED {price}{" "}
                {o.offer.unit}, and a “notify me next season” list that brings visitors back.
              </p>
              <button
                type="button"
                onClick={publish}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-sm font-bold text-white hover:bg-sea-2"
              >
                <Rocket className="h-4 w-4" aria-hidden="true" /> Publish my page
              </button>
              <p className="mt-3 text-xs text-muted">Saved in this browser only, for the demo.</p>
            </Card>
          ))}
      </div>

      {!(step === 3 && venture) && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-white px-4 py-2.5 text-sm font-bold text-ink hover:border-sand-300 disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
          {step < 3 && (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-2 disabled:opacity-40"
            >
              {step === 0 ? "Generate my brand" : "Next"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
      {step === 0 && !canNext && <p className="mt-2 text-right text-xs text-muted">Enter your name to continue.</p>}
    </section>
  );
}
