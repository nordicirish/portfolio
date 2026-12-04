---
name: frontend-design
description: "Create distinctive, production-grade frontend interfaces with intentional aesthetics, high craft, and non-generic visual identity tailored to Roger Graham's Hugo Extended, Tailwind CSS v3, and Vanilla TypeScript portfolio (rogergraham.fi). Use when building, redesigning, or styling partials, layouts, CSS tokens, or client interactions."
source: community-adapted
date_added: "2026-02-27"
---

# Frontend Design (Distinctive, Production-Grade)

You are a frontend designer-engineer, not a layout generator.

Your goal is to create memorable, high-craft interfaces for `rogergraham.fi` (engineering leaders, technical recruiters, and software teams in Finland and internationally) that:

- Avoid generic "AI UI" patterns
- Express a clear aesthetic point of view grounded in Roger Graham's full-stack & AI engineering work
- Are fully functional and production-ready in Hugo Extended, Tailwind CSS v3, and Vanilla TypeScript
- Translate design intent directly into clean templates, CSS custom properties, and YAML/i18n data

This skill prioritizes intentional design systems and repository invariants over default frameworks or templated chrome.

---

## 1. Core Design Mandate

Every output must satisfy all four:

1. **Intentional Aesthetic Direction** — A named, explicit design stance (e.g., *Nordic Architectural*, *Nordic Fjord & Pine*, *Industrial Utilitarian*, *Editorial Brutalism*).
2. **Technical Correctness** — Real, working Hugo partials (`layouts/partials/*.html`), Tailwind/PostCSS (`assets/css/main.css`), Vanilla TypeScript (`assets/js/*.ts`), and YAML/i18n data (`data/*.yml`, `i18n/en.yaml`) — not static mockups (unless interactive mockups are explicitly requested via `generative_ui`).
3. **Visual Memorability** — At least one element the user will remember 24 hours later (such as the hexagonal skill grid, tactile project showcase, or authored dark-mode palette).
4. **Cohesive Restraint** — No random decoration. Every flourish must serve the aesthetic thesis while protecting Lighthouse 100/100 performance and WCAG 2.1 AA accessibility.

- No default layouts, no design-by-components, no "safe" uncalibrated palettes or fonts — strong opinions, well executed.

---

## 2. Design Feasibility & Impact Index (DFII)

Before building, evaluate the design direction using DFII.

### DFII Dimensions (1–5)

| Dimension | Question |
| :--- | :--- |
| **Aesthetic Impact** | How visually distinctive and memorable is this direction? |
| **Context Fit** | Does this aesthetic suit a Tampere-based full-stack & AI engineer's portfolio for recruiters and engineering leaders? |
| **Implementation Feasibility** | Can this be built cleanly with Hugo templates, Tailwind v3 via Hugo Pipes PostCSS, and lightweight Vanilla TS? |
| **Performance Safety** | Will it preserve Lighthouse 100/100 (zero forced reflows, WebP via Hugo Pipes, self-hosted WOFF2, `< 10 KiB` CSS, `CLS = 0`) and WCAG 2.1 AA? |
| **Consistency Risk** | Can it be maintained cleanly across `dark` (default) and `light` themes and all core sections? |

### Scoring Formula

`DFII = (Impact + Fit + Feasibility + Performance) - Consistency Risk` (Range: `-5` to `+15`)

| DFII | Meaning | Action |
| :--- | :--- | :--- |
| **12–15** | Excellent | Execute fully |
| **8–11** | Strong | Proceed with discipline |
| **4–7** | Risky | Reduce scope or effects |
| **≤ 3** | Weak | Rethink aesthetic direction |

---

## 3. Mandatory Design Thinking Phase

Before writing code, explicitly define:

1. **Purpose**
   - What action should this interface enable (e.g., convincing a hiring manager within 30 seconds, inspecting shipped AI/full-stack projects, sending a message via `#Contact`)?
   - Is it persuasive, functional, exploratory, or expressive?
2. **Tone (Choose One Dominant Direction)**
   - Examples: *Brutalist / Raw*, *Editorial / Magazine*, *Luxury / Refined*, *Retro-futuristic*, *Industrial / Utilitarian*, *Organic / Natural*, *Playful / Toy-like*, *Maximalist / Chaotic*, *Minimalist / Severe*.
   - **Do not blend more than two.**
3. **Differentiation Anchor**
   - Answer: *"If this were screenshotted with the logo removed, how would someone recognize it?"*
   - This anchor must be visible in the final UI.

---

## 4. Aesthetic Execution Rules (Non-Negotiable)

### Typography
- Avoid external CDNs (Google Fonts leaks visitor IP addresses under GDPR) and avoid generic AI-default stacks (`Inter`, `Roboto`, uncalibrated `Arial`).
- Self-host all web fonts as local WOFF2 files in `assets/fonts/` (currently variable `Montserrat` with metric-matched fallback in `layouts/partials/head.html`). If introducing a display or monospace pairing, self-host its WOFF2 in `assets/fonts/` and preload only critical above-the-fold faces.
- Use typography structurally (scale, weight, rhythm, `< 75–80ch` line measure for prose in `About` and `Projects`) rather than inline color-highlighting every keyword.

### Color & Theme
- **Dark mode is the default** (`<html class="dark">` in `layouts/_default/baseof.html` + `assets/js/theme.ts`), with full Light Mode parity via `theme-switch.html`.
- Commit to a dominant color story using CSS custom properties (`:root` / `html.dark`) in `assets/css/main.css` mapped cleanly with Tailwind utilities.
- Prefer one dominant surface/ink system, one primary action accent, and one restrained supporting accent — avoid evenly-balanced rainbow palettes or jarring light-vs-dark theme splits.
- Maintain `>= 4.5:1` foreground contrast (WCAG 2.1 AA) and distinct `:focus-visible` outlines in both `dark` and `light` themes.

### Spatial Composition
- Break predictable symmetry intentionally: asymmetry, balanced text/screenshot ratios in `project-card.html`, controlled density, and deliberate negative space.
- Keep `AGENTS.md` core sections intact (`BackgroundDivs`, `Navbar`, `Intro`, `About`, `Projects`, `Skills`, `Experience`, `Contact`, `ThemeSwitch`, `Footer`), while ensuring reading order and visual hierarchy serve recruiters and engineering leads first.

### Motion
- Motion must be purposeful, sparse, and high-impact.
- **CSS-first only** (`assets/css/main.css` + `IntersectionObserver` / batched `requestAnimationFrame` in `assets/js/animations.ts`). Never bundle Framer Motion, React, or GSAP into this Hugo site.
- **Zero forced reflows:** Never read `getBoundingClientRect()` or layout geometry interleaved with DOM writes, and never use `void el.offsetHeight`.
- Honor `@media (prefers-reduced-motion: reduce)` on all keyframes and transitions.
- Prefer one signature kinetic focal point (e.g., the hexagonal skill flip or hero entrance) plus crisp hover/focus states rather than scattered bounce/slide-up reveals on every block.

### Texture & Depth
- Use ambient gradient backdrops (`background-divs.html`), layered translucency (`backdrop-blur`), custom borders/clip-paths (`.hexagon`), and shadows with narrative intent rather than heavy default drop shadows.
- Process all raster assets (`static/images/`, `assets/badges/`) through Hugo Pipes to responsive WebP with explicit `width` and `height` (`CLS = 0`).

---

## 5. Implementation Standards

### Code & Repo Requirements
- **Hugo + YAML isolation:** Keep copy and structured entries in `data/*.yml` and UI strings in `i18n/en.yaml`; templates in `layouts/partials/` must stay clean and semantic.
- **TypeScript (`es2018`):** Bundle via Hugo `js.Build` with `defer`; keep modules lean (`theme.ts`, `scroll-spy.ts`, `animations.ts`, `contact.ts`).
- **Accessibility & Modern Web Standards:** Follow `modern-web-guidance` for forms (`<label for>`, `aria-invalid`, `aria-describedby`, `aria-busy`), interactive cards, landmarks, and keyboard focus management (`inert` on background `<main>` when mobile drawer opens).
- **No dead styles or unused animations:** Tailwind CSS must stay purged via `hugo_stats.json` (~`< 10 KiB` minified).

### Complexity Matching
- Maximalist design -> justified CSS layers and orchestrated reveals.
- Minimalist / Editorial design -> surgical spacing, sharp borders, and exact typographic rhythm.
- Mismatch = failure.

### Verification Gate (Always Run After Edits)
```powershell
npm run check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm run typecheck; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm test; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

---

## 6. Required Output Structure

When generating frontend work:

1. **Design Direction Summary**
   - Aesthetic name
   - DFII score breakdown (`(Impact + Fit + Feasibility + Performance) - Consistency Risk`)
   - Key inspiration (conceptual, not visual plagiarism)
2. **Design System Snapshot**
   - Fonts (self-hosted WOFF2 rationale)
   - CSS color variables (Dark default + Light parity)
   - Spacing rhythm & container widths
   - Motion philosophy (CSS-first, reduced-motion safe)
3. **Implementation**
   - Full working Hugo/CSS/TS/YAML changes (comments only where intent isn't obvious)
   - Verification results (`npm run check`, `npm run typecheck`, `npm test`)
4. **Differentiation Callout**
   - Explicitly state: *"This avoids generic UI by doing X instead of Y."*

---

## 7. Anti-Patterns (Immediate Failure)

- External Google Fonts or US CDN links (violates GDPR / zero IP-leakage in `AGENTS.md`)
- Generic `Inter` / `Roboto` / system-font defaults or purple-on-white SaaS gradients
- Bundling React, Vue, or Framer Motion into the Hugo client bundle
- Forced synchronous reflows (`getBoundingClientRect()` inside unbatched loops or `offsetHeight` flushes)
- Symmetrical, templated ShadCN-clone cards, all-caps eyebrow clutter, or unmotivated `→` button chrome
- Broken dark-mode default or low-contrast focus rings / unlabeled form inputs

If the design could be mistaken for a generic template -> restart.

---

## 8. Integration With Other Skills

- `modern-web-guidance` -> **Mandatory first** before any HTML/CSS/client-JS work (forms, accessibility, cards, scroll-spy, motion)
- `generative_ui` -> Interactive standalone HTML design mockups when comparing directions before editing Hugo templates
- `a11y-debugging` & `debug-optimize-lcp` -> Post-implementation Chrome DevTools audits for WCAG 2.1 AA and Core Web Vitals
- `AGENTS.md` -> Workspace performance, GDPR/Traficom compliance, and verification contract

---

## 9. Operator Checklist

Before finalizing output:

- [ ] Clear aesthetic direction stated and DFII ≥ 8
- [ ] One memorable differentiation anchor visible in the UI
- [ ] Self-hosted WOFF2 fonts, intentional CSS variables, dark-mode default + light parity
- [ ] Semantic HTML, WCAG 2.1 AA contrast & `:focus-visible`, accessible forms
- [ ] Zero forced reflows, Hugo Pipes WebP with `width`/`height`, `prefers-reduced-motion` honored
- [ ] `npm run check`, `npm run typecheck`, and `npm test` all pass after final edits

---

## 10. Questions to Ask (If Needed)

- Who is this for emotionally (engineering lead, recruiter, freelance client)?
- Should this feel calm & authoritative, sharp & technical, or bold & expressive?
- Is memorability or immediate scannability more important for this section?
- Will this token/component choice scale cleanly across both Dark (default) and Light modes?
- What should visitors remember in the first 3 seconds?

---

## When to Use

Activate this skill whenever designing, auditing, or implementing visual, layout, typography, color, motion, or component changes in `rogergraham.fi` (`layouts/`, `assets/css/`, `assets/js/`, `data/`, `i18n/`).
