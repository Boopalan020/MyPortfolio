@AGENTS.md

# Portfolio site (Boopalan M)

Single-page personal portfolio. Next.js 16 (App Router, Turbopack) + React 19 + Tailwind v4 + Framer Motion. Deployed on Vercel (`origin` = `github.com/Boopalan020/MyPortfolio`); pushes to `main` auto-redeploy.

## Structure

- `src/app/page.tsx` composes the page as an ordered list of section components: Navbar, Hero, About, Certifications, Testimonials, Skills, Experience, Projects, Education, Contact, Footer. Proof (certifications, testimonials) deliberately comes right after About — see `PRODUCT.md` (success = visitor verifies credentials).
- Visual style: clean, minimal developer portfolio (craft bar: brittanychiang.com, rauno.me). On desktop a two-column layout: `Hero.tsx` is a sticky intro column (photo, name, title, cert badges, CTAs, `SideNav.tsx` scroll-spy nav, socials); sections scroll on the right. `Navbar.tsx` is the mobile-only top bar. Both navs read `src/data/nav.ts`. One blue accent, Inter, light/dark following the system. Tokens live in `src/app/globals.css`; the direction contract is in `.impeccable/surfaces/src-app-page-tsx.md` and the system in `DESIGN.md`. The legacy per-section `tone` props still exist but all tones resolve to the one accent by design.
- `src/components/*.tsx` — one component per section. These are generic renderers over data, not hardcoded content.
- `src/data/resume.ts` — **all resume/content data** (typed exports: `contact`, `summary`, `skills`, `experience`, `education`, `featuredProjects`, `certifications`, `testimonials`). To change what's displayed (add a job, project, cert, skill, testimonial), edit this file, not the components.

## Adding a certification

Append an entry to the `certifications` array in `src/data/resume.ts` (`Certification` interface: `name`, `issuer`, `issueDate`, `expiryDate?`, `credentialId?`, `description`, `skills[]`, `badgeImage`, `credentialUrl`). `Certifications.tsx` renders each entry as a row: badge image, "SAP Certified · {short name}" (the "SAP Certified - " prefix is normalised), `Exam {credentialId}` (these values are SAP exam codes, so they are labelled as such), issue/expiry dates, and an always-visible "Verify on Credly" link to `credentialUrl`. The Hero also shows every badge as a small Credly-linked seal plus a count/year line derived from the data. `description`/`skills` stay in the data but are intentionally unrendered. Fully generic — no component/CSS changes are needed for a new entry.

When self-hosting a new badge image under `public/images/certs/`, fetch Credly's resized endpoint (`https://images.credly.com/size/680x680/images/{uuid}/blob`), not the full-resolution original (`images/{uuid}/blob`) — the original renders noticeably lighter/washed-out and won't match the other badges' tone.

To extract badge details (issue date, expiry, credential ID, skills) from a Credly public badge link, see the `credly-badge-extraction` memory — Credly badge pages are JS-rendered SPAs, so use the public OBI JSON API rather than fetching the page HTML.

## Adding a testimonial

Append an entry to the `testimonials` array in `src/data/resume.ts` (`Testimonial` interface: `quote`, `name`, `title`, `company`, optional `sourceUrl` — no photo/avatar field). `Testimonials.tsx` shows every testimonial at once in a static grid (no carousel or auto-advance), each with a "Read on LinkedIn" link when `sourceUrl` is set — no component/CSS changes needed for a new entry.

To source recommendation text from LinkedIn, see the `linkedin-recommendation-extraction` memory — use `claude-in-chrome` on `linkedin.com/in/{handle}/details/recommendations/` rather than trying an unauthenticated fetch.

## Working from a mobile / remote session

When changes originate from a Claude Code on the web session (not an interactive local session where the user is present to say "push it"), always create a feature branch and open a pull request rather than pushing directly to `main`. This gives a Vercel Preview Deployment to review before the change reaches the live site. Merge to `main` — and the resulting production deploy — should only happen after explicit user approval of the preview.

## Verifying changes

- `npx tsc --noEmit` and `npm run lint` before considering a change done.
- The badge `<img>` elements carry an `eslint-disable-next-line @next/next/no-img-element` comment (intentional; self-hosted Credly art), so lint should be clean.
- If the dev server serves stale CSS after large `globals.css` edits, stop it and delete `.next/` (Turbopack's persistent dev cache) before restarting.
- `npm run dev` runs Turbopack dev server on `localhost:3000`.
