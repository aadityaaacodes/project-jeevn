---
name: "Vitals & Fuel"
description: "An Apple Health-inspired personal nutrition and macro tracking design system built on crisp white elevated cards, a pale neutral canvas, and calm neo-grotesque typography."
---

## Overview

Vitals & Fuel is designed for everyday people tracking their daily calorie intake and macronutrients on desktop web. Inspired by Apple Health, the system prioritizes effortless scannability: generous whitespace, pure white rounded cards lifted softly off a cool pale-neutral canvas, and a disciplined hierarchy that puts today's calorie budget and macro balance front and center without visual clutter.

- **Brand personality:** Calm, trustworthy, encouraging, and effortlessly legible.
- **Design style:** Modern utility minimalism — pure white elevated surfaces, full-radius capsule pill controls, crisp tabular numerals, and purposeful semantic accents reserved strictly for nutritional rings, macro bars, and primary actions.

## Colors

The palette pairs a cool pale-neutral canvas and pure white card surfaces with deep charcoal ink (`#1A1B1F`). Color is used with strict restraint: a warm coral-crimson primary represents daily energy and calories, while distinct accessible accents distinguish Protein (blue), Carbohydrates (emerald), and Fats (amber). Functional status colors (success, warning, error) remain separate from macro hues.

- **Primary (Energy / Calories):** Warm coral-crimson for the primary calorie ring, active meal progress, caffeine quick-tracker ring, and key actions.
- **Secondary (Protein):** Crisp cobalt blue for protein progress indicators, water hydration ring, sleep deep/light segments, and tags.
- **Tertiary (Carbohydrates):** Deep emerald teal for carbohydrate tracking, sleep REM highlight, and fiber highlights.
- **Macro Fat & Status:** Warm amber for dietary fat and sugar tracking; dedicated semantic green (`success`) for goal attainment, fiber, and calcium, plus amber/red for warnings and alerts.

```yaml
colors:
  macro-fat: "#B45309"
  macro-fat-container: "#FEF3C7"
  on-macro-fat-container: "#78350F"
  success: "#15803D"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#B60935"
    on-primary: "#FFFFFF"
    primary-container: "#D92D4B"
    on-primary-container: "#FFF9F8"
    primary-tint: "#FFEDEC"
    on-primary-tint: "#680019"
    secondary: "#0058BC"
    on-secondary: "#FFFFFF"
    secondary-container: "#0070EB"
    on-secondary-container: "#FEFCFF"
    secondary-tint: "#EDF0FF"
    on-secondary-tint: "#002E69"
    tertiary: "#006750"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#008366"
    on-tertiary-container: "#ECFFF5"
    tertiary-tint: "#BAFFE4"
    on-tertiary-tint: "#00382A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F4F3F8"
    on-background: "#1A1B1F"
    surface: "#F4F3F8"
    surface-dim: "#DBD9DF"
    surface-bright: "#FAF8FE"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F8"
    surface-container: "#EFEDF3"
    surface-container-high: "#E9E7ED"
    surface-container-highest: "#E3E2E7"
    on-surface: "#1A1B1F"
    surface-variant: "#E3E2E7"
    on-surface-variant: "#5E5E63"
    outline: "#77777C"
    outline-variant: "#E3E2E7"
    inverse-surface: "#2F3034"
    inverse-on-surface: "#F1F0F6"
    inverse-primary: "#FFB3B6"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB3B6"
    on-primary: "#680019"
    primary-container: "#D92D4B"
    on-primary-container: "#FFF9F8"
    secondary: "#ADC6FF"
    on-secondary: "#002E69"
    secondary-container: "#4B8EFF"
    on-secondary-container: "#001434"
    tertiary: "#74D9B7"
    on-tertiary: "#00382A"
    tertiary-container: "#008366"
    on-tertiary-container: "#ECFFF5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121317"
    on-background: "#E3E2E7"
    surface: "#121317"
    surface-dim: "#121317"
    surface-bright: "#38393D"
    surface-container-lowest: "#1A1B1F"
    surface-container-low: "#1E1F24"
    surface-container: "#292A2E"
    surface-container-high: "#343439"
    surface-container-highest: "#3E3F44"
    on-surface: "#E3E2E7"
    surface-variant: "#343439"
    on-surface-variant: "#C7C6CB"
    outline: "#919095"
    outline-variant: "#343439"
    inverse-surface: "#E3E2E7"
    inverse-on-surface: "#2F3034"
    inverse-primary: "#BB1138"
    shadow: "#000000"
    scrim: "#000000"
```

Default mode is **light** (`bg-light-surface text-light-on-surface`). Never use pure `#000000` for surfaces. Never use color alone to convey macro or status meaning—always pair color with a clear text label and unit.

**SVG Progress Ring Token Mapping:** When passing colors directly to SVG stroke attributes, use exact token hex values rather than ad-hoc colors:
- Calorie / Caffeine ring stroke: `#D92D4B` (`light-primary-container`)
- Water ring stroke: `#0070EB` (`light-secondary-container`)
- Sugar ring stroke: `#B45309` (`macro-fat`)
- Calcium ring stroke: `#15803D` (`success`)
- Ring track stroke: `#EFEDF3` (`light-surface-container`)

> **Note (Dark Mode):** `dark` omits the `*-tint` / `on-*-tint` keys defined in `light`. Add matching dark tint tokens before enabling a dark-mode toggle.

## Typography

A calm, neo-grotesque pairing keeps nutritional data effortless to scan. **Wix Madefor Display** brings friendly geometric clarity to calorie totals and section headings, while **Instrument Sans** handles meal rows, macro labels, and body copy with generous x-height. **Source Code Pro** is reserved for optional nutrition-label or macro ratio readouts. **Material Symbols Outlined** (`wght,FILL@100..700,0..1`, `1em` square box) serves as the icon font, with `FILL: 1` reserved for the brand heart mark and `arrow_outward` for report/link affordances. All numeric metrics, calorie counts, percentages, and timestamps must use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop layout uses a centered **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, max 1280px) with generous outer margins and a sticky single-row crisp white top navigation header featuring the brand mark & sync indicator, a date stepper with calendar picker, and capsule section switcher tabs (`Summary`, `Micros`, `Macros`, `Focus Groups`, `Meal Planner`, `Confession Box`, `Projects`).

The `jeevn-board-summary` bento grid is organized into three balanced rows plus a footer:
- **Row 1 (5 / 7 split on `lg`):** `Calories Consumed` ring card + `Macronutrients` bars card (Protein, Carbs, Fat, Fiber).
- **Row 2 (7 / 5 split on `lg`):** `Day Log` checklist card (filter tabs: `Up next`, `Completed`, `Supplements`, `Meals`, `Reminders`) + `Training` summary card (Steps, Active Energy, Heart Rate).
- **Row 3 (5-column grid on `lg`, 2 on `sm`, 1 on mobile):** Daily Vitals & Intake — `Water`, `Sugar Intake`, `Caffeine`, `Calcium Intake`, and `Sleep Report`.
- **Footer:** 4-column quick-links grid (`Reports & Breakdowns`, `Daily Trackers`, `jeevn-board Spaces`, `Settings & Sync`).

On narrower viewports (`< 768px`), grids collapse cleanly to single-column vertical stacks with `16px` (`gutter-lg`) page padding and `-mobile` display tokens. Built on a strict `4px` / `8px` spacing scale: standard cards, modals, and the footer use `24px` (`card-pad`) padding, while compact summary/vitals bento cards use `16px` (`gutter-lg`). Grid gaps between cards are `20px` (`grid-gap`), and vertical spacing between sections is `32px` (`section`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  card-pad: 24px
  grid-gap: 20px
  section: 32px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** combined with **Ultra-Soft Ambient Shadows**, echoing Apple Health's tactile card surfaces. The page canvas sits at `surface` (`#F4F3F8`), while primary interactive cards sit at `surface-container-lowest` (`#FFFFFF`) with a subtle ambient shadow and `1px` low-contrast `outline-variant` hairline only where needed for crisp edge definition. Nested summary tiles inside a card use `surface-container-low` (`#F4F3F8`) with no shadow.

Canonical shadow levels used across the app:
- **Active segmented control / tab pill:** `0 1px 4px rgba(26, 27, 31, 0.06)`
- **Elevated dashboard card:** `0 2px 12px rgba(26, 27, 31, 0.04)`
- **Modal / dialog:** `0 12px 36px rgba(26, 27, 31, 0.14)`
- **Upcoming Day Log time chip accent:** `0 0 12px rgba(217, 45, 75, 0.24)` (reserved strictly for upcoming time pills)

Never use heavy drop shadows, neon glows, or backdrop-blur glassmorphism on data cards.

## Shapes

Generous, friendly corner radii define the Apple Health-inspired aesthetic. Primary dashboard cards use `20px` (`rounded-lg`), modals/dialogs use `24px` (`rounded-xl`), nested inner tiles and meal rows use `12px` (`rounded` / `DEFAULT`), and all interactive controls—segmented time toggles, filter chips, macro progress tracks, and primary action buttons—use full-radius capsule pills (`rounded-full`, `9999px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 14px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Hover and active state transitions on pill controls and meal rows land within `120ms` with `ease-out`. Progress ring fills and tab panel transitions decelerate smoothly over `280ms`. Nothing loops or pulses, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and matter-of-fact—never judgmental or preachy about calories. ("380 kcal remaining" rather than "Watch your intake!")
- **Capitalisation:** Sentence case for section titles, card headers, and button labels (`Log meal`, `Daily summary`, `Macronutrients`).
- **Terminology:** Use consistent nutrition terms: `Calories` (`kcal`), `Protein` (`g`), `Carbs` (`g`), `Fat` (`g`), `Goal`, `Consumed`, `Remaining`.
- **Action labels:** Verb-first labels (`Log meal`, `Add food`, `Edit goal`).
- **Numbers & units:** Always include units (`1,820 kcal`, `118 g`), format thousands with commas, and apply `tabular-nums` so columns align cleanly.

## Components

### Interaction States
- **Disabled navigation / placeholder actions:** Render with `text-light-on-surface-variant/60`, `cursor-not-allowed`, and `aria-disabled="true"` (and `disabled` on `<button>` elements) while target routes or reports are not yet implemented.

### Reference Stitch Files
Canonical HTML sticker sheets live in the Stitch project under `components/`:
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

### React Frontend Implementation (`jeevn-board/frontend/src/components/`)
- **Layout:** `layout/Layout.tsx`, `layout/Header.tsx`, `layout/Footer.tsx`
- **Summary:** `summary/CalorieCard.tsx`, `summary/MacronutrientsCard.tsx`, `summary/DayLogCard.tsx`, `summary/TrainingCard.tsx`, `summary/VitalsRow.tsx`, `summary/ProgressRing.tsx`, `summary/LogMealModal.tsx`
