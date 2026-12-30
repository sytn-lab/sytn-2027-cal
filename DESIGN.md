---
name: "Sytnar 2027 Calendar"
description: "Burmese lunisolar calendar PWA for Sytnar monastery — Temple Manuscript aesthetic"
colors:
  temple-maroon: "#5c161d"
  maroon-rich: "#7a1f28"
  maroon-dark: "#6b111a"
  maroon-deepest: "#4c0910"
  maroon-hover: "#8f242f"
  maroon-ink: "#3d0c11"
  royal-gold: "#d4af37"
  gold-royal: "#b8860b"
  gold-pale: "#f5ebd6"
  gold-border: "#eab308"
  gold-text: "#f7df94"
  gold-pale-text: "#fef9c3"
  old-parchment: "#fbf7ef"
  card-cream: "#fffdf9"
  cream-bg: "#fbf3e0"
  cream-text: "#fdf6e7"
  ink-charcoal: "#262220"
  pill-text-dark: "#2b2520"
  text-brown: "#6e5638"
  text-brown-dark: "#5c4932"
  tan-border: "#d6c39c"
  tan-border-light: "#e6cfa3"
  regular-row-border: "#e3d2b0"
  holiday-red: "#b91c1c"
  holiday-red-dark: "#991b1b"
  holiday-border: "#fecdd3"
  holiday-row-bg: "#fff1f2"
  sabbath-amber: "#b45309"
  sabbath-amber-dark: "#92400e"
  sabbath-border: "#fde047"
  sabbath-text: "#fffbeb"
  sabbath-row-border: "#fde68a"
  weekend-bg: "#f4efe6"
  weekend-border: "#c5b496"
  weekend-text: "#3f362c"
  danger-red: "#8c232d"
  success-green: "#34d399"
  success-text: "#047857"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Noto Sans Myanmar, Padauk, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Noto Sans Myanmar, Padauk, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
  title:
    fontFamily: "Noto Sans Myanmar, Padauk, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
  body:
    fontFamily: "Noto Sans Myanmar, Padauk, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Noto Sans Myanmar, Padauk, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "9999px"
spacing:
  sm: "0.5rem"
  md: "1rem"
components:
  pill-regular:
    backgroundColor: "{colors.card-cream}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.sm}"
  pill-holiday:
    backgroundColor: "#b91c1c"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
  pill-sabbath:
    backgroundColor: "#b45309"
    textColor: "#fffbeb"
    rounded: "{rounded.sm}"
  pill-weekend:
    backgroundColor: "#f4efe6"
    textColor: "#3f362c"
    rounded: "{rounded.sm}"
---

# Design System: Sytnar 2027 Calendar

## Overview
**Creative North Star: "The Temple Manuscript"**

This design system evokes the tradition of the Burmese temple manuscript — hand-copied palm-leaf texts illuminated with gold leaf and bounded by deep maroon lacquer. Just as a scribe would pair rigorous legibility with ceremonial ornament, this calendar pairs practical daily utility (notes, search, offline access) with the visual dignity of a religious artifact.

The parchment-toned background recalls aged rice paper; the kanote ornamental dividers echo the decorative borders found on traditional Burmese manuscripts. Maroon and gold — the colors of monastic robes and temple ornament — frame every element without overwhelming the content.

**Key Characteristics:**
- Warm parchment surfaces with deep maroon and gold accents
- Ornamental kanote dividers as signature decorative elements
- Flat construction — borders and tonal color blocks, minimal shadows
- Burmese script-first typography with Latin month labels as secondary
- Day-type color coding: maroon (header), red (holiday), amber (sabbath), warm neutral (weekend)

## Colors
A warm, earthy palette drawn from temple textiles and aged paper: deep maroons for structure, royal golds for accents, and parchment creams for surfaces.

**Implementation:** Tokens are defined once as RGB triplets in the `:root` block of `index.html` and mapped to Tailwind utilities via `tailwind.config.js` (using the `rgb(var(--token) / <alpha-value>)` pattern, so opacity modifiers like `bg-temple-maroon/95` work). The hand-written `<style>` block consumes the same variables via `rgb(var(--token))`. One-off values without semantic meaning remain as arbitrary hex.

### Primary
- **Temple Maroon** (#5c161d): Primary brand color. Navigation bars, month headers, headings, active states. Conveys authority and tradition.
- **Maroon Rich** (#7a1f28): Hover states, secondary buttons, accent borders. Lighter maroon for interactive feedback.
- **Maroon Dark** (#6b111a): Gradient endpoints on month headers and pills. Adds depth to flat color blocks.

### Accent
- **Royal Gold** (#d4af37): Primary accent. Borders, active tab highlights, ornamental details, install button gradient. The "gold leaf" of the manuscript.
- **Gold Royal** (#b8860b): Secondary gold. Dividers, secondary accents, kanote divider stroke.
- **Gold Pale** (#f5ebd6): Subtle background tints, hover backgrounds on filter buttons.

### Neutral
- **Old Parchment** (#fbf7ef): Page background. Warm off-white recalling aged paper.
- **Card Cream** (#fffdf9): Card and row backgrounds. Slightly lighter than parchment for subtle layering.
- **Ink Charcoal** (#262220): Primary body text. Soft black with warm undertone.
- **Secondary Text Brown** (#6e5638): Secondary text, addresses, hints. Warm brown instead of gray.

### Day-Type Colors
- **Holiday Red** (#b91c1c → #991b1b gradient): Public holidays and special days. Urgent, celebratory red.
- **Sabbath Amber** (#b45309 → #92400e gradient): Uposatha (Buddhist sabbath) days. Warm amber-orange.
- **Weekend Warm** (#f4efe6 bg, #c5b496 border): Saturday/Sunday. Muted warm neutral, recedes into background.
- **Regular Cream** (#fffdf9 bg, #d6c39c border): Ordinary days. Neutral cream with tan border.

**The Two-Tone Rule.** Every colored element uses a two-tone treatment: a gradient or solid fill paired with a contrasting border (gold on maroon, pale red on holiday red, yellow on amber). This keeps the flat design readable and gives each element a "framed" manuscript quality.

## Typography
**Display / Body Fonts:** Noto Sans Myanmar (primary, weights 400–800) with Padauk as fallback, then system sans-serif. Both are purpose-built for Burmese script, ensuring correct rendering of complex conjuncts and combining marks.

### Hierarchy
- **Display** (ExtraBold 800, 30–36px, tight tracking): The "ပြက္ခဒိန်" (Calendar) title and year badges. Makes a bold statement.
- **Headline** (ExtraBold 800, 20–28px): Monastery name in the header. Primary identity anchor.
- **Title** (Bold 700, 14–16px): Month headers within the calendar grid. Clear section markers.
- **Body** (Medium 500, 12–14px): Day information — dates, lunar text, day names. Highly legible at small sizes.
- **Label** (SemiBold 600, 11–12px): Badges, tabs, hints, legends. Compact but readable.

## Layout
Single-column container capped at 1280px (max-w-7xl) with responsive padding. The calendar uses a horizontal swipe carousel: one month per view on mobile, expanding to a two-column grid at 900px and above. Sticky navigation bar at top with month quick-jump tabs. Filter and search sub-bar below navigation.

Breakpoints: `sm` 640px, custom 900px (calendar 2-column), `lg` 1024px. Spacing follows a 4px base rhythm (Tailwind defaults: 0.25rem increments).

## Elevation & Depth
**Flat with tonal layering.** No drop shadows on cards or rows — separation comes from borders (1–2px solid) and background color contrast (parchment page vs cream cards). The only shadows are subtle: `shadow-xs`/`shadow-sm` on interactive elements (buttons, tabs) and a custom `0 2px 5px rgba(76,9,16,0.25)` on month headers to anchor them.

**Shadow Vocabulary:**
- `0 1px 2px rgba(0,0,0,0.05)` — subtle button/tab elevation
- `0 2px 5px rgba(76,9,16,0.25)` — month header anchor shadow (maroon-tinted)

## Shapes
Generous corner radii create a soft, approachable feel: 8px (small pills, tabs), 12px (cards, rows, inputs), 16px (main containers, modals), and full circles for dots and badges. Borders are consistently 1–2px solid in coordinating colors. The kanote ornamental divider (repeating SVG pattern) provides the signature decorative element, framing the calendar sheet top and bottom.

## Components

### Day-Type Pills
Small rounded rectangles color-coded by day type. Each uses a gradient fill with a contrasting border and bold text. Four variants: regular (cream), weekend (warm neutral), sabbath (amber gradient), holiday (red gradient). The month header pill uses the deep maroon gradient with gold border.

### Day-Card Rows
Each day is a card row containing three pills (Gregorian date, lunar date, day name) in a grid, plus a label badge area and a note input below. Row background and border tint match the day type.

### Note Input
Underline-style text input (dotted bottom border) that becomes solid on focus. Transparent background, placeholder in muted tan. Saves to localStorage with debounced writes.

### Label Badges
Small rounded badges for special day labels (holiday names, government closure notices, make-up workdays). Color-coded: red for holidays, amber for sabbath-related, sky blue for make-up workdays.

### Month Tabs & Swipe Dots
Horizontal tab bar for quick month jumping. Active tab highlighted in gold with dark text. Swipe pagination dots below the calendar — active dot elongated and maroon.

### Navigation Bar
Sticky top bar in deep maroon with gold bottom border. Contains logo badge, offline status indicator, month tabs, and action buttons (install, backup, restore, print).

### Monastery Identity Lockup
The main calendar header groups the monastery name, address, calendar title, and year into one text stack beside a gold-framed emblem. On narrow screens the emblem sits above that stack; from 640px upward it sits beside it. Its frame scales from 160px to 224px on narrow screens and 192px to 240px on wider screens, matching the height of the complete text stack. Source-image margins are cropped visually so the artwork nearly fills the frame.

### Modals
Centered dialogs with cream background, gold border, and 16px radius. Used for install instructions and clear-notes confirmation. Backdrop dims the page.

### Kanote Divider
Repeating SVG ornamental pattern — a stylized lotus/kanote motif in gold and maroon. Used as horizontal rules to frame the calendar sheet.

## Do's and Don'ts

### Do:
- **Do** use Temple Maroon (#5c161d) for primary structural elements (nav, headers, headings)
- **Do** use Royal Gold (#d4af37) for accents, borders, and active states
- **Do** pair every colored fill with a contrasting border (the Two-Tone Rule)
- **Do** use Old Parchment (#fbf7ef) for page background and Card Cream (#fffdf9) for cards
- **Do** use Noto Sans Myanmar for all Burmese text
- **Do** use the kanote divider to frame major sections
- **Do** color-code days by type: red (holiday), amber (sabbath), warm neutral (weekend), cream (regular)

### Don't:
- **Don't** use drop shadows on cards or rows — rely on borders and tonal contrast
- **Don't** use gray for secondary text — use warm brown (#6e5638) instead
- **Don't** mix in cool colors — the palette is warm throughout
- **Don't** use gradient text — use weight or size for emphasis
- **Don't** place text directly on gradients without a border or solid backing
