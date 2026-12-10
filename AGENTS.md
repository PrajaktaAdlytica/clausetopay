# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

Use the Packing Floor art direction. Cards and interface panels remain level. Use Lenis with GSAP ScrollTrigger and provide a reduced-motion layout. Keep reviewer decisions independent of scrolling.

Use ClauseToPay as the company name. Pair explanatory cards with labelled, animated evidence graphics and custom ink-line icons consistent with the Packing Floor illustrations. Carry the icons into navigation and footer links.

Use section-specific paper textures. Keep hover styling off the homepage FAQ and scorecard, and use the correction-pack illustration as background artwork in the closing evaluation CTA.

Use the selected Punch Clock identity from public/brand across all brands and favicons.

Keep compact portrait frames in the homepage team section and larger, still compact frames on the Team page. Pair hover feedback with keyboard focus, leave profile actions visible on touch, honor reduced motion, and keep the fictional team disclosure visible.
