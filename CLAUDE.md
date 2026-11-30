# CLAUDE.md — Elixir Forge Website (ausai.ltd)

## What this project is

The public website for Elixir Forge, an AI services studio based in Adelaide, Australia. Pure English, 5 pages. It replaces the current www.ausai.ltd site ("Tarnished AI — Enterprise On-Premises AI"). Status: new build, starting from the approved plan (PLAN.md). The brand name Elixir Forge and the slogan "Let AI Do Everything." are confirmed. The logo is in assets/elixir-forge-logo.webp.

## Tech stack

- Language: HTML, CSS, JavaScript (static site, no framework required)
- Framework: none (static files); Tailwind CSS via CDN if the Planner prefers a utility layer — do not mix libraries
- Database: none
- Package manager: none
- Hosting / runtime: Cloudflare static hosting (deployment is a SEPARATE step decided by the human — do not deploy)

## Design direction (web pages and UI)

References: Linear (https://linear.app/), Apple (apple.com) and Muse (muse.ai) — restrained, typography first, generous whitespace, neutral colours with a single accent colour.

- Direction for this project: Muse-style for dark showcase pages
- If Muse-style: background ~#050505, white bold left-aligned headline, muted grey body (~#9B9B9F), single vivid blue accent (~#0064E0), product visual left + copy right, dark cards with 16–24 px radius, at most ONE playful motif per page.
- Accent colour (only one, used site-wide): #0064E0 — buttons, links, one highlight per section
- Font: Inter, system sans fallback
- Type scale: display 48–64 / heading 28–36 / body 16–17 / caption 13–14 px
- Spacing: multiples of 8; section padding 80–120 px; content max width ~1200 px
- Radius / border / shadow: 16–24 px radius on dark cards, 1 px hairline borders, one very subtle shadow at most
- Components: Tailwind CSS (CDN) if used; otherwise plain CSS with the tokens above. Do not mix component libraries.

Banned on every page: centred hero with a purple-blue gradient; three equal filler cards; glassmorphism / glow / heavy shadows; emoji as icons; invented testimonials, metrics, prices or logos; Lorem ipsum; more than one accent colour; cramped type with no whitespace. One screen, one visual focus.

Planner: a UI plan needs a design section. Typer: build only with the tokens above. Verifier: screenshot desktop + mobile and reject any page that breaks this section.

## Project layout

- index.html — Home
- services.html — Services
- process.html — Process
- about.html — About
- contact.html — Contact
- assets/ — logo and images (elixir-forge-logo.webp is the header logo)
- PLAN.md — the approved website plan (source of truth for content and structure)
- CLAUDE.md — this file

## Commands

- Install: none — static site, no dependencies (unless the Planner adds a build step, in which case update this file)
- Run in development: `python3 -m http.server 8000` from the project root, then open http://localhost:8000
- Build: none — static files served directly
- Test: manual — open every page at desktop and mobile widths, screenshot both, and check against the Design direction section above
- Lint / format: none

## Rules for all agents

- Run the test command before calling any task done.
- Keep changes small and inside the approved plan's scope.
- Never commit secrets, API keys or credentials; use environment variables and say which ones a change needs.
- Never run destructive commands without explicit human approval.
- Match the existing code style; do not reformat unrelated files.
- When unsure, ask or flag it — do not guess silently.
- Brand: Elixir Forge. Slogan: "Let AI Do Everything." The name Tarnished AI is retired — do not use it anywhere on the site.
- Positioning: no flashy, empty AI hype. Every service is described as concrete, deliverable work: what gets done, what the client receives, what it saves or improves. Numbers only when they are real and checkable from delivered work; otherwise state the work plainly.
- Copy is English only. No Chinese page at launch.
- One call to action site-wide: Book a free consultation.
- Floating assistant widget: bottom-right circular button on every page showing the assistant avatar (assets/assistant-avatar.webp, Muse's Christmas portrait). Fixed script, no AI: greeting asks for contact details; the first message is treated as contact details and gets the thank-you reply; every later message gets the canned 'please browse the website' reply. Exact English copy in PLAN.md §10. Each lead is appended to a server-side leads file (never a public site file) and emailed to the site contact address so Muse can notify the human; do not invent an endpoint.
- Contact email: use the address shown on the current live site (www.ausai.ltd). Do not invent an address; if it cannot be read from the live site, flag it and use a clearly marked placeholder.
- Logo: assets/elixir-forge-logo.webp (white flask with a blue droplet and molecule node on flat #050505). Use as the header logo. Do not recolour, redraw or stretch it.
- Do NOT deploy to production. Build the static site and a local preview only. Deployment to www.ausai.ltd is a separate step decided by the human.
- No invented testimonials, client counts, savings percentages, prices, client logos or stock filler imagery.

## Definition of done

A task is done only when: the plan's acceptance criteria are all met, tests pass, the Verifier has approved, and a human has reviewed the final diff.
