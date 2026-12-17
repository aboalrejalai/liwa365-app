"use client";

import { useState } from "react";
import { Bell, CalendarDays, CheckCircle2, MapPin, Minus, Plus, Ticket } from "lucide-react";
import { bookingCode } from "@/lib/generators";
import { MONTHS } from "@/lib/liwa";
import { addBooking, type Booking, type Venture } from "@/lib/store";

export function BrandMark({ name, palette, size = 48 }: { name: string; palette: string[]; size?: number }) {
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${name} logo`} className="shrink-0">
      <rect width="64" height="64" rx="16" fill={palette[0]} />
      <path d="M6 48c8-7 16-8 24-3s16 5 28-3v18H6z" fill={palette[1]} opacity="0.9" />
      <circle cx="46" cy="18" r="6" fill={palette[3] ?? palette[1]} />
      <text x="10" y="38" fontFamily="ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="22" fill={palette[2]}>
        {initials}
      </text>
    </svg>
  );
}

/** Next weekend dates (Fri/Sat) that fall inside the venture's active months. */
export function upcomingDates(activeMonths: number[], count = 8) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  for (let i = 1; i < 400 && out.length < count; i++) {
    const day = new Date(d.getTime() + i * 86400000);
    const wd = day.getDay();
    if ((wd === 5 || wd === 6) && activeMonths.includes(day.getMonth() + 1)) out.push(day);
  }
  return out;
}

function fmtDate(d: Date) {
  return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function isoDay(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function Storefront({ venture, onBooked }: { venture: Venture; onBooked?: (b: Booking) => void }) {
  const { opportunity: o, palette } = venture;
  const [dates] = useState(() => upcomingDates(o.activeMonths));
  const [date, setDate] = useState(() => (dates[0] ? isoDay(dates[0]) : ""));
  const [qty, setQty] = useState(2);
  const [guest, setGuest] = useState("");
  const [notify, setNotify] = useState(true);
  const [done, setDone] = useState<Booking | null>(null);
  const total = qty * venture.priceAED;

  const book = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guest.trim() || !date) return;
    const b: Booking = {
      code: bookingCode(venture.id + guest),
      guest: guest.trim(),
      date,
      qty,
      totalAED: total,
      notifyNextSeason: notify,
      createdAt: new Date().toISOString(),
    };
    addBooking(venture.id, b);
    setDone(b);
    onBooked?.(b);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-xl shadow-ink/5">
      {/* Mock browser bar */}
      <div className="flex items-center gap-2 border-b border-sand-200 bg-sand-100 px-4 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-risk/60" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-palm/60" aria-hidden="true" />
        <span className="ml-2 truncate rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-muted">
          liwa365.ae/{venture.handle.replace(/^@/, "").replace(/\.liwa$/, "")}
        </span>
      </div>

      <div className="p-5 text-white sm:p-7" style={{ backgroundImage: `linear-gradient(135deg, ${palette[0]}, ${o.gradient[1]})` }}>
        <div className="flex items-center gap-3">
          <BrandMark name={venture.brandName} palette={palette} size={52} />
          <div className="min-w-0">
            <p className="truncate text-xl font-extrabold sm:text-2xl">{venture.brandName}</p>
            <p className="truncate text-sm opacity-85">{venture.tagline}</p>
          </div>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-90">{o.localTwist}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold opacity-85">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {o.location} · Hosted by {venture.owner}
        </p>
      </div>

      <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="flex items-center gap-2 font-extrabold text-ink">
            <Ticket className="h-5 w-5" style={{ color: palette[0] }} aria-hidden="true" /> {o.offer.item}
          </p>
          <p className="tabular mt-1 text-3xl font-extrabold text-ink">
            AED {venture.priceAED} <span className="text-sm font-semibold text-muted">{o.offer.unit}</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{o.description}</p>
          <p className="mt-3 text-xs font-semibold text-sand-700">
            Open: {o.activeMonths.map((m) => MONTHS[m - 1]).join(", ")}
          </p>
        </div>

        {done ? (
          <div className="rounded-2xl border border-palm/30 bg-palm-soft p-5" role="status">
            <CheckCircle2 className="h-8 w-8 text-palm" aria-hidden="true" />
            <p className="mt-2 text-lg font-extrabold text-ink">Booking confirmed</p>
            <p className="tabular mt-1 text-sm text-ink">
              Code <span className="font-extrabold">{done.code}</span> · {done.qty} × AED {venture.priceAED} ={" "}
              <span className="font-extrabold">AED {done.totalAED}</span>
            </p>
            <p className="mt-1 text-sm text-muted">Date: {done.date}</p>
            {done.notifyNextSeason && (
              <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-palm">
                <Bell className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {done.guest} will hear about the next season&apos;s
                opening, so a one-time visitor becomes a returning customer.
              </p>
            )}
            <p className="mt-3 text-xs text-muted">Demo booking: no payment was taken.</p>
            <button
              type="button"
              onClick={() => {
                setDone(null);
                setGuest("");
              }}
              className="mt-4 rounded-xl border border-sand-300 bg-white px-4 py-2 text-sm font-bold text-ink hover:border-sand-500"
            >
              Make another booking
            </button>
          </div>
        ) : (
          <form onSubmit={book} className="space-y-3 rounded-2xl border border-sand-200 bg-sand-50 p-4 sm:p-5">
            <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <CalendarDays className="h-4 w-4" aria-hidden="true" /> Book a date
            </p>
            {dates.length ? (
              <div className="grid grid-cols-2 gap-2">
                {dates.map((d) => {
                  const v = isoDay(d);
                  const on = v === date;
                  return (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setDate(v)}
                      aria-pressed={on}
                      className={`rounded-xl border px-2 py-2 text-xs font-bold transition ${
                        on ? "text-white" : "border-sand-200 bg-white text-ink hover:border-sand-300"
                      }`}
                      style={on ? { backgroundColor: palette[0], borderColor: palette[0] } : undefined}
                    >
                      {fmtDate(d)}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted">No dates open in the next months.</p>
            )}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-ink">Quantity</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sand-200 bg-white"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular w-6 text-center font-extrabold" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(12, q + 1))}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sand-200 bg-white"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Your name</span>
              <input
                required
                value={guest}
                onChange={(e) => setGuest(e.target.value)}
                placeholder="e.g. Sara"
                className="mt-1 w-full rounded-xl border border-sand-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </label>
            <label className="flex items-start gap-2 text-sm text-ink">
              <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="mt-1 accent-teal" />
              Tell me when the next season opens
            </label>
            <button
              type="submit"
              disabled={!dates.length}
              className="tabular w-full rounded-xl px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: palette[0] }}
            >
              Book now · AED {total}
            </button>
            <p className="text-center text-[11px] text-muted">Demo: no real payment.</p>
          </form>
        )}
      </div>
    </div>
  );
}
