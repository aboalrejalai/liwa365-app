import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { opportunities } from "@/data/opportunities";
import { getOpportunity } from "@/lib/liwa";
import { LaunchClient } from "./LaunchClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...opportunities.map((o) => ({ id: o.id })), { id: "custom" }];
}

export const metadata: Metadata = { title: "Adopt and launch" };

export default async function LaunchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "custom") return <LaunchClient custom />;
  const o = getOpportunity(id);
  if (!o) notFound();
  return <LaunchClient opportunity={o} />;
}
