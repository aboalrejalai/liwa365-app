// LIWA 365 demo dataset.
// Places, seasons and festivals are real parts of Al Dhafra's calendar. Every number here
// (visitors, costs, revenue, demand scores) is a SIMULATION for the hackathon MVP,
// not an official statistic, a quote or a promise of income.

export type SeasonId = "winter" | "spring" | "summer" | "autumn" | "ramadan" | "eid" | "festivals";
export type Category = "Experience" | "Food" | "Heritage product" | "Agritourism" | "Hospitality" | "Service";

export interface Season {
  id: SeasonId;
  name: string;
  months: number[]; // 1-12
  window: string;
  note: string;
  tone: { bg: string; text: string; dot: string };
}

export const seasons: Season[] = [
  {
    id: "winter",
    name: "Winter",
    months: [12, 1, 2],
    window: "Dec – Feb",
    note: "Peak desert season: cool nights, camping, dune drives and the big festivals.",
    tone: { bg: "#e4eef7", text: "#1d4f7a", dot: "#2f6fa6" },
  },
  {
    id: "spring",
    name: "Spring",
    months: [3, 4, 5],
    window: "Mar – May",
    note: "Mild days, desert blooms, school holidays and family day trips.",
    tone: { bg: "#e3f1e5", text: "#2c6b3d", dot: "#3a8a4f" },
  },
  {
    id: "summer",
    name: "Summer",
    months: [6, 7, 8],
    window: "Jun – Aug",
    note: "Date harvest and the Liwa Date Festival. Activity moves to evenings and indoors.",
    tone: { bg: "#fcf0da", text: "#8f5a06", dot: "#d98a12" },
  },
  {
    id: "autumn",
    name: "Autumn",
    months: [9, 10, 11],
    window: "Sep – Nov",
    note: "Weather turns, camping season opens, farms and coast welcome visitors again.",
    tone: { bg: "#f4e6dc", text: "#7a3f1d", dot: "#b5612c" },
  },
  {
    id: "ramadan",
    name: "Ramadan",
    months: [2, 3],
    window: "Approx. Feb 8 – Mar 9, 2027",
    note: "Iftar and suhoor gatherings, night markets, giving and family evenings. Dates follow the moon.",
    tone: { bg: "#e8e5f6", text: "#3e3585", dot: "#5b4fc4" },
  },
  {
    id: "eid",
    name: "Eid",
    months: [3, 5],
    window: "Approx. Mar 10 & May 16, 2027",
    note: "Eid al-Fitr and Eid al-Adha: gifts, family outings, short trips. Dates follow the moon.",
    tone: { bg: "#ddf3f1", text: "#0e5a66", dot: "#13958f" },
  },
  {
    id: "festivals",
    name: "Festivals",
    months: [7, 12, 1],
    window: "Jul · Dec – Jan",
    note: "Liwa Date Festival (summer), Al Dhafra Festival and the Liwa Festival at Moreeb Dune (winter).",
    tone: { bg: "#fbe7e3", text: "#9c2f21", dot: "#c8402f" },
  },
];

export interface Opportunity {
  id: string;
  title: string;
  tagline: string;
  category: Category;
  seasons: SeasonId[];
  activeMonths: number[]; // months the business actively sells
  location: string;
  inspiration: { idea: string; where: string };
  localTwist: string;
  description: string;
  forWhom: string[];
  skills: string[];
  startupCostAED: number;
  monthlyRevenueAED: number; // average revenue in an active month (simulated)
  monthlyCostAED: number; // average running cost in an active month (simulated)
  demand: { visitorsReached: number; score: number; signals: string[] }; // simulated
  offer: { item: string; priceAED: number; unit: string };
  steps: string[];
  supporters: string[]; // potential supporters, not confirmed partners
  icon: string; // lucide icon key, see components/OppIcon
  gradient: [string, string];
}

export const opportunities: Opportunity[] = [
  {
    id: "liwa-dark-sky-nights",
    title: "Liwa Dark Sky Nights",
    tagline: "Stargazing camp on the edge of the Empty Quarter",
    category: "Experience",
    seasons: ["winter", "autumn", "festivals"],
    activeMonths: [10, 11, 12, 1, 2, 3],
    location: "Moreeb Dune area, Liwa",
    inspiration: { idea: "Dark-sky astro-tourism camps", where: "Atacama Desert, Chile" },
    localTwist:
      "Telescope sessions paired with the Bedouin star calendar, Arabic coffee by the fire and stories of desert navigation by the stars.",
    description:
      "A small evening camp with 2 telescopes, majlis seating and a guided sky tour. Guests learn the old star names used to time seasons, rains and travel across the sands.",
    forWhom: ["Young guides who love astronomy", "Friends teams of 2–3"],
    skills: ["Guiding and storytelling", "Basic astronomy (2-week course)", "Hospitality"],
    startupCostAED: 38000,
    monthlyRevenueAED: 21600,
    monthlyCostAED: 7800,
    demand: {
      visitorsReached: 18000,
      score: 88,
      signals: ["Winter camping peak at Moreeb", "Dark skies away from city lights", "Global rise of astro-tourism"],
    },
    offer: { item: "Night sky session", priceAED: 180, unit: "per guest" },
    steps: [
      "Pick a camp spot and confirm permits with the municipality",
      "Buy 2 telescopes, lighting-free seating and a fire pit",
      "Train 2 guides on the sky tour and the Bedouin star names",
      "Open bookings on LIWA 365 for weekends in October",
    ],
    supporters: ["Al Dhafra Region Municipality", "Local astronomy clubs"],
    icon: "stars",
    gradient: ["#0f2638", "#3e3585"],
  },
  {
    id: "liwa-date-flight",
    title: "Liwa Date Flight",
    tagline: "A tasting bar for Liwa's date varieties",
    category: "Food",
    seasons: ["summer", "festivals", "ramadan"],
    activeMonths: [6, 7, 8, 2, 3, 12],
    location: "Liwa Date Festival grounds and Mezaira'a",
    inspiration: { idea: "Tasting flights and producer tours", where: "Napa Valley, USA" },
    localTwist:
      "Guests taste 6 Liwa date varieties from named family farms, paired with gahwa, and leave with a box they can reorder online after they go home.",
    description:
      "A pop-up tasting counter during the Liwa Date Festival that turns into an online shop the rest of the year, so farms keep selling after visitors leave.",
    forWhom: ["Farm families", "Youth who manage the stall and online orders"],
    skills: ["Customer service", "Food handling", "Social media"],
    startupCostAED: 22000,
    monthlyRevenueAED: 26000,
    monthlyCostAED: 11500,
    demand: {
      visitorsReached: 75000,
      score: 91,
      signals: ["Liwa Date Festival every July", "Ramadan date demand", "Repeat online orders from past visitors"],
    },
    offer: { item: "Six-variety tasting flight", priceAED: 45, unit: "per flight" },
    steps: [
      "Sign 3–5 family farms as suppliers",
      "Design the tasting card and reorder box",
      "Apply for a stall at the next Liwa Date Festival",
      "Switch on online reorders on LIWA 365 after the festival",
    ],
    supporters: ["Liwa date farmers", "Festival organisers"],
    icon: "palm",
    gradient: ["#6e5c3d", "#d98a12"],
  },
  {
    id: "ramadan-dune-ghabga",
    title: "Ramadan Dune Ghabga",
    tagline: "Suhoor nights under the dunes",
    category: "Hospitality",
    seasons: ["ramadan"],
    activeMonths: [2, 3],
    location: "Hamim and Liwa dunes",
    inspiration: { idea: "Iftar night markets", where: "Istanbul, Türkiye" },
    localTwist:
      "A ghabga tent with Emirati suhoor dishes cooked by local families, traditional games and a small stall for home producers.",
    description:
      "A 30-night seasonal venue for families and groups. Home cooks supply the menu, youth run bookings, seating and the stall area.",
    forWhom: ["Youth event teams", "Home cooks and family kitchens"],
    skills: ["Event management", "Catering coordination", "Bookings"],
    startupCostAED: 45000,
    monthlyRevenueAED: 64000,
    monthlyCostAED: 31000,
    demand: {
      visitorsReached: 9000,
      score: 84,
      signals: ["Ramadan family gatherings", "Short drive from Madinat Zayed", "Few venues outside the cities"],
    },
    offer: { item: "Suhoor table for 6", priceAED: 540, unit: "per table" },
    steps: [
      "Rent a ghabga tent and secure the site",
      "Agree a fixed menu with 4 home cooks",
      "Open table bookings 3 weeks before Ramadan",
      "Run a 30-night schedule with a youth crew",
    ],
    supporters: ["Home-business programmes", "Al Dhafra Region Municipality"],
    icon: "moon",
    gradient: ["#3e3585", "#0f2638"],
  },
  {
    id: "dhafra-omiyage",
    title: "Dhafra Omiyage",
    tagline: "Heritage gift boxes for Eid and festivals",
    category: "Heritage product",
    seasons: ["eid", "festivals", "winter"],
    activeMonths: [3, 5, 12, 1],
    location: "Madinat Zayed, shipped across the UAE",
    inspiration: { idea: "Omiyage regional gift culture", where: "Japan" },
    localTwist:
      "Each box tells one Al Dhafra story: dates, Sadu-woven sleeves, local honey and a printed card about the place it comes from.",
    description:
      "Curated gift boxes made with local producers, sold at festivals and online for Eid, weddings and corporate gifts.",
    forWhom: ["Young designers", "Women producers and craft families"],
    skills: ["Packaging design", "Sourcing", "Online selling"],
    startupCostAED: 18000,
    monthlyRevenueAED: 24000,
    monthlyCostAED: 12000,
    demand: {
      visitorsReached: 40000,
      score: 79,
      signals: ["Eid gifting peaks twice a year", "Festival souvenir demand", "Corporate gift orders"],
    },
    offer: { item: "Eid heritage box", priceAED: 165, unit: "per box" },
    steps: [
      "Choose 4 local products and producers",
      "Design the box and the story cards",
      "Take Eid pre-orders 4 weeks ahead",
      "Add a corporate order form for companies",
    ],
    supporters: ["Local craft associations", "Home-business programmes"],
    icon: "gift",
    gradient: ["#13958f", "#0e5a66"],
  },
  {
    id: "oasis-farm-stay",
    title: "Oasis Farm Stay",
    tagline: "A weekend on a working Liwa date farm",
    category: "Agritourism",
    seasons: ["autumn", "winter", "spring"],
    activeMonths: [10, 11, 12, 1, 2, 3, 4],
    location: "Liwa Oasis farms",
    inspiration: { idea: "Agriturismo farm stays", where: "Tuscany, Italy" },
    localTwist:
      "Guests sleep in a farm majlis, help with palm care, cook with the family and take home dates they picked.",
    description:
      "Family farms host small groups on weekends. LIWA 365 handles the booking, the house rules and the guest reviews.",
    forWhom: ["Farm families", "Youth who host and guide"],
    skills: ["Hosting", "Farm knowledge", "Cleaning and upkeep"],
    startupCostAED: 30000,
    monthlyRevenueAED: 18400,
    monthlyCostAED: 6400,
    demand: {
      visitorsReached: 12000,
      score: 76,
      signals: ["City families seeking quiet weekends", "Interest in farm-to-table", "Under-used farm space outside harvest"],
    },
    offer: { item: "Weekend farm stay", priceAED: 460, unit: "per night" },
    steps: [
      "Prepare a guest majlis and washroom on the farm",
      "Write house rules and a weekend plan",
      "Get a holiday-home permit",
      "Open weekend bookings from October",
    ],
    supporters: ["Liwa date farmers", "Tourism licensing authority"],
    icon: "sprout",
    gradient: ["#3a8a4f", "#0e5a66"],
  },
  {
    id: "majlis-camel-trail",
    title: "Majlis & Camel Trail",
    tagline: "Slow camel walks with camel-breeder stories",
    category: "Experience",
    seasons: ["festivals", "winter"],
    activeMonths: [11, 12, 1, 2],
    location: "Madinat Zayed, near the Al Dhafra Festival",
    inspiration: { idea: "Nomad family experiences", where: "Mongolia" },
    localTwist:
      "A one-hour camel walk with a young breeder, then a majlis visit to hear how camels are judged at the Al Dhafra Festival.",
    description:
      "Built for festival visitors who want more than watching: a small-group walk and a seat in a real breeder's majlis.",
    forWhom: ["Camel-owning families", "Young guides"],
    skills: ["Animal handling", "Guiding in English", "Safety"],
    startupCostAED: 15000,
    monthlyRevenueAED: 19500,
    monthlyCostAED: 7000,
    demand: {
      visitorsReached: 30000,
      score: 82,
      signals: ["Al Dhafra Festival crowds", "Interest from international visitors", "Few guided camel experiences"],
    },
    offer: { item: "Camel trail + majlis", priceAED: 150, unit: "per guest" },
    steps: [
      "Agree routes and safety rules with 2 breeder families",
      "Train guides on the festival story",
      "List time slots during festival weeks",
      "Collect visitor contacts for next year's festival",
    ],
    supporters: ["Camel breeders", "Festival organisers"],
    icon: "compass",
    gradient: ["#a48d63", "#6e5c3d"],
  },
  {
    id: "sadu-craft-studio",
    title: "Sadu Craft Studio",
    tagline: "Hands-on Al Sadu weaving workshops",
    category: "Heritage product",
    seasons: ["spring", "winter", "autumn"],
    activeMonths: [10, 11, 12, 1, 2, 3, 4],
    location: "Ghayathi and Madinat Zayed",
    inspiration: { idea: "Weekend craft workshops", where: "Copenhagen, Denmark" },
    localTwist:
      "Visitors weave a small Sadu piece with a master weaver and leave with their own bookmark or coaster, plus the story of the pattern.",
    description:
      "Two-hour workshops for visitors and schools, with a shop of finished pieces made by local weavers.",
    forWhom: ["Women weavers", "Youth who run bookings and the shop"],
    skills: ["Al Sadu weaving", "Teaching", "Online shop"],
    startupCostAED: 12000,
    monthlyRevenueAED: 14400,
    monthlyCostAED: 5200,
    demand: {
      visitorsReached: 15000,
      score: 73,
      signals: ["Al Sadu is on UNESCO's intangible heritage list", "School trips", "Craft souvenir demand"],
    },
    offer: { item: "Sadu weaving workshop", priceAED: 120, unit: "per guest" },
    steps: [
      "Partner with 2 master weavers",
      "Prepare 10 small looms and wool kits",
      "Offer school packages each term",
      "Sell finished pieces online all year",
    ],
    supporters: ["Local craft associations", "Schools in Al Dhafra"],
    icon: "palette",
    gradient: ["#c8402f", "#6e5c3d"],
  },
  {
    id: "liwa-summer-night-souq",
    title: "Liwa Summer Night Souq",
    tagline: "A cool-hour evening market in date season",
    category: "Food",
    seasons: ["summer", "festivals"],
    activeMonths: [6, 7, 8],
    location: "Mezaira'a, Liwa",
    inspiration: { idea: "Night markets", where: "Taipei, Taiwan" },
    localTwist:
      "From 8 pm to midnight when it cools down: date desserts, gahwa, local produce and kids' activities, timed around the Liwa Date Festival.",
    description:
      "A weekly evening market that keeps families and festival visitors in Liwa after dark and gives home producers a summer stall.",
    forWhom: ["Youth market organisers", "Home producers"],
    skills: ["Event operations", "Vendor management", "Marketing"],
    startupCostAED: 26000,
    monthlyRevenueAED: 22000,
    monthlyCostAED: 9500,
    demand: {
      visitorsReached: 25000,
      score: 70,
      signals: ["Festival visitors stay later", "Little to do on summer evenings", "Home producers need outlets"],
    },
    offer: { item: "Vendor stall", priceAED: 350, unit: "per night" },
    steps: [
      "Secure a shaded, lit site with power",
      "Sign 15 vendors for weekly nights",
      "Promote with the date festival",
      "Sell stall slots on LIWA 365",
    ],
    supporters: ["Al Dhafra Region Municipality", "Home-business programmes"],
    icon: "store",
    gradient: ["#d98a12", "#c8402f"],
  },
  {
    id: "mirfa-mangrove-kayak",
    title: "Mirfa Coast Kayak",
    tagline: "Calm-water kayak tours on the Al Dhafra coast",
    category: "Experience",
    seasons: ["autumn", "spring", "winter"],
    activeMonths: [10, 11, 12, 1, 2, 3, 4],
    location: "Al Mirfa coast",
    inspiration: { idea: "Guided coastal kayak tours", where: "Krabi, Thailand" },
    localTwist:
      "Sunrise paddles along the Mirfa shore with stories of pearl diving and fishing life, ending with a fisherman's breakfast.",
    description:
      "A small fleet of kayaks with trained youth guides, sold to day trippers and families on the way to the coast.",
    forWhom: ["Young guides who swim and paddle", "Fishing families"],
    skills: ["Water safety and first aid", "Guiding", "Equipment care"],
    startupCostAED: 34000,
    monthlyRevenueAED: 17600,
    monthlyCostAED: 6100,
    demand: {
      visitorsReached: 11000,
      score: 68,
      signals: ["Coastal day trips in mild months", "Interest in eco-tourism", "Sea heritage stories"],
    },
    offer: { item: "Sunrise kayak tour", priceAED: 160, unit: "per guest" },
    steps: [
      "Buy 8 kayaks and safety gear",
      "Certify guides in water safety",
      "Agree launch points with the municipality",
      "Open weekend sunrise slots",
    ],
    supporters: ["Al Dhafra Region Municipality", "Fishing community"],
    icon: "waves",
    gradient: ["#0e5a66", "#13958f"],
  },
  {
    id: "festival-photo-host",
    title: "Festival Photo Host",
    tagline: "Local hosts and photographers for festival visitors",
    category: "Service",
    seasons: ["festivals", "winter"],
    activeMonths: [12, 1, 7],
    location: "Moreeb Dune, Madinat Zayed and Liwa",
    inspiration: { idea: "Photo-walk hosts", where: "Cappadocia, Türkiye" },
    localTwist:
      "Young Dhafra photographers guide visitors to the best dune and festival spots and deliver edited photos the same night.",
    description:
      "Bookable 90-minute photo walks during the Liwa Festival, Al Dhafra Festival and the Date Festival.",
    forWhom: ["Young photographers", "Content creators"],
    skills: ["Photography", "Editing", "Guiding"],
    startupCostAED: 9000,
    monthlyRevenueAED: 16200,
    monthlyCostAED: 3600,
    demand: {
      visitorsReached: 60000,
      score: 80,
      signals: ["Large festival crowds", "Visitors want shareable photos", "Low start-up cost"],
    },
    offer: { item: "90-minute photo walk", priceAED: 270, unit: "per group" },
    steps: [
      "Build a portfolio of 20 Liwa shots",
      "Map 5 safe photo spots",
      "List slots for festival weeks",
      "Offer a print add-on",
    ],
    supporters: ["Festival organisers", "Local creative youth groups"],
    icon: "camera",
    gradient: ["#153349", "#11707c"],
  },
  {
    id: "falcon-hour",
    title: "Falcon Hour",
    tagline: "Meet a falconer, hold a falcon",
    category: "Experience",
    seasons: ["winter", "spring", "eid"],
    activeMonths: [11, 12, 1, 2, 3, 4, 5],
    location: "Qasr Al Sarab road, Liwa",
    inspiration: { idea: "Falconry experience days", where: "United Kingdom" },
    localTwist:
      "A young falconer shows how falcons are trained and cared for in Emirati tradition. Guests hold a falcon and learn the hunting calls.",
    description:
      "45-minute sessions for families and hotel guests, with an add-on for Eid family outings.",
    forWhom: ["Young falconers", "Families with falcons"],
    skills: ["Falconry", "Animal welfare", "Public speaking"],
    startupCostAED: 20000,
    monthlyRevenueAED: 15000,
    monthlyCostAED: 5000,
    demand: {
      visitorsReached: 14000,
      score: 74,
      signals: ["Hotel guests near Liwa", "Eid family outings", "Iconic Emirati heritage"],
    },
    offer: { item: "Falcon Hour session", priceAED: 125, unit: "per guest" },
    steps: [
      "Agree welfare rules and a session plan",
      "Set up a shaded demonstration area",
      "Partner with 2 nearby hotels",
      "List weekend and Eid slots",
    ],
    supporters: ["Falconry clubs", "Hotels near Liwa"],
    icon: "feather",
    gradient: ["#6e5c3d", "#153349"],
  },
  {
    id: "nakheel-care",
    title: "Nakheel Care",
    tagline: "Date-palm skincare made in Liwa",
    category: "Heritage product",
    seasons: ["winter", "spring", "summer", "autumn"],
    activeMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    location: "Liwa, sold online across the UAE",
    inspiration: { idea: "Skincare from local ingredients", where: "Jeju, South Korea" },
    localTwist:
      "Soaps and balms made with date-seed oil and Liwa honey, with the farm's name on every label. A year-round income line for farm families.",
    description:
      "A small product line sold at festivals and online, so the region earns from visitors long after the season ends.",
    forWhom: ["Farm families", "Youth who run the brand online"],
    skills: ["Product making (with a licensed lab)", "Branding", "E-commerce"],
    startupCostAED: 28000,
    monthlyRevenueAED: 12500,
    monthlyCostAED: 5400,
    demand: {
      visitorsReached: 50000,
      score: 72,
      signals: ["Interest in natural products", "Date-seed waste from farms", "Gifting all year"],
    },
    offer: { item: "Date-seed oil balm", priceAED: 65, unit: "per jar" },
    steps: [
      "Work with a licensed lab on 3 products",
      "Collect date seeds from partner farms",
      "Register the products for sale",
      "Launch online and at the next festival",
    ],
    supporters: ["Liwa date farmers", "Licensed cosmetic labs"],
    icon: "leaf",
    gradient: ["#3a8a4f", "#a48d63"],
  },
];

export const categories: Category[] = ["Experience", "Food", "Heritage product", "Agritourism", "Hospitality", "Service"];

export const DEMO_NOTICE =
  "Hackathon MVP. Places, seasons and festivals are real; visitor numbers, costs, revenue and demand scores are simulated for demonstration and are not official statistics or income promises.";
