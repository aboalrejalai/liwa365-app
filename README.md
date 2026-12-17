# LIWA 365

**Every Season. A New Opportunity.**

LIWA 365 is an AI-powered platform that gives Al Dhafra's youth exclusive, locally designed business opportunities for every season and occasion of the year. It turns global ideas and proven experiences into concepts inspired by Liwa's environment, culture and heritage, ready to adopt, launch and sell.

Built as an MVP for the **Tatweer Hackathon 2026, Track 2: Community ("From visitors to opportunities")**.

## Live Links

- **Website:** https://liwa365.vercel.app
- **Pitch Deck (12 slides):** https://liwa365.vercel.app/pitch
- **Video:** https://drive.google.com/file/d/1oQ724KDOIhUjWeOpLJ-qeSqmZk9GBi4R/view?usp=drivesdk

## What the MVP does

| Page | Route | What a judge can try |
| --- | --- | --- |
| Overview | `/` | The problem, how the platform works in 4 steps, what is open this month, featured opportunities |
| Season calendar | `/seasons` | Pick any month and see which opportunities are open; year-at-a-glance table |
| Opportunities | `/opportunities` | Search, sort and filter 12 ready-made opportunities by season and category |
| Opportunity page | `/opportunities/[id]` | How the AI adapted a global idea to Al Dhafra, season window, launch plan, business case, demand signals |
| Launch wizard | `/opportunities/[id]/launch` | 4 steps: you, AI brand kit (names, tagline, colours, social post), price and forecast, publish a live booking page |
| AI Studio | `/studio` | Pick a global idea, a local asset, a season and a budget, and get a new business concept you can adopt and launch |
| My ventures | `/my-ventures` | Founder dashboard: ventures, demo bookings, sales and visitors who asked to hear about the next season |
| Impact | `/impact` | Who benefits, what they gain, how it is measured, pilot targets, business model and roadmap |
| Pitch deck | `/pitch/index.html` | 12-slide pitch (static HTML in `public/pitch`). Arrow keys or click to move; press F for full screen |

The full journey (discover → adopt → brand → launch → sell → bring visitors back) works end to end in the browser.

## Real vs simulated

- **Real:** places in Al Dhafra, the season calendar, the Liwa Date Festival, Al Dhafra Festival and Liwa Festival, and the heritage elements (Al Sadu, falconry, camels, dates).
- **Simulated:** visitor numbers, costs, prices, revenue, demand scores and pilot targets. They are labelled "Simulated" in the app and are not official statistics or income promises.
- **AI:** the AI Studio and the brand kit run offline on rules and templates, so the demo works with no API key. The production version would use a language model with live market and visitor data.
- Ventures and bookings are saved in the visitor's browser (`localStorage`) only. No payment is taken.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- lucide-react icons
- No database, no environment variables, no external API keys

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint
```

## Deploy on Vercel

1. Push this folder to a new **public** GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the defaults (Framework: Next.js). No environment variables are needed.
4. Press **Deploy**.

## Project structure

```
src/
  app/            pages (App Router)
  components/     shared UI (nav bar, cards, storefront, logo)
  data/           seasons and the 12 opportunities
  lib/            maths (finance), offline AI generators, browser storage
public/
  pitch/          the pitch deck (index.html + assets), served as-is at /pitch/index.html
```

To add an opportunity, add an object to `src/data/opportunities.ts`. Its page, launch wizard and calendar entry are created automatically.

## Team

Tatweer Hackathon 2026, Track 2: Community.
