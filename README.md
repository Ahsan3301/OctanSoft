# OctanSoft website

Multipage marketing site for OctanSoft, built as a static Next.js export and
hosted on Cloudflare Pages. Video testimonials are the centerpiece: every
client story is a click-to-play film facade, so the page ships zero video
bytes until a visitor presses play.

## Stack

- Next.js 16 (App Router, `output: "export"`, Turbopack build)
- React 19, TypeScript, Tailwind CSS 4
- Fonts self-hosted at build time via `next/font` (Archivo, IBM Plex Mono,
  Instrument Serif for client quotes)
- Cloudflare Pages + one Pages Function (`functions/api/contact.ts`)
- No runtime server, no client-side data fetching: every page is static HTML

## Develop

```bash
nvm use          # Node 22 (see .nvmrc)
npm install
npm run dev
```

Quality gates before pushing:

```bash
npm run lint
npm run typecheck
npm run build    # must stay green; output lands in out/
```

## Content

All copy lives in `src/content/` as typed data. Pages render from it, so
edits rarely touch components:

- `site.ts` — contact details, navigation, guarantees
- `services.ts` — the six services, process, FAQs
- `work.ts` — 12 live client projects, 4 case studies, pricing
- `testimonials.ts` — named client reviews; add a `video` object to a story
  and its facade becomes a real player (poster, captions, transcript and
  VideoObject schema included). No redesign needed.

Facts in content files are limited to what the business can prove (named
reviews, live client sites). Anything unverified is marked with a
`CONFIRM:` comment instead of being published as fact.

## Images

Static export means no runtime image optimization. Keep the budget with:

```bash
npm run optimize:images   # WebP, width-capped per folder, via sharp
```

Run it after adding anything to `public/images/`.

## Deploy

Git-driven through Cloudflare Pages: pushes to `main` build and deploy
production; other branches get preview deployments.

Pages project settings:

- Build command: `npm run build`
- Build output directory: `out`
- `NODE_VERSION=22`
- `NEXT_PUBLIC_SITE_ENV=preview` keeps pages.dev out of search indexes.
  Remove it at domain launch so the production domain can be indexed.
  Branch previews are noindexed automatically via `CF_PAGES_BRANCH`.

Redirects for the old WordPress URLs live in `public/_redirects`; caching
and security headers in `public/_headers`.

## Contact form

`functions/api/contact.ts` validates submissions, drops bots (honeypot +
time trap), verifies Turnstile when `TURNSTILE_SECRET` is set, stores leads
in KV when `CONTACT_KV` is bound, and emails via Resend when
`RESEND_API_KEY` is set. It always reports honest delivery status. Add the
Turnstile widget (site key) to `ContactForm` before setting the secret.
