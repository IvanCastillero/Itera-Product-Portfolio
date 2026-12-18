---
name: "Ma & Kanso Editorial Portfolio"
description: "Contemporary Japanese minimalism meets sophisticated editorial web design for Iván Castillero's product management portfolio."
---

## Overview

This design system establishes a quiet, authoritative editorial identity for **Iván Castillero**, a Product Manager with a background in psychology, data science, AI, and technology. Rooted in the principles of *Ma* (intentional negative space), *Kanso* (simplicity), and *Shibui* (understated elegance), the system treats the viewport like fine archival paper. Every element earns its place through typographic clarity, asymmetrical balance, and calm restraint—never relying on dashboard chrome, decorative badges, gradients, or literal cultural motifs.

## Colors

The palette is anchored in warm off-white archival paper (`surface`) and deep charcoal ink (`on-surface`), punctuated sparingly by restrained moss green (`primary`) and terracotta (`secondary`) accents for active states, editorial rules, and key links.

- **Paper & Ink:** `#FBF9F4` warm paper background with `#1B1C19` charcoal primary text and `#434843` muted charcoal secondary text.
- **Moss Green (`primary`):** `#273B2C` for primary actions, active navigation indicators, and structural focus.
- **Terracotta (`secondary`):** `#95492C` for subtle editorial highlights, hover underlines, and restrained accent markers.
- **Hairline Rules (`outline-variant`):** `#C3C8C1` for delicate 1px horizontal and vertical dividers that organize space without enclosing it in boxes.

```yaml
colors:
  light:
    primary: "#273B2C"
    on-primary: "#FFFFFF"
    primary-container: "#3D5242"
    on-primary-container: "#ADC4B0"
    secondary: "#95492C"
    on-secondary: "#FFFFFF"
    secondary-container: "#FF9D7A"
    on-secondary-container: "#773217"
    tertiary: "#4B2F33"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#644549"
    on-tertiary-container: "#DEB4B9"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F4"
    on-background: "#1B1C19"
    surface: "#FBF9F4"
    surface-dim: "#DBDAD5"
    surface-bright: "#FBF9F4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3EE"
    surface-container: "#F0EEE9"
    surface-container-high: "#EAE8E3"
    surface-container-highest: "#E4E2DD"
    on-surface: "#1B1C19"
    surface-variant: "#DFE4DC"
    on-surface-variant: "#434843"
    outline: "#737872"
    outline-variant: "#C3C8C1"
    inverse-surface: "#30312E"
    inverse-on-surface: "#F2F1EC"
    inverse-primary: "#B5CDB8"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#B5CDB8"
    on-primary: "#213526"
    primary-container: "#3D5242"
    on-primary-container: "#ADC4B0"
    secondary: "#FFB59B"
    on-secondary: "#591C03"
    secondary-container: "#773217"
    on-secondary-container: "#FD9C79"
    tertiary: "#E6BCC1"
    on-tertiary: "#44292D"
    tertiary-container: "#644549"
    on-tertiary-container: "#DEB4B9"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131411"
    on-background: "#E4E2DD"
    surface: "#131411"
    surface-dim: "#131411"
    surface-bright: "#393936"
    surface-container-lowest: "#0E0E0C"
    surface-container-low: "#1B1C19"
    surface-container: "#1F201D"
    surface-container-high: "#2A2A27"
    surface-container-highest: "#353532"
    on-surface: "#E4E2DD"
    surface-variant: "#434843"
    on-surface-variant: "#C3C8C1"
    outline: "#8D928C"
    outline-variant: "#434843"
    inverse-surface: "#E4E2DD"
    inverse-on-surface: "#30312E"
    inverse-primary: "#4E6353"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-voice editorial hierarchy: **Crimson Pro** brings literary warmth and authority to display headlines and monumental business impact figures; **Commissioner** provides crisp, humanist clarity for body prose and navigation; and **Source Code Pro** anchors quiet technical metadata, years, and metric captions. All impact numerals use `tabular-nums`.

```yaml
typography:
  display-xl:
    fontFamily: "Crimson Pro"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 76px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Crimson Pro"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

The layout uses a 12-column editorial grid on desktop (`max-w-[1320px]`) with generous horizontal margins (`page-margin`) and expansive vertical breathing room (`section` and `section-lg`) to honor *Ma*. Asymmetry is achieved by intentionally leaving columns empty rather than filling every track. On mobile, multi-column spreads collapse into a single clean column with comfortable vertical cadence.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section: 80px
  section-lg: 128px
  page-margin: 32px
```

## Elevation & Depth

Flat archival surface with **tonal layering and hairline rules** only. There are no drop shadows, no glassmorphism, no background grids, and no gradient fills. Hierarchy is established through whitespace, typographic scale, subtle tonal shifts (`surface` to `surface-container-low`), and 1px `outline-variant` dividers.

## Shapes

Sharp, architectural precision. Imagery and interactive surfaces use minimal or zero corner rounding to echo printed editorial folios and gallery mounts.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are quiet, deliberate, and unhurried. Hover states reveal subtle underline draws, gentle tonal shifts, or quiet image scale within fixed frames. Nothing bounces, pulses, or loops. All transitions respect `prefers-reduced-motion` and animate only `opacity`, `transform`, and `color`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  underline-draw:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, analytical, human-centered, and precise. Written in first person without hype or corporate buzzwords.
- **Capitalisation:** Sentence case for headings, navigation, and actions. Restrained uppercase tracking (`label-sm`) only for quiet section indices or year/domain metadata.
- **Avoid:** Dashboard aesthetics, bento grids, decorative pill badges, excessive card containers, gradients, background grid patterns, unnecessary icons, and literal Japanese cultural motifs.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
