# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

CaterBatch uses The Service Map composition and palette. Keep The Service Pass typography and six- and four-pan illustrations. Use The Prep Edition stacked-pan brand mark, wordmark and four module sketches.

The homepage must carry the complete sales story, including the buyer problem, solution, fictional test cases, all four products, visible proposed pricing, evaluation terms, pilot CTA and footer. Use a rich emerald-lit kitchen hero and distinct visual backgrounds across chapters. Scroll should visibly change the kitchen scene and service state. Preserve the approved typography, brand mark, pans and module sketches.
