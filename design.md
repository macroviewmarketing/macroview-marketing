# design.md: Macroview design system

> **Direction:** black, minimal, one red accent, one repeated pill CTA. The funnel CSS notes that it is modelled on lastshotmedia.net.
>
> This file describes the **live** site as of 2026-12-16 (wordmark update, PR #15). The source of truth is `src/index.css` (the `FUNNEL PAGE` block, `--f-*` variables) and `src/components/`. If they disagree with this file, the code wins, so update this file to match.

---

## 01 · Brand and wordmark

- The wordmark is **MACROVIEW.**: uppercase, followed by a **red full stop**.
- Font: **Eurostile Extended Black** (900), letter-spacing `0.14em`, white. Size is 15px, or 12px in the nav on small screens.
- The dot uses `--f-accent` (#c9382a), with `letter-spacing: 0; margin-left: -0.1em` so it sits close to the W. It is `aria-hidden`, so screen readers say "Macroview".
- Component: `src/components/Wordmark.tsx`, used in the nav, footer and legal-page header.
- **No logo mark or icon** next to the wordmark. The header shows the wordmark alone.
- In running copy, write the name as "Macroview", without the dot.
- Font file: `public/fonts/eurostile-extended-black.woff2`, self-hosted with `font-display: swap` and a Montserrat fallback.
  - It was converted from Marc's installed TTF, a 1991 Digital Typeface Corp. version of Eurostile whose licence flag is "Restricted (no embedding)". Marc chose to ship it.
  - Its corrupt cmap was rebuilt from glyph names during conversion. Replace it with a licensed Eurostile webfont if one is bought.

---

## 02 · Colour

```css
/* src/index.css, :root (funnel block) */
--f-accent:   #c9382a;  /* brand red: eyebrows, highlights, wordmark dot, FAQ icons */
--f-accent-l: #e05a4c;  /* lighter red */
--f-cta:      #8c1b13;  /* primary pill button fill */
--f-border:   #1a1a1a;  /* default dividers */
--f-border2:  #262626;  /* card borders */
--f-surface:  #0a0a0a;  /* cards */
--f-gray:     #a1a1aa;  /* body / sub copy */
--f-muted:    #71717a;  /* secondary copy */
--f-dim:      #52525b;  /* footer, fine print */
--f-ease:     cubic-bezier(0.16, 1, 0.3, 1);
```

| Context | Value |
|---|---|
| Page background | `#000` |
| Alternate section | `#050505` (`.funnel-section-alt`) |
| Cards | `--f-surface` with a 1px `--f-border2` border |
| Headings | `#fff` |
| Body copy | `--f-gray` |
| Accent words and eyebrows | `--f-accent` |
| Primary button | `--f-cta` fill, white text |
| Glows | `rgba(201, 56, 42, …)` radial gradients |

**Rules**
- Use **one accent colour: red.** Don't add blue, cyan or other brand accents. (The previous design used blue/cyan, and it's retired.)
- The only extra colours are the pricing-tier tints on `/client-options`: slate `165,177,194`, red `224,74,56` and gold `206,173,110`. Keep them to those cards.

---

## 03 · Typography

| Role | Font |
|---|---|
| Wordmark | Eurostile Extended Black |
| Everything else on the funnel (headings, body, buttons, labels) | **Inter** (forced via `.funnel :where(…)`, which overrides the site-wide Plus Jakarta Sans) |

The stylesheet still contains rules for Plus Jakarta Sans, JetBrains Mono and Bebas Neue from earlier designs. They're **legacy**, so don't use them in new work. Google Fonts loads Inter, Montserrat, JetBrains Mono, Plus Jakarta Sans and Bebas Neue in `index.html`. Trim that list once the legacy rules are removed.

### Scale

```
H1 (hero)       clamp(32px, 5.4vw, 68px)  / 800 / lh 1.06 / ls -0.03em
Final CTA title clamp(28px, 4.6vw, 56px)  / 800 / lh 1.06 / ls -0.03em
Section title   clamp(26px, 3.6vw, 44px)  / 800 / lh 1.08 / ls -0.025em / text-wrap: balance
Stat number     clamp(44px, 7vw, 88px)    / 700 / ls -0.045em / tabular-nums
Sub / lead      15–16px / lh 1.8 / --f-gray / max-width 440–560px
FAQ question    15px / 600
Body S          14px / lh 1.75 / --f-gray
Eyebrow         10px / 700 / ls 0.22em / UPPERCASE / --f-accent
Button          12px / 700 / ls 0.12em / UPPERCASE (10px for the small variant)
Footer          11px / ls 0.03em / --f-dim
```

**Rules:** headings are heavy and tightly tracked (negative letter-spacing). Highlight a key phrase in red with `.funnel-accent`. Keep body copy narrow and balanced.

---

## 04 · Layout

```
Container (.funnel-wrap):  max-width 1092px, padding 0 24px
Section (.funnel-section):  96px top/bottom (64px under 768px)
Hero (.funnel-hero):        132px top / 64px bottom, centred
Section intro:              centred, 48px below
```

Homepage order (`src/pages/Index.tsx`): Navbar, Hero, Work, Logo marquee, Stats, Testimonials, Founder, Engine (process), Services, FAQ, Final CTA, Footer. The pricing cards live on `/client-options`, not the public homepage.

Breakpoints in use: mostly **768px** and **640px**, plus 900, 1000 and 480px for specific components.

---

## 05 · Components

### Nav (`Navbar.tsx`)
- Fixed, 15px vertical padding, transparent at the top.
- Once scrolled: `rgba(0,0,0,0.85)` with `blur(16px)` and a bottom border in `--f-border`.
- Left: the wordmark (links to `#hero`). Right: a ghost "Contact me on WhatsApp" button and the primary "Book a Call" button.

### Buttons (`.funnel-btn`)
- **Primary:** a pill (radius 100px) with `--f-cta` fill, white uppercase Inter 700 text at 12px and 0.12em letter-spacing, and 14px 36px padding. On hover it drops to 0.88 opacity, lifts 2px, and gains a `0 12px 40px rgba(201,56,42,.42)` glow. Focus shows a 2px white outline.
- **Ghost (`.funnel-btn-ghost`):** transparent, with a 1px border at `rgba(201,56,42,.35)`. On hover it gets a 10% red fill.
- **Small (`.funnel-btn-sm`):** 7px 16px padding, 10px text.
- The main CTAs are **Book a Call** (Calendly) and **WhatsApp**. Use the same pill everywhere.

### Cards
- **Testimonial (`.funnel-tcard`):** 280px wide in a horizontal scroll-snap rail. 4:5 media, `--f-surface`, 14px radius. The result value is red, at 17px/800.
- **Offer (`.offer-card`, `/client-options`):** 14px radius and 30px padding, with a tier-tinted gradient and border. On hover (fine pointer only) it lifts 7px with a tier glow. The middle tier is featured with a red glow.
- **Experience stats:** three centred columns of big white numbers. They render the real value on first paint (no count-up from 0). An "Estimated" tag uses a muted red border.

### FAQ
- Native `<details>/<summary>` in two columns, one column under 768px. Rows have 1px `--f-border` dividers.
- The "+" icon is red and rotates 45° when open. The answer is 14px, line-height 1.75, in `--f-gray`.

### Final CTA
- Centred, with 96px padding and a red radial glow rising from the bottom. A big title (see the scale), a sub line, then the Book a Call, WhatsApp and Instagram pills.

### Footer
- Black, with a top border. Left: the wordmark. Right: pill links for Privacy, Terms, Refunds and Book a Call, then WhatsApp, Instagram and LinkedIn icons.
- Base row: the copyright, then `macroviewmarketing@gmail.com · WhatsApp`, then "Talisay City, Negros Occidental".
- **Privacy:** show no street address and no phone number. WhatsApp is reached only through `wa.me` links.

---

## 06 · Atmosphere and motion

- The only atmosphere is soft red radial glows behind the hero and the final CTA. No grain, grids, orbs or blue light.
- Easing: `--f-ease` (`cubic-bezier(0.16, 1, 0.3, 1)`). Hovers last about 0.25s.
- Hover lifts: 2px on buttons, 7px on offer cards.

---

## 07 · Accessibility

- Every interactive element has a visible focus state: a white outline on buttons and a tier border on offer cards.
- The FAQ uses native `<details>`.
- `prefers-reduced-motion`: turn off card lifts, rail smooth-scrolling, format animations and the stat count-up.
- The wordmark dot is `aria-hidden`. Decorative icons use `aria-hidden`, and icon-only links have an `aria-label`.
- Body copy is `--f-gray` (#a1a1aa) on black. Don't put `--f-dim` text on black for anything longer than fine print.
