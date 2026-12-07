---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/components"]
---

## Scope
The single-page portfolio (`src/app/page.tsx` and its section components). Visitor mode: Experience. The proof leads: credentials are verifiable from the first viewport.

## Audience and job
Recruiters, hiring managers, consulting clients and SAP peers arriving from LinkedIn, a résumé or Credly. Their job is to judge in seconds who Boopalan is and whether his claims hold. Success means they open a Credly verification.

## Direction contract
THESIS: The category standard, played straight: a clean, minimal developer portfolio at the craft level of brittanychiang.com and rauno.me. It replaces the Security-Printed Credential world, which the user rejected as too dark, too green, too ornamental, old-fashioned, and too heavy a photo treatment. It refuses ornament, tinted photos, glass, glow, particles, and colour per section.
OWN-WORLD: Neutral white (light) or neutral near-black (dark) ground following the system theme. One blue accent for actions, links and the active state. Inter throughout with tabular numerals for dates. Hairline borders and soft surface fills. Rounded 12px cards that highlight on hover. The natural-colour photo is unfiltered.
STORY: The visitor reads the name, role and pitch, sees "4 SAP certifications, verifiable on Credly" with badges, clicks Verify, reads the testimonials, then scans experience, projects and skills.
FIRST VIEWPORT: Desktop has two columns. The sticky left column holds the round natural photo, a large name, the title, a one-line pitch, a badge row with the cert line, the primary "Verify certifications" button and the "Résumé" button, the section nav with a growing indicator line, then the social links and theme toggle. The right column starts with About. On mobile it stacks, with the top bar, the intro block and the actions in the fold.
FORM: The category standard (canon), chosen by the user in re-roll round 1 (safer register). Quality bar: brittanychiang.com and rauno.me. seed:1be67f3066ac84e1
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints
- All content stays in `src/data/resume.ts`. Components remain generic renderers.
- Light and dark themes both follow the system preference by default, with a toggle.
- WCAG AA contrast, reduced motion respected, content visible without JS, touch targets of at least 44px.
- Motion is limited to hover and focus micro-interactions (arrow nudge, card highlight, nav indicator growth). No ambient motion.
- Build path: code-led (no image generation).
