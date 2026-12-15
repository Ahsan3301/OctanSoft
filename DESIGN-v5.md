# OctanSoft v5: design plan

Branch `redesign/v5`. Deploys to a separate Cloudflare Pages project (not the live site).

## Subject
A Lahore studio that builds websites, web apps and SaaS for brands abroad and white-labels for agencies.
Its real material: client sites in browsers, staging links, a team working while the client sleeps, a map of markets.

## The one memorable thing: the horizon
The hero opens on a night horizon: the curve of the Earth lit at the edge. It is built in parallax layers
(sky, glow line, curve, floating client sites). Further down the page the same curve returns as the full
globe in the regions section, with Lahore and the client markets. One motif that runs the length of the page.
Everything else stays quiet.

## Tokens
- Ink `#00091F`: page base (dark sections)
- Navy `#00174D`: brand, panels
- Signal `#2F7BFF`: actions, active states
- Ice `#CFE3FF`: secondary text on dark
- Glow `#6EE7FF`: only the horizon line and live indicators
- Paper `#F3F6FB`: light sections

Type: Familjen Grotesk for display (large, tight, -0.04em), Instrument Sans for body. Sentence case everywhere,
no all-caps eyebrows, no one-word colour accents in headings.

## Layout (top to bottom)
1. Dock nav: floating at the bottom, highlights the section in view, compacts on scroll. Logo top-left only.
2. Hero: left-aligned headline over the parallax horizon; three client sites drift at different depths.
3. Work: pinned, scroll moves a row of full client sites sideways (uncropped frames).
4. Services: existing tab panel (one signature corner kept).
5. Process: pinned; the Build Room UI on the right changes as each of the four stages scrolls past.
6. Industries: the sectors we have shipped in, each with the real project from that sector.
7. Regions: the globe. Lahore plus client markets, arcs drawn on scroll, local time on hover.
8. Comparison table (kept).
9. Client stories: videos and reviews (kept).
10. FAQ, closing CTA.

Removed: audience cards, numbers band (figures move into the regions section), marquee.

## Review against the brief (what was changed)
- First idea was a dot-grid "blueprint" background: generic dev-studio default. Replaced with the horizon motif,
  which ties to the real story (overnight work, global markets).
- First idea used numbered 01-04 on industries: not a sequence. Numbers kept only on the process stages.
- Parallax limited to the hero and the globe; no fade-up on every section.

## Motion rules
Hero parallax and globe arcs are the only scroll-driven moments besides the two pinned sections.
Ease-out for entrances, nothing longer than 0.6s on interaction. All off under reduced motion.
