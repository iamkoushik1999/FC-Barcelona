# Blaugrana

An unofficial, fan-made site for FC Barcelona's men's first team: fixtures and results, the squad, transfers, season-by-season history and news.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion** for animation and **Lenis** for smooth scrolling. The site is exported as plain static HTML, so it is fast, cheap to host and easy for search engines to crawl.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → ./out
npm run start      # preview ./out locally
npm run lint
npm run format
```

## Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Home
│   ├── fixtures/           # Fixtures & results
│   ├── squad/[slug]/       # Squad grid + one page per player
│   ├── transfers/
│   ├── history/            # Trophy cabinet, points chart, season table, timeline
│   ├── news/[slug]/        # News list + article pages
│   ├── sitemap.ts          # /sitemap.xml
│   ├── robots.ts           # /robots.txt
│   ├── template.tsx        # Page-transition wrapper
│   └── globals.css         # Tailwind v4 theme (club colours, fonts, keyframes)
├── components/
│   ├── art/                # Hand-made SVG artwork (stadium, shirts, covers)
│   ├── layout/             # Header, Footer, SmoothScroll, nav config
│   ├── ui/                 # Container, Reveal, Counter, PageHero, SectionHeading
│   ├── home/ fixtures/ squad/ news/ history/   # Components for each feature
├── data/                   # ← All site content lives here
├── hooks/                  # useClientNow (hydration-safe clock)
├── lib/                    # Utilities (formatting, site config)
└── types/                  # Shared TypeScript types
scripts/
└── flatten-segments.mjs    # Post-build fix for Next 16 static-export prefetch paths
```

## Updating content

Everything is plain TypeScript in `src/data/`. There's no CMS or database.

| What                      | File                | How                                                       |
| ------------------------- | ------------------- | --------------------------------------------------------- |
| A match result            | `data/fixtures.ts`  | Add `score: [barça, opponent]` to the fixture             |
| A new fixture or kick-off | `data/fixtures.ts`  | Add an entry (dates in UTC); remove `timeTbc` once known  |
| The league table summary  | `data/fixtures.ts`  | Edit `leagueSnapshot`                                     |
| Squad changes             | `data/players.ts`   | Add or remove a player; their page is generated for you   |
| Transfers                 | `data/transfers.ts` | `arrivals` / `departures`                                 |
| A finished season         | `data/history.ts`   | Add it at the top of `seasons`, bump `trophyCabinet`      |
| A news article            | `data/news.ts`      | Add an article; `cover` picks one of the generated covers |

The countdown, form guide, ticker and the upcoming/results split are worked out in the visitor's browser from these files, so they stay correct between deploys.

## Deploying

**Vercel (current host).** Import the repo and Vercel detects Next.js on its own. Every push to `main` deploys. `vercel.json` adds the cache and security headers.
The site URL comes from Vercel's production domain automatically. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` in **Project → Settings → Environment Variables** and redeploy.

**Netlify (alternative).** `netlify.toml` is ready: import the repo and set `NEXT_PUBLIC_SITE_URL`.

After the first deploy, submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Images and legal

All artwork is original SVG drawn in code: the stadium, the player shirts, the article covers and the site's "B" roundel. The site does **not** use the official club crest, player photographs or other third-party imagery, which are protected by copyright or trademark. If you add real photos, use only images you have the rights to.

This site is not affiliated with, endorsed by or connected to FC Barcelona.

_Visca el Barça._
