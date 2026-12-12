# DESIGN.md — HubSmart "Midnight Editorial" (L2 smooth)

## 1. Visual Theme & Atmosphere
Dark editorial index. Near-black warm ink, bone-white serif headlines, one vermilion accent, mono metadata. Quiet confidence with a few loud moments. Keywords: nocturnal, typographic, precise, glowing-edge, archive.
One-liner: *a museum catalogue lit by a single vermilion lamp.*

## 2. Color Palette & Roles
```css
:root{
  --paper:#0b0a08;  --paper-rgb:11,10,8;      /* page bg */
  --paper-2:#14120f; --paper-3:#1d1b16; --paper-4:#2b2820; /* raised surfaces */
  --ink:#ece8de;    --ink-rgb:236,232,222;     /* primary text */
  --ink-2:#b4afa0; --ink-3:#7f7a6b; /* secondary / meta */
  --rule:rgba(236,232,222,.12); --rule-2:rgba(236,232,222,.26);
  --accent:#ff5a2d; --accent-rgb:255,90,45;    /* vermilion */
  --accent-deep:#d9421a; --ok:#3fbf7a; --danger:#ff6b61;
}
```
Roles: paper=bg, paper-2/3=cards, ink=text/primary button bg, accent=CTA hover, underline, glow, focus. Admin keeps its own Paper & Ink tokens (tokens.css untouched).

## 3. Typography Rules
- Display: **Instrument Serif** (self-hosted, `assets/fonts`), fallback `'Iowan Old Style','Times New Roman',serif`. Italic for emphasis words.
- UI/body: **Geist** (self-hosted) fallback `ui-sans-serif,system-ui,'Segoe UI',sans-serif`.
- Meta: **Geist Mono** fallback `ui-monospace,Menlo,monospace`, uppercase, .06em tracking.
- Scale: H1 clamp(46px,9.2vw,148px)/.93 · H2 clamp(40px,6.4vw,96px)/.96 · H3 34–64px serif · body 16–18px/1.55 · mono label 11–12px.
- Decoration: accent word in H1 uses animated vermilion→bone gradient (GradientText). No other gradient text.
- Forbidden: Inter/Roboto/Arial as display, faux-bold serif.

## 4. Component Stylings
All with default / hover / active / focus-visible / disabled.
- **Button** `.btn`: bone bg, ink-dark text, 2px radius, 46px high. hover: shine sweep + lift 1px; active: scale .98; focus: 2px accent outline offset 3px; disabled: .45 opacity. `.btn.ghost`: transparent, 1px rule-2 border, hover border=ink.
- **Bento card** `.bcard`: paper-2 bg, 1px rule border, 18px radius. hover: spotlight radial (accent .18) follows cursor, border→rule-2, plate scale 1.04. focus-within outline accent.
- **Tile / app card**: same spotlight treatment, square corners inside bordered grid.
- **Ledger row**: hover row inverts to bone bg; focus-within same.
- **Chips/cats**: pill, 1px rule-2; selected = bone bg.
- **Nav**: mono uppercase, sliding vermilion indicator. Header glass: blur 12px.
- **Inputs**: 44px, paper-2 bg, focus ring accent.

## 5. Layout Principles
12-col grid, `--maxw:1360px`, gutter clamp(20px,4vw,56px). Spacing scale 4/8/12/16/24/32/48/72/112. Sections padded clamp(64px,9vw,128px). Bento unequal spans (7/5/4/4/4 cycle) — never equal grid for featured.

## 6. Depth & Elevation
No heavy shadows. Depth = surface step (paper→paper-2→paper-3) + 1px rules + accent glow (`0 0 0 1px rgba(accent,.35), 0 20px 60px -30px rgba(accent,.45)`) on hover only. Peek preview keeps hard offset accent shadow.

## 7. Animation & Interaction — **L2**
Deps: none (vanilla CSS + IntersectionObserver + rAF).
- Entrance: hero title line mask rise (1.1s ease-out), `data-reveal` fade-up, stagger via `--i`.
- **Signature (6 required)**
  1. Text/H1: mask reveal + GradientText flow on accent words.
  2. Text/H2: ScrollFloat — words rise from below as heading enters.
  3. Text/Label: ScrambleText on mono eyebrows when revealed.
  4. Element: Magnet buttons + ClickSpark on copy/logo.
  5. Component: SpotlightCard bento with 3D tilt on large cards.
  6. Background: Aurora (3 drifting radial layers, transform only) + grain in hero and featured.
- **爆点 1 Hero**: cursor spotlight + aurora + mask title. **爆点 2 first scroll**: manifesto section — big sentence whose words light up with scroll progress, over opposing outline marquees. **爆点 3 list**: unequal bento with spotlight/tilt.
- **巧思**: reaching page end shows a thank-you toast; logo click throws sparks.
- Scroll: progress bar, header shadow, back-to-top, count-up stats.
- Perf rules: no `filter:blur` on moving elements; backdrop blur ≤14px; pointermove rAF-throttled; no WebGL/Lenis/pin.
- `prefers-reduced-motion`: all JS effects skipped, CSS animations ~0ms, content fully visible.

## 8. Do's and Don'ts
Do
1. Use CSS variables for every color.
2. Keep one accent; use it for action, emphasis, light.
3. Pair serif display with mono meta.
4. Give every interactive element hover + focus-visible.
5. Animate transform/opacity only.
6. Keep content readable with JS off or reduced motion.
Don't
1. No hard-coded hex outside tokens.
2. No blur filters on moving elements.
3. No equal-size grid for featured work.
4. No second accent color, no purple gradients.
5. No emoji icons; use inline SVG or ✦ glyph.
6. No custom cursor replacement.
7. No autoplay sound/video; no scroll-jacking.

## 9. Responsive Behavior
Breakpoints: 1060 (tiles 2-col, bento 6-col), 760 (nav→menu, single column bento), 600 (mobile: ledger→stacked rows, hide star/glow, tilt off). Touch targets ≥44px. No horizontal overflow ≤600px. Hover-only effects gated by `(hover:hover) and (pointer:fine)`.

*Motion approach inspired by vue-bits / reactbits patterns (MIT), re-implemented in vanilla CSS/JS.*
