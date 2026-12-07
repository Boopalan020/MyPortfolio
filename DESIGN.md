---
name: Boopalan M — Portfolio
description: A clean, minimal developer portfolio for an SAP ABAP & BTP consultant; neutral ground, one blue accent, credentials verifiable from the first viewport.
colors:
  day-ground: "#ffffff"
  day-surface: "#f6f7f9"
  day-surface-hover: "#eef0f4"
  day-hairline: "#e4e6eb"
  day-ink: "#16181d"
  day-muted: "#5c6270"
  link-blue: "#2453d6"
  link-blue-strong: "#1b40ad"
  link-blue-soft: "rgba(36, 83, 214, 0.08)"
  day-on-accent: "#ffffff"
  night-ground: "#0e0f11"
  night-surface: "#16171a"
  night-surface-hover: "#1d1e22"
  night-hairline: "#26282c"
  night-ink: "#e8e9ec"
  night-muted: "#9c9fa6"
  link-blue-night: "#7ea4ff"
  link-blue-night-strong: "#a9c2ff"
  link-blue-night-soft: "rgba(126, 164, 255, 0.12)"
  night-on-accent: "#0e0f11"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "\"cv11\", \"ss01\""
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
  meta:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "0.025em"
    fontFeature: "tnum"
  nav:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "0.1em"
rounded:
  badge: "6px"
  control: "8px"
  card: "12px"
  dialog: "16px"
  full: "9999px"
spacing:
  gutter: "24px"
  gutter-lg: "48px"
  column-gap: "64px"
  card-pad: "16px"
  card-pad-lg: "24px"
  section: "64px"
  section-lg: "96px"
  heading-gap: "32px"
  date-column: "120px"
components:
  button-primary:
    backgroundColor: "{colors.link-blue}"
    textColor: "{colors.day-on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.day-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.day-surface}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.day-muted}"
    rounded: "{rounded.control}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-ink}"
  row-card:
    backgroundColor: "transparent"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  row-card-hover:
    backgroundColor: "{colors.day-surface}"
  quote-card:
    backgroundColor: "transparent"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad-lg}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.day-muted}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  nav-link:
    textColor: "{colors.day-muted}"
    typography: "{typography.nav}"
  nav-link-active:
    textColor: "{colors.day-ink}"
    typography: "{typography.nav}"
  dialog:
    backgroundColor: "{colors.day-ground}"
    rounded: "{rounded.dialog}"
    padding: "28px"
---

# Design System: Boopalan M — Portfolio

## Overview

**Creative North Star: "The Quiet Index"**

The category standard, played straight. The page is a well-set index of one person's work: a sticky intro column on the left that never moves, and a reading column on the right that scrolls through About, the proof, and the record. The craft bar is brittanychiang.com and rauno.me: the quality lives in spacing, type weight, hairlines and small, exact hover responses, not in decoration.

The ground is neutral in both themes: pure white by day, a cool near-black by night, following the system preference with a toggle. One blue does every job that means "you can act here": the primary button, links, the "Verify on Credly" and "Read on LinkedIn" actions, project titles on hover, the active state, focus rings, caret and selection. Tags are neutral. Everything else is ink, muted ink and hairlines. Density is calm and list-like; most records are rows that only reveal their card edge on hover, and that card bleeds outward so the row content stays flush with the section heading.

It replaces a rejected ornamental "security-printed credential" world and refuses its devices: no guilloché, no seals, no engraved rules, no tinted or filtered photos, no colour per section, no glow, no particles, no ambient motion.

Motion is answer, never ambience: nothing moves on its own, and every animation responds to something the visitor did. Most of it is 100–200ms hover, press and focus feedback. There is one focal moment, "proof arrives": when the visitor follows a link to Certifications, each certification row briefly takes an accent wash and hairline in turn after the scroll has finished, then settles back. Overlays (the project dialog, the mobile menu) arrive with a fast fade plus a short rise or drop on `cubic-bezier(0.16, 1, 0.3, 1)`, and switching theme cross-fades. Under reduced motion, colour and opacity feedback stays and all spatial movement is removed.

**Key Characteristics:**
- Neutral ground (white / near-black) with one blue accent, theme follows the system.
- Inter throughout; hierarchy from weight and size, tabular numerals for dates and stats.
- Hairline borders and soft surface fills instead of shadows.
- 12px rounded cards that are borderless at rest and highlight on hover.
- Two-column desktop: sticky intro with the section nav, scrolling main.
- Motion only answers a visitor action: micro-feedback, one "proof arrives" wash, overlay entrances, a theme cross-fade.

## Colors

A neutral two-theme palette with a single blue that marks every actionable thing.

### Primary
- **Link Blue** (`link-blue` by day, `link-blue-night` by night; `--accent`): the only accent. Primary button fill, every text link and verify action, project titles on hover, contact links on hover, focus outline, caret. The night value is lifted so it holds AA contrast on the near-black ground.
- **Link Blue Strong** (`--accent-strong`): reserved deeper/lighter step of the accent; defined in both themes for emphasis states.
- **Link Blue Soft** (`--accent-soft`): an 8% (day) / 12% (night) wash of the accent. Text selection only.
- **On Accent** (`--accent-contrast`): label colour on the primary button (white by day, ground colour by night).

### Neutral
- **Ground** (`day-ground` / `night-ground`, `--background`): page background, dialog background, and the solid fill of the mobile top bar and sticky mobile section headings.
- **Surface** (`--surface`): the hover fill of row cards, icon buttons and outline buttons; badge backing.
- **Surface Hover** (`--surface-hover`): one step deeper than surface, available for nested hover.
- **Hairline** (`--border`): 1px borders on cards, tag and skill pill outlines, the left rule of the Experience engagement list, the mobile top bar, the footer rule, photo and badge rings, list markers, scrollbar thumb.
- **Ink** (`--foreground`): name, headings, titles, active nav.
- **Muted** (`--muted`): body prose in About, descriptions, meta lines, inactive nav and its indicator line (at 60%).

### Named Rules
**The One Blue Rule.** Blue means "actionable or verifiable" and nothing else. Colour never encodes section or category, so tags and skills are neutral outline pills: the legacy tone variables (`teal`, `amber`, `violet`, `rose`, `emerald` and their `-strong`/`-soft` variants) all alias the accent in `globals.css`, and any new section uses the same blue.

**The Neutral Ground Rule.** Both grounds are neutral; the night ground and its surfaces are a near-neutral near-black (`#0e0f11`, with only a trace of cool), never tinted blue, green, warm or saturated. No gradients on the ground.

## Typography

**Display Font:** Inter (via `next/font`, `--font-sans`, with system-ui fallback)
**Body Font:** Inter
**Label/Mono Font:** none; dates and stats use Inter with tabular numerals (`.tabular`)

**Character:** One sans family carries the whole page, set with Inter's `cv11` and `ss01` stylistic alternates. Hierarchy comes from weight (700 name, 600 titles, 400 prose) and from muted versus ink colour, not from a second face.

### Hierarchy
- **Display** (700, 2.25rem → 3rem at `sm`, tight tracking): the name in the intro column only.
- **Headline** (700, 1.25rem, tight tracking): section headings (`h2`) on desktop. On mobile the same heading becomes a sticky 0.875rem bold uppercase bar with wide tracking.
- **Title** (600, 1rem, snug): record titles: certification names, experience roles (company and location follow in muted small body), project names, education degree, testimonial signatory. The intro role line is 500 at 1.125 → 1.25rem.
- **Body** (400, 1rem, line-height 1.625): About summary and testimonial quotes; muted for the summary. Intro pitch capped at `max-w-sm`; section descriptions at `max-w-prose`.
- **Body small** (400, 0.875rem): descriptions, meta lines, engagement names, dialog bullets, contact details.
- **Label** (600, 0.875rem): buttons; 500 for inline verify links.
- **Meta** (600, 0.75rem, 0.025em, uppercase, tabular): the period column in Experience, Projects and Education.
- **Nav** (600, 0.75rem, 0.1em, uppercase): desktop section nav labels.

### Named Rules
**The Tabular Dates Rule.** Every date, period, exam code and count uses tabular numerals so columns of dates align.

**The One Family Rule.** Inter only. Hierarchy is weight, size and ink/muted contrast; no display serif, no mono.

## Layout

A centred `max-w-6xl` (72rem) frame with 24px gutters (48px from `lg`). From `lg` it becomes two columns 64px apart: a 46% intro column that is `sticky top-0` and full viewport height (photo, name, role, pitch, location, badge row with the certification line, the two actions, the section nav, then socials and theme toggle pinned to the bottom), and a 54% scrolling main column with 96px top and bottom padding. Below `lg` it stacks: a sticky 56px top bar, then the intro block, then the sections.

Sections are spaced 64px apart on mobile and 96px on desktop (the first sits flush), with the heading 32px above content and scroll anchors offset below the top bar. Records share one grid: a 7.5rem (120px) period column and a content column from `sm`, 24px apart, used by Experience, Projects and Education, so dates align down the page. Lists of cards stack with 12–16px gaps; experience entries are 40px apart. Hover cards bleed outward by their own padding (−12/−16px margin) so row text aligns flush with the section heading and the 7.5rem period column of non-card sections. Contact details split into three columns from `sm`.

## Elevation & Depth

Flat. Separation comes from hairlines and surface fills, and from hover state, not from shadows. Shadows belong only to the two overlays: the project dialog, which floats over a 50% black scrim, and the mobile menu, which hangs below the top bar.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 24px 48px -12px rgba(0,0,0,0.35)`): the project detail dialog.
- **Menu drop** (`box-shadow: 0 16px 32px -16px rgba(0,0,0,0.35)`): the mobile menu overlay.

### Named Rules
**The Flat-By-Default Rule.** Cards are flat at rest and gain a hairline border and surface fill on hover. Shadows are reserved for overlays that truly sit above the page (the dialog and the mobile menu).

## Shapes

Softly rounded and consistent: 6px on the hero badge tiles; 8px on buttons, icon buttons and certification badge tiles; 12px on every card (certification rows, testimonials, project rows); 16px on the dialog. Fully round for the portrait, the logo and tag/skill pills. Badge art is never cropped: tiles are squares with the badge contained inside. Borders are always 1px hairlines; the portrait and every badge tile carry a 1px hairline ring.

## Components

### Buttons
Quiet, compact, confident.
- **Shape:** 8px corners, minimum 44px tall, 20px horizontal padding, label type at 600, 16–17px leading icon.
- **Primary:** solid Link Blue with On Accent label. Used once, for "Verify certifications" in the intro. Hover raises brightness to 110%; press scales to 0.97 over 100ms. It links to #certifications and so triggers the "proof arrives" moment.
- **Outline:** transparent with a hairline border and ink label; hover darkens the border to 40% ink and fills with surface. Résumé downloads.
- **Icon button:** 44px square, muted icon, hover fills surface and turns the icon ink. Socials, theme toggle, menu, dialog close.
- **Focus:** global 2px accent outline offset 3px with 4px radius.

### Chips
- **Style:** fully round neutral outline pill: transparent fill, 1px hairline border, muted text at 0.75rem regular weight, 4px × 12px padding. Skills and project technology tags. Non-interactive; never accent-coloured.

### Cards / Containers
- **Row card** (certifications, projects): 12px corners, transparent border and fill at rest; hover shows the hairline border and surface fill. The whole row is the link or button. 12–16px padding, offset by an equal negative margin so the card bleeds outward and content stays flush with the heading.
- **Certification row:** 64–72px badge tile (8px corners, hairline ring), title "SAP Certified · …", a tabular meta line (exam, issued, valid to), and a Link Blue "Verify on Credly" with an up-right arrow.
- **Project row:** period column + title, company, description and tags, ordered newest first by period start; the title turns blue on hover and opens a dialog.
- **Project dialog:** 16px corners, ground fill, hairline border, dialog-lift shadow, max 32rem wide and 85vh tall. It enters with a 140ms fade plus a 280ms rise from 10px below at 98% scale; the scrim fades its colour from transparent to 50% black over 200ms (the colour animates, not the container's opacity, so the page never shows through the panel). Focus moves to the close button and returns to the trigger; Escape and scrim click close it.
- **Quote card** (testimonials): 12px corners, hairline border always visible, 24px padding; quote at 90% ink, then signatory, role · company and an optional "Read on LinkedIn" link.
- **Engagement list** (experience): not a card. Under each role, the client engagements are a plain list on a 1px hairline left rule with 16px indent: engagement name in 90% ink small body, its period below in tabular muted 0.75rem. No disclosure; case studies live in Selected work.

### Navigation
- **Desktop side nav:** in the intro column. Each item is a horizontal line followed by an uppercase tracked label. At rest the line is 32px in 60% muted and the label muted; on hover, focus or when the section is in view (scroll-spied, `aria-current="location"`) the line grows to 64px in ink and the label turns ink, over 200ms ease-out.
- **Mobile top bar:** sticky 56px bar on a solid ground fill (no blur) with a bottom hairline, logo (28px) and name on the left, theme toggle and a 44px menu button on the right; the menu opens as an absolutely positioned overlay under the bar (hairline top and bottom, menu-drop shadow), entering with a 100ms fade plus a 6px drop over 180ms: a list of 48px-tall rows that fill with surface on hover, ending in an outlined résumé row.

### Verify Link (signature)
Link Blue text at 500 with a 15px up-right arrow that nudges 2px up and right on hover, plus a visually hidden "(opens in a new tab)". Used for every external proof: Credly badges, LinkedIn recommendations, project rows.

### Proof Arrives (signature motion)
The page's one focal moment. When a visitor follows any link to #certifications (the primary button, the nav), the certification rows react once the smooth scroll has ended (`scrollend`). The same happens immediately under reduced motion or when nothing scrolls, and once when the page loads with that hash. Each row in turn (110ms stagger) holds an accent-soft fill and a 45%-accent hairline for the first 45% of a 1.8s `cubic-bezier(0.16, 1, 0.3, 1)` animation, then settles back. There is no hard-coded end state, so it lands on the row's own rest or hover style without a snap. Colour carries the whole moment, so it plays the same under reduced motion. The section is fully visible without it.

### Theme Toggle
44px icon button (sun/moon). The switch cross-fades over 260ms ease-out through a View Transition. When View Transitions are unsupported or reduced motion is set, it changes instantly, with the 0.2s ground and ink colour transition as a fallback.

### Badge Row (signature)
In the intro: every certification badge as a 44px square tile with 6px corners, 8px apart, surface backing and a hairline ring, the badge art contained uncropped; each links to its Credly page and lifts 2px on hover. The row sits beside a two-line count/year statement ("N SAP certifications · years" / "Each one verifiable on Credly").

## Do's and Don'ts

### Do:
- **Do** use the one accent for every actionable or verifiable thing and nothing else.
- **Do** keep cards borderless at rest and reveal the hairline border and surface fill on hover, bleeding the card outward so content aligns flush with headings.
- **Do** align dates in the shared 7.5rem period column with tabular numerals.
- **Do** make every motion answer a visitor action: 100–200ms ease-out hover, press and focus responses (arrow nudge, card highlight, nav line growth, badge lift, 0.97 press), overlay entrances on `cubic-bezier(0.16, 1, 0.3, 1)`, and the 260ms theme cross-fade.
- **Do** keep reduced motion as colour and opacity only: drop rises, drops, scale and smooth scrolling, and keep the fades and the "proof arrives" wash.
- **Do** keep every touch target at least 44px.
- **Do** show the portrait in its natural colour, unfiltered, in a circle with a hairline ring.
- **Do** use the "[B]" logo rasters as supplied (`logo-light.png` / `logo-dark.png`, swapped by theme).

### Don't:
- **Don't** colour sections or tags; the tone props are inert and tags are neutral outline pills.
- **Don't** add ornament: no guilloché, seals, engraved double rules, microprint, or decorative line work.
- **Don't** tint, grayscale, blend or vignette photos.
- **Don't** use glow, particles, gradient fills, backdrop blur, or soft drop shadows on cards; sticky bars are solid ground.
- **Don't** add ambient, looping, on-load or scroll-position-triggered motion; nothing animates on its own.
- **Don't** give an arrival animation a fixed end state; it settles back into the element's own rest or hover style.
- **Don't** introduce a second typeface or a mono for data; tabular Inter carries numbers.
- **Don't** recolour or redraw the "[B]" logo.
