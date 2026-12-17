import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CalendarDays,
  Coins,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  Repeat,
  Rocket,
  Sparkles,
  Store,
  Ticket,
  TrendingUp,
  Users,
} from "lucide-react";
import { opportunities, seasons } from "@/data/opportunities";
import { MONTHS, formatAED, formatNumber, monthCoverage, totals } from "@/lib/liwa";
import { Card, Eyebrow, KpiTile, SimTag } from "@/components/ui";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SeasonNow } from "@/components/SeasonNow";

const steps = [
  {
    icon: Brain,
    title: "AI discovers opportunities",
    text: "Studies successful products and tourism experiences worldwide, reads visitor needs and market trends, then proposes projects that fit Al Dhafra.",
  },
  {
    icon: Lightbulb,
    title: "Ideas become local projects",
    text: "Designs projects inspired by Liwa: desert experiences, heritage products, hospitality and creative activities, ready for young people to adopt.",
  },
  {
    icon: Megaphone,
    title: "Launch and market",
    text: "Gives each project a brand identity and digital marketing, and connects it to visitors and tourists through bookings and online sales.",
  },
  {
    icon: CalendarDays,
    title: "Tourism seasons all year",
    text: "Releases new opportunities with every season and occasion, inviting visitors back to Al Dhafra outside the Liwa Festival season.",
  },
];

const impact = [
  { icon: Rocket, text: "Young people own their projects instead of relying on seasonal jobs." },
  { icon: Store, text: "Families, farms and local producers reach new markets." },
  { icon: CalendarDays, text: "Tourism becomes an activity that runs all year." },
  { icon: Repeat, text: "A festival visitor becomes a loyal, returning customer." },
  { icon: Coins, text: "Economic value stays in the region after the season ends." },
];

export default function Home() {
  const featured = ["liwa-date-flight", "liwa-dark-sky-nights", "ramadan-dune-ghabga"]
    .map((id) => opportunities.find((o) => o.id === id)!)
    .filter(Boolean);
  const maxCov = Math.max(...monthCoverage);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-navy to-sea text-white">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] sm:rounded-full sm:text-xs sm:tracking-[0.18em] text-teal-soft">
              Track 2 · Community · From visitors to opportunities
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Every season. <span className="text-teal">A new opportunity.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-sand-200/85 sm:text-lg">
              LIWA 365 is an AI-powered platform that gives Al Dhafra&apos;s youth exclusive, locally designed business
              opportunities all year. It turns global ideas and proven experiences into concepts inspired by Liwa&apos;s
              environment, culture and heritage, ready to adopt, launch and sell.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/opportunities"
                className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal/20 transition-colors hover:bg-sea-2"
              >
                Explore opportunities <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Try the AI Studio
              </Link>
            </div>
          </div>
          <SeasonNow />
        </div>
      </section>

      {/* Challenge */}
      <section className="border-b border-sand-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-10">
          <div>
            <Eyebrow>The challenge</Eyebrow>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">The visitors come. The value leaves.</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Visitors come to Al Dhafra every year for its seasons and festivals, and the Liwa Festival is its biggest
              event. Most of the value of these visits leaves when the visitors do. How can the people of Al Dhafra turn these visits into
              lasting opportunities?
            </p>
          </div>
          <Card className="bg-sand-50 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sea">Our answer</p>
            <p className="mt-2 text-lg font-extrabold leading-snug text-ink">
              Not just a booking site or an online shop. A platform that creates the projects themselves with AI, links
              global innovation to local identity, and turns ideas into lasting income for the people of the region.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-teal-soft px-3 py-1 text-sea">Creates the project</span>
              <span className="rounded-full bg-palm-soft px-3 py-1 text-palm">Launches the brand</span>
              <span className="rounded-full bg-amber-soft px-3 py-1 text-[#8f5a06]">Brings visitors back</span>
            </div>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <Eyebrow>How the platform works</Eyebrow>
        <h2 className="mt-1 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">
          From a global idea to a local business that sells all year
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-sand-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-teal-soft">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="tabular text-xs font-bold text-sand-500">0{i + 1}</span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold leading-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* KPIs + year coverage */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <Eyebrow>The year in Al Dhafra</Eyebrow>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">No empty month</h2>
            </div>
            <SimTag label="Simulated data" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <KpiTile icon={Lightbulb} tone="sea" label="Ready opportunities" value={String(totals.count)} sub="In the demo catalogue" />
            <KpiTile icon={CalendarDays} tone="night" label="Months covered" value={`${totals.monthsCovered} / 12`} sub={`${seasons.length} seasons and occasions`} />
            <KpiTile icon={Users} tone="amber" label="Visitors reached" value={formatNumber(totals.visitors)} sub="Per year, across projects" simulated />
            <KpiTile icon={TrendingUp} tone="palm" label="Revenue potential" value={formatAED(totals.yearRevenue)} sub="Per year, if all are launched" simulated />
          </div>
          <Card className="mt-6 p-5 sm:p-6">
            <p className="text-sm font-extrabold text-ink">Opportunities open in each month</p>
            <div className="mt-4 flex h-40 items-end gap-1.5 sm:gap-3" role="img" aria-label="Number of open opportunities per month">
              {monthCoverage.map((n, i) => (
                <div key={MONTHS[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="tabular text-[11px] font-bold text-ink">{n}</span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-sea to-teal"
                    style={{ height: `${Math.max(8, (n / maxCov) * 100)}%` }}
                  />
                  <span className="text-[10px] font-bold uppercase text-muted">
                    {MONTHS[i].slice(0, 1)}
                    <span className="hidden sm:inline">{MONTHS[i].slice(1)}</span>
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Featured opportunities</Eyebrow>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Global ideas, made in Liwa</h2>
          </div>
          <Link href="/opportunities" className="inline-flex items-center gap-1 text-sm font-bold text-sea hover:text-teal">
            All {opportunities.length} opportunities <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((o) => (
            <OpportunityCard key={o.id} o={o} />
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Eyebrow light>Impact on Al Dhafra</Eyebrow>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">The region gets stronger when the season ends</h2>
            <p className="mt-3 max-w-md leading-relaxed text-sand-200/80">
              Our vision is to make Al Dhafra a destination where every season brings new experiences, new businesses and
              new economic opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/impact"
                className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-sea-2"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" /> Who benefits and how
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold hover:bg-white/10"
              >
                <Ticket className="h-4 w-4" aria-hidden="true" /> Create a new opportunity
              </Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {impact.map((i) => (
              <li key={i.text} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/20 text-teal-soft">
                  <i.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="pt-1.5 text-sm font-semibold leading-relaxed text-sand-100">{i.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
