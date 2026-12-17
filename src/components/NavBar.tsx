"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Overview" },
  { href: "/seasons", label: "Seasons" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/studio", label: "AI Studio" },
  { href: "/my-ventures", label: "My ventures" },
  { href: "/impact", label: "Impact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function NavBar() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="LIWA 365 home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="scroll-row -mx-1 flex w-full items-center gap-1 overflow-x-auto lg:mx-0 lg:w-auto">
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active ? "bg-white/12 text-white" : "text-sand-200/80 hover:bg-white/6 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="/pitch/index.html"
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-sand-200/80 transition-colors hover:bg-white/6 hover:text-white"
          >
            Pitch
          </a>
          <Link
            href="/opportunities"
            className="ml-1 hidden whitespace-nowrap rounded-lg bg-teal px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-sea-2 xl:inline-block"
          >
            Find an opportunity
          </Link>
        </nav>
      </div>
    </header>
  );
}
