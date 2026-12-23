# Tasks

Codex owns the Pimfolio client folder and all dependency changes.

- Complete — Captured all six reference routes, original assets, breakpoints and interaction states under `doc/reference/`.
- Complete — Built the Astro pages, shared Tailwind components and live scene under `src/`, with assets under `public/`.
- Complete — Validated the production build and Chromium preview. Added repeatable browser checks in `doc/verify.mjs` and recorded results and limitations in [handoff](handoff.md).
- Complete — Codex removed the two floating buttons and two footer promotions from the shared layout and link data. Verified the build, remaining links, footer positions and interactions. No blockers.

- Complete — Codex replaced Pim with Curl in the shared scene, identity assets and homepage copy. Updated browser tests and verified the production build.

- Complete — Codex modeled and animated Curl in 3D, added Three.js and geometry checks, verified the build and Chrome preview, and updated documentation.

- Complete — Codex restored Pim in the scene, copy and branding. Archived the Curl experiment, removed Three.js and updated and ran the browser checks.

No local implementation blockers. Publishing remains outside the requested work.

- Complete — Claude finished the home page content pass from [home-spec](home-spec.md): `src/pages/index.astro`, `src/components/`, `src/data/`, `src/scene/scene.js`, `public/images/` and `doc/verify.mjs`. `/work` and case-study pages are deferred.
- Complete — Home copy rewrite (2026-12-21, Claude): developer-first positioning from the content audit. Waiting on Shammi for review quotes and developer outcome numbers; both have hidden slots in `src/data/services.ts`.
- In progress — Case studies: Unplugged pilot, Authority Partners and IFHI (full stories, AP and IFHI with the coded phone gallery) complete. IFHI is featured. Next are Planet Protein (full), then the six lean pages and the `/work` filter.
- Complete (branch `feat/pim-dev`) — Sculpted developer-shaped Pim in `src/scene/pim.glsl` keeping Pim's original grainy coral-lavender SDF texture, updated `Face.astro`, favicons, social card, and `doc/verify.mjs`, and verified the build and Chromium preview. Ready for review against `redesign`.
- Complete (branch `feat/pim-dev`, 2026-12-23, Claude) — Refined Pim’s laptop, hands, headphones and backpack straps, removed the glasses and swapped the hoodie for a round-neck T-shirt in `src/scene/pim.glsl`, regenerated the icons and social card, and updated `doc/verify.mjs`. Pushed, ready for review.
