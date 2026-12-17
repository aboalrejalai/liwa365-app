"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CalendarCheck, ChevronDown, Coins, ListChecks, Rocket, Sparkles, Trash2, TrendingUp } from "lucide-react";
import { finance, formatAED } from "@/lib/liwa";
import { removeVenture, useVentures } from "@/lib/store";
import { Card, SimTag } from "@/components/ui";
import { BrandMark, Storefront } from "@/components/Storefront";

export function VenturesClient() {
  const ventures = useVentures();
  const [open, setOpen] = useState<string | null>(null);

  if (!ventures.length) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-sand-300 bg-white p-10 text-center">
        <Rocket className="mx-auto h-8 w-8 text-teal" aria-hidden="true" />
        <p className="mt-3 text-lg font-extrabold">No ventures yet</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted">
          Adopt an opportunity from the catalogue, or design your own in the AI Studio. Your venture appears here with its
          booking page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/opportunities" className="rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-sea-2">
            Browse opportunities
          </Link>
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-bold text-ink hover:border-sand-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" /> AI Studio
          </Link>
        </div>
      </div>
    );
  }

  const totalBookings = ventures.reduce((s, v) => s + v.bookings.length, 0);
  const totalRevenue = ventures.reduce((s, v) => s + v.bookings.reduce((a, b) => a + b.totalAED, 0), 0);
  const returning = ventures.reduce((s, v) => s + v.bookings.filter((b) => b.notifyNextSeason).length, 0);

  return (
    <div className="mt-8 space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Rocket, label: "Ventures", value: String(ventures.length) },
          { icon: CalendarCheck, label: "Demo bookings", value: String(totalBookings) },
          { icon: Coins, label: "Demo sales", value: `AED ${totalRevenue.toLocaleString("en-US")}` },
          { icon: Bell, label: "Will come back", value: String(returning) },
        ].map((k) => (
          <Card key={k.label} className="p-4">
            <k.icon className="h-5 w-5 text-sea" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted">{k.label}</p>
            <p className="tabular text-xl font-extrabold sm:text-2xl">{k.value}</p>
          </Card>
        ))}
      </div>

      {ventures.map((v) => {
        const f = finance({ ...v.opportunity });
        const sales = v.bookings.reduce((a, b) => a + b.totalAED, 0);
        const done = v.checklist.filter(Boolean).length;
        const isOpen = open === v.id;
        return (
          <Card key={v.id} className="overflow-hidden">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex min-w-0 items-center gap-3">
                <BrandMark name={v.brandName} palette={v.palette} size={56} />
                <div className="min-w-0">
                  <p className="truncate text-lg font-extrabold">{v.brandName}</p>
                  <p className="truncate text-sm text-muted">
                    {v.opportunity.title} · {v.owner}
                  </p>
                  <p className="text-xs font-semibold text-sea">{v.handle}</p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : v.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-2"
                >
                  {isOpen ? "Hide page" : "Open booking page"}
                  <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Remove ${v.brandName} from this browser?`)) removeVenture(v.id);
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-sand-200 px-3 text-muted hover:border-risk/40 hover:text-risk"
                  aria-label={`Remove ${v.brandName}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px border-t border-sand-200 bg-sand-200 sm:grid-cols-4">
              <div className="bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" /> Bookings
                </p>
                <p className="tabular mt-1 text-lg font-extrabold">{v.bookings.length}</p>
              </div>
              <div className="bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <Coins className="h-3.5 w-3.5" aria-hidden="true" /> Sales
                </p>
                <p className="tabular mt-1 text-lg font-extrabold">AED {sales.toLocaleString("en-US")}</p>
              </div>
              <div className="bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" /> Launch checklist
                </p>
                <p className="tabular mt-1 text-lg font-extrabold">
                  {done} / {v.checklist.length}
                </p>
              </div>
              <div className="bg-white p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Profit / year <SimTag className="ml-1" label="Est." />
                </p>
                <p className="tabular mt-1 text-lg font-extrabold text-palm">{formatAED(f.annualProfit)}</p>
              </div>
            </div>
            {v.bookings.length > 0 && (
              <div className="border-t border-sand-200 p-5 sm:p-6">
                <p className="text-sm font-extrabold">Latest bookings</p>
                <ul className="mt-2 divide-y divide-sand-100 text-sm">
                  {v.bookings.slice(0, 5).map((b) => (
                    <li key={b.code} className="flex flex-wrap items-center justify-between gap-2 py-2">
                      <span className="font-semibold">
                        {b.guest} · {b.qty} × {v.opportunity.offer.item}
                      </span>
                      <span className="tabular text-muted">
                        {b.date} · AED {b.totalAED}
                        {b.notifyNextSeason && <Bell className="ml-1.5 inline h-3.5 w-3.5 text-palm" aria-label="Will be invited next season" />}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {isOpen && (
              <div className="border-t border-sand-200 bg-sand-50 p-4 sm:p-6">
                <Storefront venture={v} />
              </div>
            )}
          </Card>
        );
      })}
      <p className="text-xs text-muted">Demo data is saved in this browser only. No payment is taken.</p>
    </div>
  );
}
