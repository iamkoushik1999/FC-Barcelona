# Blaugrana

An unofficial, fan-made site for FC Barcelona's men's first team: live fixtures, results and the LaLiga table, the squad, transfers, season-by-season history and news.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion** for animation and **Lenis** for smooth scrolling.

## Getting started

```bash
cp .env.example .env.local   # then add your FOOTBALL_DATA_API_KEY
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
npm run format
```

Get a free API key at <https://www.football-data.org/client/register>.

## How live data works

| Data                          | Source                                                | Refreshes     |
| ----------------------------- | ----------------------------------------------------- | ------------- |
| Fixtures, results, live score | football-data.org (`/teams/81/matches`)               | every 30–60 s |
| LaLiga table                  | football-data.org (`/competitions/PD/standings`)      | every 5 min   |
| Squad and coach               | football-data.org (`/teams/81`)\*                     | every 12 h    |
| Top scorer (history page)     | football-data.org (`/competitions/PD/scorers`)\*      | hourly        |
| News and transfer talk        | RSS: Football España, BBC Sport, Google News          | every 10 min  |
| Past seasons and trophies     | `src/data/history.ts`. Finished seasons never change. | n/a           |

\* football-data.org's pricing page lists squads and scorers as paid features, but the free key returned both in testing (December 2026). If the provider ever withholds them, the squad falls back to `src/data/players.ts` and the squad page says so. The free squad data has no shirt numbers or form, so numbers come from `players.ts` and the table's Form column hides itself.

**Freshness without hitting rate limits.** Pages use Next.js Incremental Static Regeneration: each page is cached and rebuilt in the background on a timer (`export const revalidate` in each page). Every API call goes through the Next data cache with its own window (`src/lib/config.ts`). However many people visit, the provider gets at most a few calls a minute, well inside the free plan's limit of 10 per minute.

**During a match**, the home page polls `/api/live` (our own endpoint, cached for 30 s) every 30 seconds while the tab is open, so the score updates without a reload. WebSockets aren't used because Vercel's serverless functions can't hold sockets open, and the free data feed doesn't push updates anyway.

**When a source is down**, that block shows a small notice and the rest of the page still renders.

### Live matches and sharing results

- **Live score.** While Barça are playing, a floating bar appears on every page (`LIVE · Barça 2–1 Man City`), and the home page and match page scores update every 30 s without a reload. The free plan sends the score and live/half-time status, but not the match minute or goal scorers, so those aren't shown. Scores can lag a few minutes.
- **Match pages.** Every fixture links to `/match/<id>/`, which shows the score, half-time score, venue and referee.
- **Sharing.** Finished matches get a share panel: the native share sheet (sends the image itself on phones), WhatsApp, X, Facebook, Telegram, Reddit, copy link, and PNG downloads. For a few hours after full time, the floating bar shows the result with a Share button.
- **Share images.** `/api/share-image/<id>/` renders a 1200×630 result card (also the Open Graph image, so pasted links preview properly). Add `?format=square` for a 1080×1080 version for Instagram. Fonts are in `assets/fonts` (SIL OFL).

### What's still written by hand

- `src/data/players.ts`: fan-written bios, La Masia pathway and captaincy, matched onto live squad players by name (with `aliases` for API name variants). Also used as the fallback squad.
- `src/data/transfers.ts`: the completed-deals ledger for the last window. Live transfer **headlines** appear below it from the news feeds.
- `src/data/history.ts`: finished seasons, trophy totals and the timeline. The current season's row is added live from the table.

### Swapping in a paid provider

Components depend only on the domain types in `src/types`. To use a different API (for example API-Football for transfers and player stats), write a new adapter alongside `src/lib/football-data/` that returns the same types, then point the pages at it.

## Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Home
│   ├── fixtures/           # Fixtures, results and the full LaLiga table
│   ├── squad/[slug]/       # Squad grid + one page per player (built on demand)
│   ├── transfers/          # Last window's deals + live transfer headlines
│   ├── history/            # Trophies, points chart, season table, timeline
│   ├── news/               # Live headlines from RSS
│   ├── api/live/           # Cached endpoint the browser polls during matches
│   ├── sitemap.ts / robots.ts
│   ├── template.tsx        # Page-transition wrapper
│   └── globals.css         # Tailwind v4 theme
├── components/             # art/ layout/ ui/ home/ fixtures/ table/ squad/ news/ history/
├── data/                   # Hand-written content (see above)
├── lib/
│   ├── football-data/      # API client, raw types, mappers to domain types
│   ├── news/               # RSS fetching, parsing, ranking
│   ├── config.ts           # Team id, cache windows, season helpers
│   ├── fixtures.ts         # Pure helpers shared by server and client
│   └── utils.ts
└── types/                  # Domain types
```

## Deploying

**Vercel (current host).** In **Project → Settings → Environment Variables**, add `FOOTBALL_DATA_API_KEY`, then redeploy. Every push to `main` deploys automatically. `vercel.json` adds the cache and security headers. The site URL is detected automatically. For a custom domain, also set `NEXT_PUBLIC_SITE_URL`.

**Netlify (alternative).** Netlify's Next.js runtime is detected automatically. Set the same environment variables.

After deploying, submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Images and legal

Site artwork is original SVG drawn in code: the stadium, player shirts, fallback news covers and the "B" roundel. Club crests (including Barça's) come from the data provider and appear only next to fixtures, scores and the table, to identify teams. The site's own "B" roundel, not the club crest, is used for its branding (header, footer, favicon) so it never presents itself as the official club site. News images belong to their publishers: we show the image the publisher includes in its own RSS feed and always link to the original article, never copying the full text. Player photos are not used: players are shown with original shirt artwork, which avoids image-rights questions around identifiable people.

This site is not affiliated with, endorsed by or connected to FC Barcelona.

Made by [Koushik Dutta](https://github.com/iamkoushik1999).

_Visca el Barça._
