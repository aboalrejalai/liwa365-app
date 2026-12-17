import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { OpportunitiesClient } from "./OpportunitiesClient";

export const metadata: Metadata = { title: "Opportunities" };

export default function OpportunitiesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Eyebrow>Opportunity catalogue</Eyebrow>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Ready-to-launch opportunities</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Each opportunity takes an idea that already works somewhere in the world and redesigns it around Al Dhafra&apos;s
        places, heritage and seasons. Pick one, adopt it, and LIWA 365 gives you the brand, the plan and the booking page.
      </p>
      <OpportunitiesClient />
    </section>
  );
}
