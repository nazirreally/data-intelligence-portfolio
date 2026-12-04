# Personal Data Intelligence Platform — V0.3
Obsidian Minimal, static multipage portfolio on Cloudflare Workers. No new paid infrastructure.
## Pages
- Home: network globe with Natural Earth coastline overlay, workspace navigation, selected evidence.
- /projects/: 10 documented project repositories, local search and category filters.
- /intelligence/: World Bank WDI country-year choropleth, coverage, ranking, table and CSV; missing observations stay missing. Natural Earth 1:110m geometry with ISO numeric-to-alpha3 join. Data is not live economic reporting; snapshots identify retrieval time.
- /engineering/: clickable documented Rideshare Lakehouse lineage and historical test evidence.
- /lab/: genuine SQLite WebAssembly inside disposable browser worker, synthetic retail schema, optional 2023 World Bank GDP import, cancellation, timeout, output cap.
- /blog/: three source-linked technical notes and individual article pages.
- /about/ and /cv/: project-based public profile; no fabricated employment or credentials; printable profile.
- /workbench/: preserved V0.2 interactive demo including public GitHub event sample, synthetic BI and risk illustration.
## Build/deploy
Node 22.12+; npm install; npm run build:static; npx wrangler deploy. Cloudflare existing build command remains npm run build:static. Static builder copies pages, vendors pinned SQLite assets, generates Natural Earth map/globe geography, tests SQLite and checks JS syntax. Optional World Bank 2023 snapshots have a 10s timeout; if unavailable browser requests the public API and shows explicit errors. For local preview run python -m http.server 8000 --directory dist. Static build is authoritative; npm run build (Astro) is not the complete deployment path.
## Sources
World Bank API https://datahelpdesk.worldbank.org/knowledgebase/articles/889392 ; Natural Earth https://www.naturalearthdata.com/ via world-atlas 2.0.2; SQLite via sql.js 1.13.0; project evidence via linked repositories. No precise visitor locations, tracking scripts or credentials. Globe links are illustrative. Geographic boundaries generalized, not a legal boundary statement.
## Security and limitations
CSP restricts external fetches to GitHub and World Bank; WebAssembly enabled for SQLite, same-origin worker. Queries local, no backend database, and no production SLA claims. Native Python/R, full verified employment CV, full contribution calendar and mobile/browser performance/security verification remain future work.

## V0.4 candidate
Energy intelligence, historical country comparisons, map navigation, paginated search and sort, SQL highlighting, schema previews, query timing, CSV, charts and responsive workspace navigation. No paid services. Run npm test and npm run build:static; browser CI must pass before promotion. API failure is explicit; no invented observations.

## V0.5 candidate
Ten source-linked case studies, original repository visual assets (Netflix visual summary and lakehouse architecture, not screenshots), demo gallery with published dashboard links, skills evidence, printable CV and text download, contact route and grouped workspace navigation. Public email/LinkedIn and unverified employment/certifications omitted. Build generates canonical metadata, social SVG, robots.txt and sitemap for the current workers.dev origin; set PUBLIC_SITE_URL when migrating to a custom domain. SVG social previews may not be supported by all platforms. Existing analytics and SQL retained. Run unit tests, static build and browser regression tests before release.

## V0.5.1 icon system
Self-hosted SVG brand assets from Simple Icons 11.15.0, and semantic interface icons from Lucide Static 0.468.0. SQL uses a database icon; where a brand is absent in the pinned library the build uses a clearly documented semantic fallback. See /assets/icons/manifest.json for exact sources. Technology labels remain visible; icons are decorative for screen readers. No external CDN or extra paid hosting. Icons are applied at build time to navigation, links, selected controls, workspace cards and headings. Build and browser tests check asset availability and preserved interactions.
