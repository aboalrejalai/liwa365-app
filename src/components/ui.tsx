import type { LucideIcon } from "lucide-react";
import { seasons, type SeasonId } from "@/data/opportunities";
import { MONTHS } from "@/lib/liwa";

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl border border-sand-200 bg-white shadow-[0_1px_2px_rgba(10,26,40,0.04)] ${className}`}>{children}</div>;
}

export function SimTag({ className = "", label = "Simulated" }: { className?: string; label?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-amber/40 bg-amber-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8f5a06] ${className}`}
    >
      {label}
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-teal-soft" : "text-teal"}`}>{children}</p>
  );
}

export function KpiTile({
  icon: Icon,
  label,
  value,
  sub,
  tone = "sea",
  simulated = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  tone?: "sea" | "risk" | "palm" | "amber" | "night";
  simulated?: boolean;
}) {
  const tones = {
    sea: "bg-teal-soft text-sea",
    risk: "bg-risk-soft text-risk",
    palm: "bg-palm-soft text-palm",
    amber: "bg-amber-soft text-[#8f5a06]",
    night: "bg-night-soft text-night",
  } as const;
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        {simulated && <SimTag />}
      </div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p className="tabular mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl lg:text-[28px]">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </Card>
  );
}

export function SeasonBadge({ id, className = "" }: { id: SeasonId; className?: string }) {
  const s = seasons.find((x) => x.id === id)!;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${className}`}
      style={{ backgroundColor: s.tone.bg, color: s.tone.text }}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.tone.dot }} aria-hidden="true" />
      {s.name}
    </span>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
        active ? "border-navy bg-navy text-white" : "border-sand-200 bg-white text-ink hover:border-sand-300"
      }`}
    >
      {children}
    </button>
  );
}

export function MonthStrip({ active, dark = false, highlight }: { active: number[]; dark?: boolean; highlight?: number }) {
  return (
    <ol className="grid grid-cols-12 gap-1" aria-label={`Active months: ${active.map((m) => MONTHS[m - 1]).join(", ")}`}>
      {MONTHS.map((m, i) => {
        const on = active.includes(i + 1);
        const isNow = highlight === i + 1;
        return (
          <li key={m} className="min-w-0 text-center">
            <div
              className={`h-2 rounded-full ${
                on ? "bg-teal" : dark ? "bg-white/12" : "bg-sand-200"
              } ${isNow ? "ring-2 ring-amber ring-offset-1" : ""}`}
            />
            <span
              className={`mt-1 block truncate text-[9px] font-bold uppercase sm:text-[10px] ${
                on ? (dark ? "text-white" : "text-ink") : dark ? "text-white/40" : "text-sand-500"
              }`}
            >
              {m.slice(0, 1)}
              <span className="hidden sm:inline">{m.slice(1)}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function ScoreBadge({ score, className = "" }: { score: number; className?: string }) {
  const tone =
    score >= 85
      ? { bg: "#e3f1e5", text: "#2c6b3d", dot: "#3a8a4f", label: "Strong fit" }
      : score >= 75
        ? { bg: "#ddf3f1", text: "#0e5a66", dot: "#13958f", label: "Good fit" }
        : { bg: "#fcf0da", text: "#8f5a06", dot: "#d98a12", label: "Fair fit" };
  return (
    <span
      className={`tabular inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${className}`}
      style={{ backgroundColor: tone.bg, color: tone.text }}
      title="AI demand-fit score (simulated)"
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tone.dot }} aria-hidden="true" />
      {tone.label} · {score}
    </span>
  );
}
