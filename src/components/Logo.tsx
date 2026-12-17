export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0f2638" />
      {/* Sun / season ring */}
      <circle cx="32" cy="27" r="11" fill="#13958f" />
      <circle cx="32" cy="27" r="16.5" fill="none" stroke="#ebe1cd" strokeWidth="2" strokeDasharray="4 3.2" />
      {/* Dunes */}
      <path d="M8 50c6-7 12-9 18-5 5 3 9 3 14-2 5-4 10-4 16 1v8H8z" fill="#d9c9a8" />
      <path d="M8 54c7-4 13-4 19-1s12 3 18-1c4-2 8-2 11 0" fill="none" stroke="#a48d63" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ dark = true, subtitle = true }: { dark?: boolean; subtitle?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-8 w-8 shrink-0 rounded-lg ring-1 ring-white/10" />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-extrabold tracking-[0.14em] ${dark ? "text-white" : "text-ink"}`}>
          LIWA <span className="text-teal">365</span>
        </span>
        {subtitle && (
          <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${dark ? "text-teal-soft/70" : "text-muted"}`}>
            Every season. A new opportunity.
          </span>
        )}
      </span>
    </span>
  );
}
