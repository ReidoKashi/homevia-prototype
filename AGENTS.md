# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## HomeVia Product Decisions

- Use the supplied HomeVia blue/cyan logo lockups as authoritative brand assets.
- The desktop patient queue follows visual direction 1; the patient record follows visual direction 2.
- Mobile is a true responsive browser experience with a one-column timeline and bottom navigation, not a desktop canvas scaled down.
- The primary persona is a care coordinator. All records are fictional, stored only in the current browser, and resettable.
- The public release target is `ReidoKashi/homevia-prototype` on GitHub Pages.
