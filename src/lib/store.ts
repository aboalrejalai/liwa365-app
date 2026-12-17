"use client";

// Tiny browser store for the demo: ventures the user launched and their demo bookings live in localStorage.
// Nothing leaves the browser. In production this is a database with user accounts and payments.

import { useSyncExternalStore } from "react";
import type { Opportunity } from "@/data/opportunities";

export interface Booking {
  code: string;
  guest: string;
  date: string; // ISO date
  qty: number;
  totalAED: number;
  notifyNextSeason: boolean;
  createdAt: string;
}

export interface Venture {
  id: string;
  opportunity: Opportunity; // snapshot, so custom AI concepts work too
  owner: string;
  team: number;
  brandName: string;
  tagline: string;
  palette: string[];
  voice: string;
  handle: string;
  priceAED: number;
  checklist: boolean[];
  bookings: Booking[];
  createdAt: string;
}

const VENTURES = "liwa365:ventures";
const CUSTOM = "liwa365:custom-concept";

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = () => cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    raw = null;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the demo keeps working for this page view only
  }
  emit();
}

const EMPTY: Venture[] = [];

export function useVentures() {
  return useSyncExternalStore(
    subscribe,
    () => read<Venture[]>(VENTURES, EMPTY),
    () => EMPTY,
  );
}

export function getVentures() {
  return read<Venture[]>(VENTURES, EMPTY);
}

export function saveVenture(v: Venture) {
  const list = getVentures().filter((x) => x.id !== v.id);
  write(VENTURES, [v, ...list]);
}

export function addBooking(ventureId: string, b: Booking) {
  const list = getVentures().map((v) => (v.id === ventureId ? { ...v, bookings: [b, ...v.bookings] } : v));
  write(VENTURES, list);
}

export function removeVenture(id: string) {
  write(
    VENTURES,
    getVentures().filter((v) => v.id !== id),
  );
}

export function useCustomConcept() {
  return useSyncExternalStore(
    subscribe,
    () => read<Opportunity | null>(CUSTOM, null),
    () => null,
  );
}

export function saveCustomConcept(o: Opportunity) {
  write(CUSTOM, o);
}

const NO_MONTH = 0;

/** Current month (1-12) on the client; 0 while rendering on the server. */
export function useCurrentMonth() {
  return useSyncExternalStore(
    () => () => {},
    () => new Date().getMonth() + 1,
    () => NO_MONTH,
  );
}
