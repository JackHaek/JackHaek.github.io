# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers, recruiters, and engineering leads at defense, aerospace, and simulation employers evaluating Jack Haek for a next role. They arrive from a résumé, LinkedIn, or a shared link, spend minutes rather than hours, and need to decide quickly whether his experience matches a modeling-and-simulation or systems role.

Secondary: engineering peers who find the project writeups and field notes useful. The blog exists to build peer credibility over time, but it serves the hiring goal first.

## Product Purpose

jackhaek.dev is Jack Haek's personal portfolio and blog. It presents his professional experience, education, and project writeups, offers a downloadable CV, and lets visitors reach him via email (contact modal), GitHub, and LinkedIn. Success means a qualified visitor leaves convinced he is the person to talk to for sim-to-flight work and takes a next step: opens the CV, reads a writeup, or makes contact.

## Positioning

Sim-to-flight specialist. Jack is a Modeling and Simulation Engineer working on Live-Virtual-Constructive (LVC) environments: blending live flight telemetry with virtual simulations and constructive models into unified training and test systems. That niche is the headline. The side projects (from-scratch FFT, GAN-based audio decorrelation, real-time Go/SSE and WebSocket apps, this site's own design system) are supporting evidence of depth and range, not the lead claim.

## Operating Context

- Visitors read on desktop during screening and on phones from LinkedIn or a message link.
- Content is authored by Jack in MDX content collections (`src/content/projects`, `blog`, `experience`, `education`); the README documents the authoring rules and the shared HTML layout blocks (stat grid, callout, arch diagram, dev timeline, perf bars, scan-line image).
- Deployed to GitHub Pages at jackhaek.dev from `main`; CI runs `astro check` and a build.

## Capabilities and Constraints

- Astro 6 static site with MDX, KaTeX math, and Mermaid diagrams. No Tailwind, no UI framework; a hand-rolled CSS token system in `src/styles/global.css` and vanilla JS. **This stack is a binding constraint**: the site is itself a portfolio piece.
- View Transitions (ClientRouter) with card-to-detail morphs; global `data-reveal` scroll reveal.
- Contact form via EmailJS in `ContactModal.astro`, available on every page.
- Project and blog listings filter by fixed category enums enforced in `src/content.config.ts`.
- **Defense work is described only at a public, high level.** No program names, systems, or details beyond what is currently published (Radiance Technologies, Wright-Patterson AFB, AFRL, LVC/M&S). Future copy, imagery, and project pages must not invent or expand on program specifics.
- Decided (Dec 2026 redesign): the site ships a single theme (light mode retired), the `CODE_NAME` heading voice is retired in the UI (collection titles display in plain form), and the tech-logo carousel is removed.

## Brand Commitments

- Name: Jack Haek; domain jackhaek.dev.
- Professional portraits in `src/assets/professional1.png` and `professional2.png`; CV at `public/JackHaekCV.pdf`.
- No other brand commitments confirmed; the existing "Kinetic Blueprint" look (`src/kinetic_logic.md`) is the incumbent implementation, not a product commitment.

## Evidence on Hand

- Experience (6 entries): Radiance Technologies (M&S Engineer, 2025–present, LVC team), Leading Edge Lighting (contractor), Medical College of Wisconsin (data science co-op), GEOST (satellite payload camera software, NASA cFS), RTM Engineering, Direct Supply.
- Education: M.S. Software Engineering, Arizona State University (2026); B.S. Computer Science, MSOE (2024, AI/ML, University Scholars Honors).
- Projects with full writeups and GitHub links: FFT from scratch, Neural Audio Decorrelation (GAN), Nightreign Aid (Go/React/SSE), Ultimate Tic-Tac-Toe (Go WebSockets/Next.js), this portfolio site.
- Placeholder content only, never to be presented as Jack's work: `src/content/examples/` (sample projects and blog posts), and the hard-coded "Containerized Battlespace for AI Agent Competition" research card on the home page unless Jack confirms it.
- **No published blog posts yet**: `src/content/blog/` does not exist, so `/blog` shows an empty state. No testimonials, metrics from employers, or publications exist; do not fabricate them.

## Product Principles

1. Lead with the sim-to-flight niche; everything else supports it.
2. Respect the screener's time: experience, proof, and contact must be reachable in seconds on any device.
3. Show depth through real work: writeups explain how something was built and why, with honest metrics.
4. Public-safe by default: say what the role is, never what the program is.
5. The site's own engineering is evidence; keep it hand-built, fast, and accessible.
