# OctanSoft redesign: progress

## Versions
- **v4 (live site)**: branch `main`, pushed to GitHub. Deployed from `main` by the existing setup.
- **v5 (client preview)**: branch `redesign/v5` on GitHub. Deployed by hand to Cloudflare Pages project
  `octansoft-v5` → https://octansoft-v5.pages.dev . Design plan in `DESIGN-v5.md`.

## Deploying v5 again
```
npm run build
rm -rf out/assets-v2 && mkdir -p out/assets-v2 && cp -r out/_next out/assets-v2/
npx wrangler pages deploy out --project-name octansoft-v5 --branch main --commit-dirty=true
```
The copy step is needed because `next.config.ts` sets `assetPrefix: "/assets-v2"`.
The contact form's KV binding is not set on `octansoft-v5`, so form submissions there may fail.

## v5 files
- `src/app/v5.css`: all v5 styles
- `src/components/v5/`: Dock, WorkRail, Process, Industries, Reach
- `src/components/home/Hero.tsx`: horizon parallax hero
- `public/images/v5/`: Google Flow images (horizon, globe, paper; spares in `alt/`)

## Design skills installed (~/.claude/skills)
frontend-design (Anthropic), emil-* animation skills (Emil Kowalski), impeccable (guides only, no scripts).

## Next
- Client feedback on v5.
- Inner pages still use the v4 look; only the homepage and the dock are v5.
- Pending from client: founder quote/photo, banner line, prices, "12 products"/"4 markets" figures.

## v5.2 (2026-12-15)
- three.js: `src/components/v5/globe-scene.ts` (Reach globe) and `hero-planet.ts` (hero), both lazy-loaded, desktop + WebGL2 only; image fallback otherwise. Texture: `public/images/v5/earth-night.webp` (NASA night Earth).
- Device mockups: `src/components/v5/Devices.tsx`; `SiteFrame` renders it for any project with `shots`.
- Captures: raw in `captures/` (gitignored, not published), optimised by `node scripts/optimize-shots.mjs` into `public/images/v5/dev/`. Showcase order and captured list in `src/content/work.ts`.
- Blocked by bot checks (not bypassed): Ironclad desktop, PVS mobile. Callvix capture has a promo popup, so it is not used.
- New projects: DJ Hub Network, Plethora Farms, PVS Consult, Casameza (case-study copy written from their live sites; client should confirm).

## v5 auto-deploy
`.github/workflows/deploy-v5.yml`: every push to `redesign/v5` builds and deploys to `octansoft-v5` (same URL).
Needs the repo secret `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit). Until it is set the workflow skips, and manual deploys (above) still work.

## octansoft.com live on Hostinger (2026-12-31)
- v5 is live at https://octansoft.com, swapped in place. DNS, mailboxes, database and Hostinger backups untouched.
- Old WordPress files: `/domains/octansoft.com/wordpress-old/` (outside the public folder; nothing deleted). To restore: in the file manager move the new files out of `public_html`, move the WordPress items back, flush the CDN cache.
- Do not use hPanel "Change domain" on this site: it deletes the site's backups.
- Rebuild the package: `npm run build`, then `python scripts/build-hostinger.py` -> `hostinger-site.zip`.
- Temporary copy: https://choice-aqua-mouse-47.hostingersite.com (noindex).
- Open: https://www.octansoft.com resets at Hostinger's CDN (certificate problem for www; DNS and the origin certificate are fine). Ask Hostinger support to reissue it.
- Open: contact form answers "not switched on yet" (`api-contact.php`) until SMTP is set up.
