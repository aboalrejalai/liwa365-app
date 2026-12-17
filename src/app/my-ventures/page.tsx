import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { VenturesClient } from "./VenturesClient";

export const metadata: Metadata = { title: "My ventures" };

export default function MyVenturesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Eyebrow>Founder dashboard</Eyebrow>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">My ventures</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        The businesses you launched, their bookings and the visitors who asked to hear about the next season.
      </p>
      <VenturesClient />
    </section>
  );
}
