# OctanSoft redesign: progress

## Versions
- **v4 (live site)**: branch `main`, pushed to GitHub. Deployed from `main` by the existing setup.
- **v5 (client preview)**: branch `redesign/v5` (local, not pushed). Deployed by hand to Cloudflare Pages project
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
