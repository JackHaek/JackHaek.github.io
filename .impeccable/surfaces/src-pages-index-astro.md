---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/about.astro","src/pages/projects.astro","src/pages/blog.astro"]
---

# Surface: jackhaek.dev (whole site)

Scope: home (Persuade), projects index (Experience), project/blog detail (Read), about, blog index. Code-led (no image generation available). Single theme; light mode, CODE_NAME UI titles and the logo carousel are retired by the user. MDX collections and their schemas stay untouched.

Audience/job: hiring screeners in defense/aerospace/sim; decide in minutes whether Jack fits sim-to-flight work. Action: open the CV or make contact; secondary, read a project writeup.

## Direction contract

THESIS: The site is a pilot's kneeboard stack of flight test cards. Every page is a card clipped to a sage Nomex kneeboard; the category default it refuses is the dark neon-accent dev portfolio with a split hero and a row of equal cards.

OWN-WORLD: Sage flight-suit green ground carrying 30-60% of every viewport; crisp white bond card stock with a printed header block grid, ruled tables, numbered test points, checkboxes, revision block; black grotesk ink (Archivo, wide/condensed widths), B612 Mono only for measured values, times, IDs; red ink only for limits and stamps (KIO box, COMPLETED/ACTIVE rubber stamps); one yellow card (debrief/contact). Brushed-aluminium kneeboard clip holds the nav.

STORY: Visitor sees a live test card: who Jack is, what LVC means as a moving picture, then the test reports (projects), equipment list (stack), and the debrief card with CV and contact.

FIRST VIEWPORT: Clip bar with nav across the top. One large card nearly full width: header grid (card no., name, role, rev, page), title JACK HAEK at ~5.5rem, objective line from the existing hero copy; a WebGL maneuver sketch occupying most of the card body (live track solid, virtual dashed, constructive dotted, labeled SYNTHETIC); test-point table at its side doubling as section nav with checkboxes; DOWNLOAD CV and CONTACT as the primary actions inside the card.

FORM: Flight test card / kneeboard (position 1 of my ordered list, user-chosen pick over assigned #6). seed:7f9e3db8602969f8. Signature interaction: scroll scrubs the maneuver time cursor; test points tick as aircraft passes; cards below deal off the stack with scroll-driven 3D rotation.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
