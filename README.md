# Personal Data Intelligence Platform — v0.2

Second interactive release of the Obsidian Minimal portfolio. Static front end, no paid services or secrets required. Actual linked GitHub projects, project filters, draggable globe, synthetic retail dashboard with real aggregations/CSV export, illustrative risk model and technical notes. No claims of live pipeline metrics, trained ML, certifications or real customer data.

## Run locally
Install Node.js 22.12+; run `npm install` and `npm run dev`. For production `npm run build`. The initial source also supports `npm run build:static` without dependencies; run `python -m http.server 8000 --directory dist` to preview the output. This fallback is only for the current plain HTML page, not later Astro component features.

## GitHub
Create an empty repository named `data-intelligence-portfolio` under `nazirreally`. Choose visibility yourself (public makes code inspectable). From this extracted folder, run:

```bash
git init -b main
git add .
git commit -m "Build first interactive portfolio release"
git remote add origin https://github.com/nazirreally/data-intelligence-portfolio.git
git push -u origin main
```

## Cloudflare
Open https://dash.cloudflare.com/ → Workers & Pages → Create application → import GitHub repository. Choose main branch, build command `npm run build`, deployment command `npx wrangler deploy`, root directory `/`. The worker name must match `wrangler.jsonc`. Deploy to the free workers.dev subdomain before purchasing/connecting a custom domain. If dependency installation or Astro build fails, use `npm run build:static` as build command for this version. Alternatively run `npm install`, `npm run build`, `npx wrangler login`, `npm run deploy` locally. Cloudflare account authorization is required. Verify deployment URL and response headers. The static asset headers are defined in `public/_headers`; revisit CSP when adding BI embeds or external APIs.

## Next iterations
React/Tailwind/Three.js components as justified; actual GitHub API stats via cached Worker; dedicated MDX blog pages; verified CV; DuckDB-Wasm playground; real project dashboards; optional AWS/VPS only when needed. Maintain the free-hosting-first budget. No external libraries loaded in the current browser runtime. Review the text and project descriptions before public launch. No analytics tracking in v0.1.

## V0.2 features
- Canvas perspective network globe with drag, parallax, pause, reduced-motion support and offscreen animation suspension. Nodes are illustrative.
- Technology ecosystem with filters and source-evidence links.
- Public GitHub REST API data: public repo count, stars and primary language count of up to 100 fetched repositories, up to 100 recent public events and an observed-event heatmap. This is **not** a full GitHub contribution calendar. No tokens or private data. Requests are made from the browser on section visibility or refresh; rate-limit or network failures are explicit. The CSP permits api.github.com.
- Synthetic BI studio with market, year and month filters, monthly drill-down, revenue-share donut, profit trend, schematic market geography, table and filtered CSV export.
- Clickable local Rideshare Lakehouse lineage and historical CI run linked from the source README. No live production metrics.
- Existing browser-based risk illustration and notes retained.
- Keep Cloudflare build command `npm run build:static`; build runs Node syntax checks on both scripts. No paid services added. Native Python/R, full contribution calendar, real server-side monitoring and webcam gestures are not implemented.
