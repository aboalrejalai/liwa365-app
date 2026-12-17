# LIWA 365

**Every Season. A New Opportunity.**

LIWA 365 is an AI-powered platform that gives Al Dhafra's youth exclusive, locally designed business opportunities for every season and occasion of the year. It turns global ideas and proven experiences into concepts inspired by Liwa's environment, culture and heritage, ready to adopt, launch and sell.

Built as an MVP for the **Tatweer Hackathon 2026, Track 2: Community ("From visitors to opportunities")**.

## Live Links

- **Website:** https://liwa365.vercel.app
- **Pitch Deck (12 slides):** https://liwa365.vercel.app/pitch
- **Video:** https://drive.google.com/file/d/1oQ724KDOIhUjWeOpLJ-qeSqmZk9GBi4R/view?usp=drivesdk

## Our Commitment to Al Dhafra Region and Its Community

Our project, LIWA 365, is designed specifically for Al Dhafra Region. We are committed to building and operating the project within the region, creating long-term value for its communities, local businesses, and young people.

Our vision goes beyond providing a digital platform. We aim to establish a year-round ecosystem that empowers Al Dhafra’s youth by connecting them with exclusive opportunities, entrepreneurship, local events, tourism, and business development.

We want local youth to become active participants in the region’s economic growth, not simply beneficiaries. The platform will help young entrepreneurs, farmers, local producers, and family-owned businesses showcase their products, reach new customers, and generate income throughout all seasons.

Our team also has previous experience collaborating in Al Dhafra through camel festival-related business activities. This experience has helped us develop an understanding of the region’s heritage, business environment, and community dynamics. We have also established relationships with young people from the region, giving us a valuable local connection and a foundation for community engagement and future collaboration.

Our approach is built on working with the community, understanding its actual needs, and developing opportunities alongside local youth rather than imposing solutions from outside.

This direction aligns with Abu Dhabi’s ongoing efforts to empower Al Dhafra’s youth, strengthen entrepreneurship, and expand community participation.

Our commitment is clear: Al Dhafra is not just a target market for LIWA 365; it is where we intend to build our impact, create opportunities, and grow together with its people.

- **Reference:** https://www.mediaoffice.abudhabi/en/topic/al-dhafra-festival/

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
