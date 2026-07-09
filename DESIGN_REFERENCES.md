# DESIGN_REFERENCES.md

**Direction (locked):** Mimik's loud skin × Zyner's structure.
Reference = **[zyner.io](https://zyner.io)** for *layout + motion* only.
Skin = the new static prototype (`../mimik_creations_website/`): **royal-blue
canvas `#0A32DE`**, neon-green `#DDFF00`, huge Outfit display type, glass cards,
doodle arrows. Near-black `#020511` is an *accent* surface (manifesto/stats/
footer/mega-CTA), not the canvas.

> We borrow Zyner's **skeleton**, dress it in **Mimik's clothes**. We do NOT copy
> Zyner's clean white editorial look — that would make a creative agency generic.

---

## How to fill this in (the extraction workflow)

For each component below:

1. Open the Zyner page with the component **on screen**.
2. Open the **Claude browser extension on that tab** (it reads the live DOM + CSS).
3. Ask for the **mechanism and the numbers**, not the vibe. Paste this shape:

   > "Describe this `<component>` as a *build spec*: layout, scroll/interaction
   > mechanism (native CSS scroll-snap, or scroll-linked translateX pinned to
   > vertical scroll?), dimensions / aspect ratio, gap, hover state, entrance
   > animation + timing, and mobile behavior. Then give the Framer Motion +
   > Tailwind approach to rebuild it in React."

4. Paste the answer into the component's **Spec** block below.
5. Re-skin in your head: swap Zyner's white/soft for black/neon before building.

**Rule:** "How does it move and what are the numbers" beats "what does it look like."

---

## Skin tokens (lock these first — re-skin `src/index.css`)

Current theme is blue-primary. Target:

| Token | Current | Target (new direction) |
|---|---|---|
| Background | white / blue | royal-blue `#0A32DE` canvas; near-black `#020511` accent sections only |
| Primary accent | `#0147D3` blue | `#DDFF00` neon-green |
| Secondary accent | `#FDD51E` gold | keep as spark, use sparingly |
| Display type | Syne/Space Grotesk | **Outfit** (as in prototype), extra-bold, huge |
| Motifs | — | glass cards, hand-drawn doodle arrows, grid bg |

- [ ] Re-skin `src/index.css` CSS custom properties + `tailwind.config.ts`
- [ ] Add Outfit font (prototype uses `Outfit:wght@400..900`)
- [ ] Port `.grid-background`, glass-card, and doodle SVGs from prototype

---

## Component inventory (build order)

### 0. Design system / re-skin  ⟵ do this first
Nothing from Zyner — this is the skin foundation (see tokens above).

### 1. Horizontal project row (home)
- **Zyner ref:** homepage project strip (Image 5) — cards scroll horizontally.
- **Likely mechanism:** native `scroll-snap` OR scroll-linked `translateX`
  (section pins, cards slide as you scroll down — Framer Motion `useScroll` +
  `useTransform`). Confirm via extension. Start with scroll-snap, upgrade for wow.
- **Target React file:** `src/components/FeaturedWork.tsx` (exists) or new.
- **Spec:** _paste extracted spec here_

### 2. Our Work + filter rail
- **Zyner ref:** `zyner.io/portfolio` (Image 6) — left filter rail + animated grid.
- **Mechanism:** filter pills drive a filterable/animated grid (Framer Motion
  layout animations). Filters: pull from Mimik's own service categories.
- **Target:** new route `/work` (repo currently only routes `/`). Add in `App.tsx`.
- **Spec:** _paste here_

### 3. Project / case-study detail page
- **Zyner ref:** `zyner.io/portfolio/hemut-landing-page` (Image 7).
- **Mechanism:** one reusable template, data-driven from `src/data/`.
- **Content:** Mimik's 5 case studies (Glo2Go, SLPL UAE, BFresh, Dearbody, SN).
- **Target:** dynamic route `/work/:slug`.
- **Spec:** _paste here_

### 4. Pricing  ⚠️ PREPPED, NOT PUBLISHED
- **Zyner ref:** `zyner.io/#pricing` (Image 8) — 3 tiers, "Most Popular" middle,
  strike-through original price, per-tier CTA + feature checklist.
- **Do NOT roll out:** build at `/pricing` but (a) **not linked in nav**,
  (b) `noindex` meta, (c) optionally behind an env flag. Reviewable, not discoverable.
- **Target:** new route `/pricing` (unlinked).
- **Spec:** _paste here_

### 5. Case Studies (under Resources)
- **Zyner ref:** `zyner.io/case-studies` (Image 9) — grid of gradient cards.
- **Mechanism:** grid + "Resources" nav dropdown.
- **Target:** route `/case-studies` + Resources dropdown in `Navbar.tsx`.
- **Spec:** _paste here_

### 6. ~~Services mega-menu~~ — DROPPED
Not needed. A simple `/services` page or plain nav dropdown covers 9 services.

---

## Global requirements (apply to every section)

- **Data source = repo, never invented.** Pull all content from `src/data/*.ts`
  (`caseStudies.ts`, `services.ts`, `reels.ts`) and images from `public/` + `src/assets/`.
  The static prototype's emoji cards (Urban Kicks, Burger DAO) are THROWAWAY placeholders.
- **Sticky navbar.** Current bug: nav scrolls away and never returns. Fix = sticky nav,
  hide-on-scroll-down / show-on-scroll-up (or persistently pinned). High priority UX.
- **Mobile-first, responsive at all breakpoints.** Parallax/scroll-linked effects disabled
  or reduced on touch + `prefers-reduced-motion`. 4-col grids → 2 → 1.
- **Preloader.** Upgrade the loading screen (Image 16, contact page) — Fable to propose a
  stronger concept. Confirm it's an intended loader, not a stuck page.
- **Routes already exist:** `/`, `/about`, `/services`, `/our-work`, `/our-work/:id`, `/contact`.
  Add `/pricing` (unlinked) + `/case-studies` as needed.

---

## Zyner teardown — full spec (from browser-extension extraction, 2026-07-09)

**Architecture:** Zyner is built with **Framer** (framerusercontent.com, no GSAP/Lenis).
Everything maps to Framer Motion: scroll-linked → `useScroll`+`useTransform`; appear effects
→ `whileInView`. **Content column: 1120px inside a 1440px cap.** Radii: 8px media / 14px cards
/ 16px pricing. Easing seen: `0.3s cubic-bezier(.44,0,.56,1)` hover, `0.4s ease-out` reveals.

### 1 — Home project showcase (SIGNATURE, hardest)
NOT scroll-snap, NOT a marquee. **4-column CSS grid, each column scroll-linked at a different
velocity** → vertical parallax drift. Columns translateY at staggered rates (measured end
offsets -429/-283/-186/-823px). Grid: 4 cols × 293.95px, col-gap 8px, row-gap 10px. Images
~294×220px, 4:3, 8px radius. Add top/bottom `mask-image` fade (overflow clipped). Disable
under `md:` / reduced-motion.
```tsx
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end","end start"] });
const y1 = useTransform(scrollYProgress,[0,1],[0,-120]); // 4 different ranges = 4 speeds
```

### 2 — Portfolio filter rail (medium-hard)
Framer CMS **client-side filter**, not a route change. Click updates URL `?project=web-design`
and re-flows the SAME grid (FLIP layout animation). Active pill = highlighted border. Grid:
2 cols × 554.9px, gap 10px. Card 14px radius, thumb 535×301px 16:9 8px radius. Hover is minimal
(no measured scale). Rebuild: `AnimatePresence mode="popLayout"` + `motion.a layout`, sync
active filter to URL query.

### 3 — Project detail (`/our-work/:id`)
Vertical reading layout, scroll-triggered appear effects (opacity + translateY-up). H1 52px,
meta row `flex gap-16px` (industry/tags/badge/project-type), parent stack gap 32px. Gallery
images 1120px wide, 16:9, 10px radius, stacked. Prose in narrower `max-w-[720px]`.
```tsx
<motion.img initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}}
  viewport={{once:true,margin:"-15% 0px"}} transition={{duration:0.5,ease:"easeOut"}} />
```

### 4 — Pricing (PREPPED, NOT PUBLISHED)
3 always-visible columns (all prices in DOM at once). The Monthly/Quarterly/Yearly control is
a **segmented emphasis tab** (font-weight 400→700 + sliding indicator), NOT a price-swap —
our choice on rebuild. Cards ~367px, 16px radius, gap 10px. Contents: name, struck price,
savings chip, price, billing note, 2 CTAs, ~9-item checklist; "Most Popular" ribbon on middle.
Sliding indicator = shared `layoutId="pill"`.

### 5 — Case studies (`/case-studies`)
Same header as Portfolio, NO filter. 2-col grid, **30px gap** (vs Portfolio's 10px). Cards
~550px, 14px radius, thumb 530×298px 16:9 8px radius (gradient panel + centered logo). Scroll
appear-effects, minimal hover.

### Build priority (hardest→easiest)
1. Home 4-col parallax showcase (signature, most finicky — do LAST when motion patterns settle)
2. Portfolio filter + FLIP re-flow + URL sync
3. Pricing segmented control + sliding indicator
4. Logo marquee (scroll-linked translateX, seamless loop)
5. **`whileInView` reveal wrapper + `max-w-[1120px]` container = shared primitives, build FIRST**

Portfolio & Case-Studies grids share ~90% markup — build once, reuse.

---

## Notes / decisions
- 2026-07-09 (evening 3): **STRATEGY PIVOT (user decision):** the static prototype
  `../mimik_creations_website/` is now the BASE we build on directly — the token
  re-skin of the React app was producing half-broken in-between states on every
  untouched section. The React repo (`mimik-website/`) is demoted to REFERENCE +
  DATA SOURCE (content from `src/data/*.ts`, images from `public/portfolio/`,
  real links from components). The earlier "don't ship the prototype" rule is
  overridden. React-side re-skin work (tokens, two themes, hero port) stays in
  the working tree as reference but is no longer the delivery path.
- 2026-07-09 (evening 2): TWO THEMES, both kept per user review: `:root` (light)
  = royal-blue `#0A32DE` prototype canvas; `.dark` = near-black `#020511` skin.
  Glass/grid intensities are theme vars (`--glass-bg`, `--glass-border`,
  `--grid-line`). Toggle UI not built yet (add with Navbar section); preview via
  `document.documentElement.classList.add('dark')`.
- 2026-07-09 (evening 2): Hero = 1:1 PORT of the prototype code, not a
  reinterpretation: huge-text `clamp(4rem,12vw,11rem)` (mobile min lowered to
  2.75rem), `-3px` tracking, emoji tiles, exact card/doodle/badge positions,
  and the script.js cursor parallax (cards −v/30 & −v/60, doodles +v/60 & +v/90).
  Chip badge + paragraph + hero CTAs removed to match the template.
- 2026-07-09 (evening): Canvas corrected after Section-0 review against the live
  prototype: it is ROYAL BLUE `#0A32DE`, not near-black (this doc previously said
  "black canvas" from memory — wrong). Black `#020511` = accent sections only.
  Glass = white 15% fill / white 40% border / blur 12. Hero decorations are
  positioned against the 1200px content wrapper and OVERLAP the headline.
  Neon kept at brand `#DDFF00` (prototype's `#bdfc08` is a near-duplicate).
- 2026-07-09: Direction locked (Mimik skin × Zyner structure). React repo confirmed
  well-structured — porting, not rebuilding. Static prototype = design lab only.
- 2026-07-09: Mega-menu dropped.
- 2026-07-09: Build model = **Fable** for section-by-section design+code, **Opus 4.8**
  for logic/routing/data/changes/review. RUN FABLE IN CLAUDE CODE ON THIS REPO (so it
  reads the files) — NOT the claude.ai web design surface (sandboxed, can't see repo).
  When switching to Fable: tell it to read mimik-website/, ../mimik_creations_website/,
  and this file first.
