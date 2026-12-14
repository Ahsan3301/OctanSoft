# OctanSoft redesign: research and design system (v3)

## 1. What the best sites actually do (measured on 15 Dec 2026)

| Site | Display type | Body | Palette | Signature |
|---|---|---|---|---|
| Metalab | PP Eiko serif, 88px, weight 240, -2% tracking | Basis Grotesque 16/22 | Black, white, one violet in the 3D object only | Custom 3D object **built from their own logo**, plus client names as pills |
| Stripe | Söhne, 40px, **weight 300**, -2% | Söhne | White with one signature gradient wave | One ownable art asset, repeated across the brand |
| Linear | Inter Variable, 44/44, weight 590, -1% | Inter 15/24 | #08090A, #F7F8F8, two greys | The product UI is the hero; extreme restraint |
| Clay | Universal Sans, 74px, weight 740, **-4%** | 28/39 lead paragraph | Near-white #F1F0F3, ink | Huge confident statement, then case films |
| basement.studio | Grotesk, small nav, huge work | — | Black, white, one red micro-accent | A wall of 40 real client logos as proof |
| Instrument | Condensed serif statement | Mono labels | Off-white, ink | One-line manifesto and work filtered by type |

## 2. Patterns that make them premium (and what v1 and v2 broke)

1. **One signature asset derived from the brand itself.** Metalab's star is their logo in 3D. Stripe's wave is their brand art. *v2 used random metal textures with no meaning, so it read as cheap.*
2. **At most 2 neutrals and 1 accent, and the accent appears in fewer than 5% of pixels.** Linear has almost no colour; Metalab's colour lives only in the 3D object. *v2 used blue and cyan on buttons, lines, stats and underlines, so it looked like a template.*
3. **Display type that is very large, tightly tracked (-2% to -4%) and either very light (240–300) or very heavy (700+).** Nobody premium uses the 600–700 weight at 48px in default spacing.
4. **Proof is names, not adjectives.** Client logos or names as pills, real product UI and real case films.
5. **Few sections, each with a lot of space.** Linear sections run 700–1100px tall. Sage-style "a card grid every 400px" looks like a cheap agency template.
6. **Motion is reserved for the signature object.** Everything else simply appears.
7. **No stock UI chrome:** no glass panels, glowing badges or gradient-bordered cards.

## 3. OctanSoft's ownable idea

- **Name:** Octan (octane, octant). **Mark:** an angular, faceted glyph with one notch.
- **Signature asset:** the OctanSoft mark as a **physical object**, either machined or cast in a single material, photographed like a product (Metalab and Apple approach). It appears in the hero, rotates slowly on scroll as a short video, and comes back as a small motif in the footer and on case pages. **This replaces every decorative background.**
- **Voice:** founder-led, blunt and numerical. Large typographic statements carry the page instead of cards.

## 4. Design system (draft)

- **Colour:**
  - Canvas `#F2F1EE` (warm paper).
  - Ink `#0B0B0C`.
  - Grey 1 `#6B6A66` and grey 2 `#D9D7D1` for rules.
  - Accent: **one** colour taken from the material of the 3D mark, used only on the mark, the active state and the main CTA.
  - Dark sections are inverted ink, with no navy.
- **Type:**
  - Display is one variable grotesk at weight 300–400, tracked -3%, sized fluidly from clamp 56 to 148px.
  - Body is the same family, 17/27.
  - Mono only for tiny metadata.
  - Scale: 13 / 15 / 17 / 22 / 32 / 48 / 72 / 112 / 148.
- **Grid:** 12 columns, 1440px max width, 24px gutter, 40px side margin (20px on mobile). Section padding is 160px on desktop and 96px on mobile.
- **Components:**
  - Pill buttons in ink and outline styles, 48px tall.
  - Client-name pills.
  - Case rows that are full-width image plus a one-line outcome.
  - Hairline 1px rules in grey 2.
  - No cards with shadows.
- **Motion:** the 3D mark only (scroll-scrubbed video). Text uses a 0.6s opacity and 8px rise, once. Respects prefers-reduced-motion.
- **Homepage, 7 sections:**
  1. Hero: statement plus the 3D mark.
  2. Client-name wall.
  3. Three big case rows.
  4. Services as a typographic index.
  5. Founder statement in huge type with a signature.
  6. Reviews (video faces).
  7. Closing call to action.
