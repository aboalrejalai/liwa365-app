// Offline "AI" generators for the MVP.
// They combine a global idea, a local Al Dhafra asset and a season with fixed rules and templates,
// so the demo runs with no API key and gives the same answer for the same input.
// In the production version this layer is replaced by a language model plus real market data.

import { seasons, type Category, type Opportunity, type SeasonId } from "@/data/opportunities";
import { getSeason, hash, pick } from "@/lib/liwa";

/* ------------------------------------------------------------------ */
/* Studio: global idea × local asset × season → local business concept */
/* ------------------------------------------------------------------ */

export interface GlobalIdea {
  id: string;
  label: string;
  where: string;
  noun: string;
  category: Category;
  outdoor: boolean;
  basePrice: number;
  unit: string;
  offerItem: string;
  costFactor: number;
  action: string;
  after: string;
  icon: string;
}

export const globalIdeas: GlobalIdea[] = [
  { id: "glamping", label: "Glamping domes", where: "Lapland, Finland", noun: "Dome Camp", category: "Hospitality", outdoor: true, basePrice: 420, unit: "per night", offerItem: "Night in a dome", costFactor: 1.5, action: "spend a night in a comfortable dome", after: "book the next season's stay at a returning-guest price", icon: "stars" },
  { id: "tasting", label: "Tasting experiences", where: "Napa Valley, USA", noun: "Tasting Bar", category: "Food", outdoor: false, basePrice: 55, unit: "per guest", offerItem: "Tasting session", costFactor: 0.7, action: "taste a guided flight of local flavours", after: "reorder their favourites online", icon: "palm" },
  { id: "night-market", label: "Night markets", where: "Taipei, Taiwan", noun: "Night Souq", category: "Food", outdoor: true, basePrice: 300, unit: "per stall night", offerItem: "Stall night", costFactor: 0.9, action: "stroll an evening market of local makers", after: "follow the makers and order from them online", icon: "store" },
  { id: "escape-room", label: "Story escape rooms", where: "Budapest, Hungary", noun: "Story Room", category: "Experience", outdoor: false, basePrice: 90, unit: "per player", offerItem: "Escape-room game", costFactor: 1.1, action: "solve a puzzle room built on a local legend", after: "unlock the next chapter when they come back", icon: "compass" },
  { id: "subscription-box", label: "Subscription boxes", where: "London, UK", noun: "Season Box", category: "Heritage product", outdoor: false, basePrice: 140, unit: "per box", offerItem: "Seasonal box", costFactor: 0.6, action: "pick up a box of local products and stories", after: "subscribe and receive a new box every season", icon: "gift" },
  { id: "craft-workshop", label: "Craft workshops", where: "Kyoto, Japan", noun: "Craft Studio", category: "Heritage product", outdoor: false, basePrice: 110, unit: "per guest", offerItem: "Workshop seat", costFactor: 0.5, action: "make something by hand with a local master", after: "buy finished pieces from the makers online", icon: "palette" },
  { id: "photo-walk", label: "Photo walks", where: "Cappadocia, Türkiye", noun: "Photo Walks", category: "Service", outdoor: true, basePrice: 250, unit: "per group", offerItem: "Guided photo walk", costFactor: 0.3, action: "get guided to the best spots and leave with edited photos", after: "order prints and book a return shoot", icon: "camera" },
  { id: "food-truck", label: "Food trucks", where: "Austin, USA", noun: "Food Truck", category: "Food", outdoor: true, basePrice: 35, unit: "per meal", offerItem: "Signature meal", costFactor: 1.3, action: "grab a modern dish built on a local recipe", after: "find the truck at the next festival through the app", icon: "store" },
];

export interface LocalAsset {
  id: string;
  label: string;
  place: string;
  story: string;
  hook: string;
  nameWord: string;
  popularity: number; // 0..1, simulated
  gradient: [string, string];
}

export const localAssets: LocalAsset[] = [
  { id: "dunes", label: "Liwa dunes", place: "the Moreeb Dune area", story: "the red dunes of the Empty Quarter", hook: "a dune-top view and Bedouin desert lore", nameWord: "Ramla", popularity: 0.95, gradient: ["#b5612c", "#6e5c3d"] },
  { id: "dates", label: "Dates & palm farms", place: "Liwa Oasis", story: "Liwa's date varieties and palm-farming families", hook: "fresh dates from named family farms", nameWord: "Nakhla", popularity: 0.9, gradient: ["#6e5c3d", "#d98a12"] },
  { id: "camels", label: "Camel heritage", place: "Madinat Zayed", story: "camel breeding and the Al Dhafra Festival", hook: "a young camel breeder's stories", nameWord: "Mazayna", popularity: 0.8, gradient: ["#a48d63", "#6e5c3d"] },
  { id: "falconry", label: "Falconry", place: "the Liwa desert", story: "Emirati falconry traditions", hook: "a falconer and a trained falcon", nameWord: "Saqr", popularity: 0.75, gradient: ["#6e5c3d", "#153349"] },
  { id: "sadu", label: "Al Sadu weaving", place: "Ghayathi", story: "Al Sadu weaving patterns and the women who make them", hook: "Sadu patterns and a master weaver", nameWord: "Sadu", popularity: 0.6, gradient: ["#c8402f", "#6e5c3d"] },
  { id: "majlis", label: "Majlis hospitality", place: "Madinat Zayed", story: "majlis hospitality, gahwa and Emirati dishes", hook: "gahwa, dates and a family majlis welcome", nameWord: "Majlis", popularity: 0.7, gradient: ["#153349", "#0e5a66"] },
  { id: "coast", label: "Coast & pearling", place: "Al Mirfa", story: "the Al Dhafra coast and its pearl-diving past", hook: "pearl-diving tales by the sea", nameWord: "Lulu", popularity: 0.65, gradient: ["#0e5a66", "#13958f"] },
  { id: "stars", label: "Desert night sky", place: "the Hamim desert", story: "dark desert skies and the Bedouin star calendar", hook: "the old star names used to read the seasons", nameWord: "Suhail", popularity: 0.7, gradient: ["#0f2638", "#3e3585"] },
];

export const budgets = [
  { id: "low", label: "Under AED 15K", base: 9000 },
  { id: "mid", label: "AED 15K – 40K", base: 24000 },
  { id: "high", label: "AED 40K+", base: 48000 },
] as const;

export type BudgetId = (typeof budgets)[number]["id"];

const seasonDemand: Record<SeasonId, number> = {
  winter: 1,
  festivals: 1,
  autumn: 0.8,
  spring: 0.8,
  ramadan: 0.85,
  eid: 0.75,
  summer: 0.55,
};

export interface StudioResult {
  opportunity: Opportunity;
  score: number;
  reasons: string[];
  warnings: string[];
}

function round(n: number, step: number) {
  return Math.max(step, Math.round(n / step) * step);
}

export function generateConcept(ideaId: string, assetId: string, seasonId: SeasonId, budgetId: BudgetId): StudioResult {
  const idea = globalIdeas.find((g) => g.id === ideaId)!;
  const asset = localAssets.find((a) => a.id === assetId)!;
  const season = getSeason(seasonId);
  const budget = budgets.find((b) => b.id === budgetId)!;
  const seed = hash(`${ideaId}|${assetId}|${seasonId}|${budgetId}`);

  const warnings: string[] = [];
  let demand = seasonDemand[seasonId] * (0.6 + asset.popularity * 0.4);
  if (seasonId === "summer" && idea.outdoor) {
    demand *= 0.75;
    warnings.push("Summer heat: run it after sunset or move it indoors.");
  }
  if (seasonId === "summer" && assetId === "dates") demand *= 1.3; // date harvest + Liwa Date Festival

  // Year-round items sell beyond their headline season.
  const productLike = idea.category === "Heritage product";
  const activeMonths = productLike
    ? Array.from(new Set([...season.months, ...(season.months.map((m) => (m % 12) + 1))]))
    : season.months;

  const startup = round(budget.base * idea.costFactor, 500);
  const customers = Math.round((60 + (seed % 90)) * demand * (budgetId === "high" ? 1.6 : budgetId === "mid" ? 1.2 : 1));
  const price = round(idea.basePrice * (budgetId === "high" ? 1.25 : 1), 5);
  const monthlyRevenue = round(customers * price, 100);
  const monthlyCost = round(monthlyRevenue * (0.38 + (seed % 15) / 100), 100);

  const score = Math.min(96, Math.max(52, Math.round(48 + demand * 40 + asset.popularity * 8 - (warnings.length ? 6 : 0))));

  const suffix = pick(["", " Co.", " by Liwa 365"], seed);
  const title = `${asset.nameWord} ${idea.noun}${suffix}`.trim();

  const reasons = [
    `${idea.label} already work in ${idea.where}.`,
    `${asset.label}: one of Al Dhafra's strongest stories (${asset.story}).`,
    `${season.name} (${season.window}): ${season.note}`,
    productLike
      ? "Product format keeps selling online after visitors leave."
      : "After-visit offer turns one-time visitors into repeat customers.",
  ];

  const opportunity: Opportunity = {
    id: "custom",
    title,
    tagline: `${idea.label} reimagined around ${asset.label.toLowerCase()}`,
    category: idea.category,
    seasons: [seasonId],
    activeMonths,
    location: asset.place.replace(/^the /, "").replace(/^./, (c) => c.toUpperCase()),
    inspiration: { idea: idea.label, where: idea.where },
    localTwist: `Visitors ${idea.action}, shaped by ${asset.hook}. After they leave, they can ${idea.after}.`,
    description: `A ${season.name.toLowerCase()} business in ${asset.place} that takes a proven global format and roots it in ${asset.story}.`,
    forWhom: ["Al Dhafra youth (1–3 founders)", "Local families and producers as suppliers"],
    skills: ["Hospitality and English", "Social media", pick(["Event operations", "Product sourcing", "Guiding", "Bookings and payments"], seed, 1)],
    startupCostAED: startup,
    monthlyRevenueAED: monthlyRevenue,
    monthlyCostAED: monthlyCost,
    demand: {
      visitorsReached: round(customers * 20 * season.months.length, 500),
      score,
      signals: [`${season.name} visitor flow`, `${asset.label} appeal`, `${idea.label} trend`],
    },
    offer: { item: idea.offerItem, priceAED: price, unit: idea.unit },
    steps: [
      `Test the idea with 10 visitors in ${asset.place}`,
      "Confirm the licence and the site with the municipality",
      "Set up the brand and booking page on LIWA 365",
      `Launch ${season.window.startsWith("Approx") ? "before the season starts" : `for ${season.window}`}`,
    ],
    supporters: ["Al Dhafra Region Municipality", "Local youth and SME programmes"],
    icon: idea.icon,
    gradient: asset.gradient,
  };

  return { opportunity, score, reasons, warnings };
}

/* ------------------------------------------------------------------ */
/* Brand kit generator                                                 */
/* ------------------------------------------------------------------ */

export type Vibe = "heritage" | "modern" | "playful";

const wordsByIcon: Record<string, string[]> = {
  stars: ["Najma", "Suhail", "Thurayya"],
  palm: ["Nakhla", "Khalas", "Rutab"],
  moon: ["Hilal", "Qamar", "Layali"],
  gift: ["Hadiya", "Sadu", "Bushra"],
  sprout: ["Wahat", "Ghaf", "Nakheel"],
  compass: ["Darb", "Mazayna", "Rahla"],
  palette: ["Sadu", "Gharza", "Naseej"],
  store: ["Layali", "Souq", "Barza"],
  waves: ["Lulu", "Bahar", "Mirfa"],
  camera: ["Lahza", "Sura", "Ramla"],
  feather: ["Saqr", "Hurr", "Shaheen"],
  leaf: ["Nakheel", "Bidhra", "Ghaf"],
};

const suffixByCategory: Record<Category, string[]> = {
  Experience: ["Nights", "Trails", "Experiences"],
  Food: ["Kitchen", "Bar", "Table"],
  "Heritage product": ["Studio", "Atelier", "& Co."],
  Agritourism: ["Farm Stay", "Retreat", "Farms"],
  Hospitality: ["Majlis", "Gatherings", "House"],
  Service: ["Studio", "Collective", "Hosts"],
};

const palettes: Record<Vibe, Record<"cool" | "warm" | "green" | "night", string[]>> = {
  heritage: {
    cool: ["#0f2638", "#c9a24a", "#f5efe3", "#8a3b24"],
    warm: ["#6e3b1e", "#d9a441", "#f7ecd9", "#1f3b2f"],
    green: ["#24452f", "#c9a24a", "#f4efe2", "#7a3f1d"],
    night: ["#1b1846", "#d4a94a", "#f3ecdc", "#8e2f3f"],
  },
  modern: {
    cool: ["#0a1a28", "#13958f", "#f2f5f7", "#e0b84f"],
    warm: ["#1d1d1f", "#e07a2e", "#f7f4ef", "#2f6fa6"],
    green: ["#10261c", "#3a8a4f", "#f1f5f0", "#d98a12"],
    night: ["#0b0a1f", "#7d6ff0", "#f1f0fa", "#f0b44c"],
  },
  playful: {
    cool: ["#1d4f7a", "#ffb547", "#fff8ec", "#ff6b5a"],
    warm: ["#c8402f", "#ffc857", "#fff6ea", "#2a9d8f"],
    green: ["#2c6b3d", "#ffd166", "#f8fbef", "#ef476f"],
    night: ["#3e3585", "#ffb3c1", "#fbf7ff", "#ffd166"],
  },
};

function toneFor(o: Pick<Opportunity, "seasons" | "icon">): "cool" | "warm" | "green" | "night" {
  if (o.seasons.includes("ramadan") || o.icon === "stars" || o.icon === "moon") return "night";
  if (o.seasons.includes("summer") || o.icon === "palm" || o.icon === "store") return "warm";
  if (o.seasons.includes("spring") || o.icon === "sprout" || o.icon === "leaf") return "green";
  return "cool";
}

export interface BrandKit {
  names: string[];
  tagline: string;
  palette: string[];
  initials: string;
  voice: string;
  handle: string;
}

export function generateBrand(o: Opportunity, owner: string, vibe: Vibe): BrandKit {
  const seed = hash(`${o.id}|${o.title}|${owner}|${vibe}`);
  const words = wordsByIcon[o.icon] ?? ["Liwa", "Dhafra", "Ramla"];
  const suffixes = suffixByCategory[o.category];
  const first = owner.trim().split(/\s+/)[0] ?? "";
  const names = [
    `${pick(words, seed)} ${pick(suffixes, seed, 1)}`,
    `${pick(words, seed, 1)} ${vibe === "playful" ? "Club" : pick(suffixes, seed, 2)}`,
    first ? `${first}'s ${pick(suffixes, seed)}` : `Liwa ${pick(suffixes, seed, 2)}`,
  ];
  const seasonNames = o.seasons.map((s) => seasons.find((x) => x.id === s)?.name ?? s);
  const taglines: Record<Vibe, string[]> = {
    heritage: [`Rooted in Liwa. Made for every ${seasonNames[0].toLowerCase()}.`, `Al Dhafra's story, shared with you.`],
    modern: [`${o.offer.item}. Done the Liwa way.`, `Local. Seasonal. Unforgettable.`],
    playful: [`Come for the ${seasonNames[0].toLowerCase()}, stay for the stories.`, `Your Liwa moment starts here.`],
  };
  const voices: Record<Vibe, string> = {
    heritage: "Warm and respectful. Uses local names for places, dishes and traditions, explained in simple English.",
    modern: "Short, confident and clean. One idea per line, strong photos, few words.",
    playful: "Friendly and upbeat. Speaks to families and friends groups, invites them to share their moments.",
  };
  const name = names[0];
  return {
    names,
    tagline: pick(taglines[vibe], seed),
    palette: palettes[vibe][toneFor(o)],
    initials: name
      .split(/\s+/)
      .filter((w) => /^[A-Za-z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join(""),
    voice: voices[vibe],
    handle: `@${name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.liwa`,
  };
}

export function bookingCode(seed: string) {
  const h = hash(seed + Date.now());
  return `L365-${(h % 900000 + 100000).toString()}`;
}
