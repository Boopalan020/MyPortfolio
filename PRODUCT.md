# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The site is Boopalan M's personal brand. Anyone who wants to size up his work reads it: recruiters, hiring managers, potential consulting clients, peers and his SAP network, usually arriving from LinkedIn, a résumé or a Credly badge. They want to know quickly who he is, what he can do in SAP, and whether they can trust it.

## Product Purpose
A single-page portfolio that builds and holds Boopalan's professional identity as an SAP ABAP & BTP Consultant. It shows his experience, projects, skills, certifications and colleague testimonials in one place, and lets visitors contact him or download his résumé.

Success means a visitor leaves **having verified his credentials**: they have seen the SAP certifications (each linked to Credly) and the colleague testimonials, and they trust the claims made elsewhere on the page. Contact and the résumé download come after that.

## Positioning
His range is the claim another SAP developer couldn't truthfully copy. Taken together:
- **Classic ABAP and modern BTP:** S/4HANA ABAP (reports, enhancements, CDS, OData, Adobe Forms) through to SAP BTP, CAP (Node.js), Build Process Automation, UI5/Fiori and clean-core remediation.
- **Techno-functional:** hands-on SD and MM process knowledge (order-to-cash, procure-to-pay), not just development.
- **Owns the solution design:** architected and delivered end-to-end solutions himself, for example the BTP Invoice Automation proof of concept and the BTP Timesheet Application, which went from Figma to deployment.
- **Current, verifiable certifications:** four SAP certifications issued in 2026 (ABAP Cloud Back-End Developer, BTP Solution Architect, SAP Build Developer, Integration Developer), each verifiable on Credly.

## Operating Context
- Visitors reach the site from LinkedIn, résumé PDFs and Credly badge links. It's mostly scanned on desktop and phone.
- Certifications are verified by clicking out to the public Credly badge page.
- Testimonials come from real LinkedIn recommendations.
- The site deploys on Vercel from the `main` branch of `github.com/Boopalan020/MyPortfolio`. Changes made from remote sessions go through a feature branch and a preview deployment first.

## Capabilities and Constraints
- Next.js 16 App Router, React 19, Tailwind v4, Framer Motion. One page, composed of ordered section components.
- **All content lives in `src/data/resume.ts`.** Components are generic renderers over that data. Content changes go in the data file, not the components.
- The site has light and dark themes, follows the system preference by default, and has a toggle.
- The section order (since Dec 2026) is Hero, About, Certifications, Testimonials, Skills, Experience, Projects, Education, Contact. The proof sections come first at the user's request ("credentials up front").
- Badge images are self-hosted under `public/images/certs/`, using Credly's 680×680 resized endpoint.
- Undecided: whether the site leans more toward consulting engagements or full-time roles. The current copy mentions both.

## Brand Commitments
- Name: **Boopalan M**. Title: **SAP ABAP & BTP Consultant**. Based in Sankagiri, Salem, Tamil Nadu, India.
- The "[B]" logo mark (bracketed B, teal-to-violet) has light and dark variants (`public/images/logo-light.png`, `logo-dark.png`). It is an existing brand asset and is kept as is.
- Voice: professional, factual, first person in the summary, with no hype.

## Evidence on Hand
- Experience, projects, skills and education: `src/data/resume.ts`.
- Four SAP certifications, each with a credential ID and a Credly verification URL: `src/data/resume.ts`, badge art in `public/images/certs/`.
- Two LinkedIn recommendations, from Goutham Arumugam and Gaja Abhinenyu Amsaraju (IT-Resonance Inc).
- Profile photo (`public/images/profile-v2.jpg` / `.webp`) and résumé PDF (`/Boopalan_M_Resume.pdf`).
- About stats: 5+ years, 2 companies, 8+ client engagements, 10+ BTP services used.
- **Absent, so never fabricate:** screenshots or demos of client work (client projects are confidential), public code repositories for that work, quantified business outcomes, client logos, and further testimonials.

## Product Principles
1. **Proof over claims.** Every strong statement should sit close to the evidence for it: a Credly-verified certification, a named testimonial or a specific project.
2. **Show the range as one story.** ABAP, BTP and functional SD/MM knowledge belong to one consultant, not three separate lists.
3. **Fast to judge.** A visitor scanning for 30 seconds should come away with his name, role, range and verified credentials.
4. **Factual and his own.** The site uses only real content from the data file, and the identity should feel personal rather than templated.
5. **Data-driven and maintainable.** A new certification, project or testimonial is a data edit, never a redesign.

## Accessibility & Inclusion
WCAG 2.1 AA as a baseline: readable contrast in both themes, keyboard access, respect for reduced-motion preferences, and touch targets of at least 44px on phones.
