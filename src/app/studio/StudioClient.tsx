"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowRight, Check, Globe, Loader2, MapPin, Rocket, Sparkles, Wand2 } from "lucide-react";
import { seasons, type SeasonId } from "@/data/opportunities";
import { budgets, generateConcept, globalIdeas, localAssets, type BudgetId, type StudioResult } from "@/lib/generators";
import { finance, formatAED, formatNumber } from "@/lib/liwa";
import { saveCustomConcept } from "@/lib/store";
import { Card, MonthStrip, ScoreBadge, SimTag } from "@/components/ui";
import { OppIcon } from "@/components/OppIcon";

const thinking = [
  "Reading the global idea and why it works",
  "Matching it to an Al Dhafra asset",
  "Checking the season calendar",
  "Estimating demand and costs (simulated)",
  "Writing the concept and launch steps",
];

function Picker<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string; sub?: string }[];
}) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-ink">{label}</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            aria-pressed={value === o.id}
            className={`rounded-xl border px-3 py-2 text-left transition ${
              value === o.id ? "border-teal bg-teal-soft" : "border-sand-200 bg-white hover:border-sand-300"
            }`}
          >
            <span className="block text-sm font-bold leading-tight text-ink">{o.label}</span>
            {o.sub && <span className="block truncate text-[11px] text-muted">{o.sub}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function StudioClient() {
  const router = useRouter();
  const [idea, setIdea] = useState(globalIdeas[0].id);
  const [asset, setAsset] = useState(localAssets[0].id);
  const [season, setSeason] = useState<SeasonId>("winter");
  const [budget, setBudget] = useState<BudgetId>("mid");
  const [phase, setPhase] = useState(-1); // -1 idle, 0..n thinking, n done
  const [result, setResult] = useState<StudioResult | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    setResult(null);
    setPhase(0);
    let p = 0;
    timer.current = setInterval(() => {
      p += 1;
      if (p >= thinking.length) {
        if (timer.current) clearInterval(timer.current);
        setResult(generateConcept(idea, asset, season, budget));
        setPhase(thinking.length);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      } else {
        setPhase(p);
      }
    }, 450);
  };

  const launch = () => {
    if (!result) return;
    saveCustomConcept(result.opportunity);
    router.push("/opportunities/custom/launch");
  };

  const busy = phase >= 0 && phase < thinking.length;
  const o = result?.opportunity;
  const f = o ? finance(o) : null;

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
      <Card className="space-y-6 p-5 sm:p-6">
        <Picker
          label="1. Global idea"
          value={idea}
          onChange={setIdea}
          options={globalIdeas.map((g) => ({ id: g.id, label: g.label, sub: g.where }))}
        />
        <Picker
          label="2. Local asset"
          value={asset}
          onChange={setAsset}
          options={localAssets.map((a) => ({ id: a.id, label: a.label }))}
        />
        <Picker
          label="3. Season or occasion"
          value={season}
          onChange={setSeason}
          options={seasons.map((s) => ({ id: s.id, label: s.name, sub: s.window }))}
        />
        <Picker
          label="4. Start-up budget"
          value={budget}
          onChange={setBudget}
          options={budgets.map((b) => ({ id: b.id, label: b.label }))}
        />
        <button
          type="button"
          onClick={run}
          disabled={busy}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-sm font-bold text-white hover:bg-sea-2 disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Wand2 className="h-4 w-4" aria-hidden="true" />}
          {busy ? "Designing…" : result ? "Design again" : "Design my opportunity"}
        </button>
      </Card>

      <div ref={resultRef} className="scroll-mt-28" aria-live="polite">
        {phase === -1 && (
          <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-sand-300 bg-white p-8 text-center">
            <Sparkles className="h-8 w-8 text-teal" aria-hidden="true" />
            <p className="mt-3 font-extrabold">Your concept appears here</p>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Choose the four inputs and press “Design my opportunity”. Same inputs always give the same concept.
            </p>
          </div>
        )}

        {busy && (
          <Card className="p-6">
            <p className="font-extrabold">The AI is working</p>
            <ul className="mt-4 space-y-3">
              {thinking.map((t, i) => (
                <li key={t} className="flex items-center gap-3 text-sm">
                  {i < phase ? (
                    <Check className="h-4 w-4 text-palm" aria-hidden="true" />
                  ) : i === phase ? (
                    <Loader2 className="h-4 w-4 animate-spin text-teal" aria-hidden="true" />
                  ) : (
                    <span className="h-4 w-4 rounded-full border border-sand-300" aria-hidden="true" />
                  )}
                  <span className={i <= phase ? "font-semibold text-ink" : "text-sand-500"}>{t}</span>
                </li>
              ))}
            </ul>
            <div className="shimmer mt-6 h-24 rounded-xl" aria-hidden="true" />
          </Card>
        )}

        {result && o && f && (
          <div className="animate-fade-up overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-lg shadow-ink/5">
            <div className="relative p-5 text-white sm:p-6" style={{ backgroundImage: `linear-gradient(135deg, ${o.gradient[0]}, ${o.gradient[1]})` }}>
              <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                  <OppIcon name={o.icon} className="h-6 w-6" />
                </span>
                <ScoreBadge score={result.score} />
              </div>
              <p className="relative mt-4 text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">New concept · {o.category}</p>
              <h2 className="relative mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">{o.title}</h2>
              <p className="relative mt-1 text-sm opacity-90">{o.tagline}</p>
            </div>
            <div className="space-y-5 p-5 sm:p-6">
              <div className="grid gap-2 sm:grid-cols-2">
                <p className="flex items-center gap-1.5 rounded-xl bg-sand-50 p-3 text-sm font-semibold">
                  <Globe className="h-4 w-4 shrink-0 text-sea" aria-hidden="true" /> {o.inspiration.idea}, {o.inspiration.where}
                </p>
                <p className="flex items-center gap-1.5 rounded-xl bg-teal-soft p-3 text-sm font-semibold text-sea">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" /> {o.location}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-ink">{o.localTwist}</p>
              <MonthStrip active={o.activeMonths} />
              {result.warnings.map((w) => (
                <p key={w} className="flex items-start gap-2 rounded-xl bg-amber-soft p-3 text-sm font-semibold text-[#8f5a06]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {w}
                </p>
              ))}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-extrabold">Estimate</p>
                  <SimTag />
                </div>
                <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    ["Start-up", formatAED(o.startupCostAED)],
                    ["Price", `AED ${o.offer.priceAED}`],
                    ["Profit / year", formatAED(f.annualProfit)],
                    ["Reach / year", formatNumber(o.demand.visitorsReached)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-sand-50 p-2.5">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">{k}</dt>
                      <dd className="tabular text-sm font-extrabold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <p className="text-sm font-extrabold">Why the AI chose this</p>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {result.reasons.map((r) => (
                    <li key={r} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-palm" aria-hidden="true" /> {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-extrabold">First steps</p>
                <ol className="mt-2 space-y-1.5 text-sm text-ink">
                  {o.steps.map((s, i) => (
                    <li key={s} className="flex gap-2">
                      <span className="tabular font-bold text-sea">{i + 1}.</span> {s}
                    </li>
                  ))}
                </ol>
              </div>
              <button
                type="button"
                onClick={launch}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-bold text-white hover:bg-navy-2"
              >
                <Rocket className="h-4 w-4" aria-hidden="true" /> Adopt and launch this concept <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-muted">
                MVP note: the studio runs offline with rules and templates. The production version uses a language model with
                real market and visitor data.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
