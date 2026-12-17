import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { StudioClient } from "./StudioClient";

export const metadata: Metadata = { title: "AI Studio" };

export default function StudioPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Eyebrow>AI Opportunity Studio</Eyebrow>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Turn a global idea into a Liwa business</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Pick an idea that works somewhere in the world, a local asset and a season. The studio adapts it to Al Dhafra,
        checks the season calendar, estimates demand and builds a ready-to-launch concept.
      </p>
      <StudioClient />
    </section>
  );
}
