# Handoff

## State on 2026-12-20

The client project builds six static pages in `dist/`. The local preview runs at [127.0.0.1 on port 4327](http://127.0.0.1:4327/). Startup and verification commands are in [README](README.md).

### Implemented

- Restored Pim’s original WebGL figure, palette, texture, gaze, scroll transitions and speech bubble placement. Restored the small animated faces, copy, browser icons and social card. The Curl experiment is archived in the ignored reference directory.
- Removed the Get Pimfolio Free and Made in Framer buttons and both promotional footer links in `src/components/Layout.astro`. Removed the copy handler, promotional styles and unused template URL in `src/data/links.ts`.

- Home, work, three case studies, and a custom error page under `src/pages/`.
- Shared navigation, contact controls, stickers, testimonial and experience reveals, sticky projects and footer across `src/components/`, `src/styles/` and the home page.
- Local fonts, images, vector artwork and the interactive WebGL scene. See [decisions](decisions.md) for reference asset provenance.

### Checks completed

- The restored site passed the production Chrome suite. Reviewed desktop, mobile and Work captures. Verified that all six pages exclude Curl and the floating promotions and retain the nine remaining footer links. Compared all four built branding assets byte for byte with the original files.
- `npm.cmd run build` generated all six routes.
- After the removal, checked all six built pages for promotional links and confirmed all nine other footer links remain. On the work page, the footer, handwritten note, headings and navigation kept their positions at 390, 768, 960 and 1440 px. The existing Chrome interaction checks passed again.
- Compared local and live Chromium layouts at 390 × 844, 960 × 900 and 1440 × 900 across the six routes. Overall heights matched within one pixel in all 18 comparisons. Reviewed screenshots of the hero, menu, scrolling sections, work page, detail and 404. Adjusted button widths, line wrapping, hover and opening motion after comparison.
- `node doc/verify.mjs` checks rendered character pixels, button width, Work and Contact anchors, project stacking, detail navigation, mobile menu and Escape, widths around the two breakpoints, and the response to an unknown URL.
- npm audit reported four moderate findings in Astro’s dependency chain through SVGO and css-what. Its suggested forced fix would downgrade Astro to 5.15.9. No forced downgrade was applied.

### Limits and next steps

The large animated figure requires WebGL. The live scene varies with time, pointer input and GPU performance. Exact frame timing, secondary hover and reveal animations, and every pixel across browsers remain unverified. No physical devices, Safari or Firefox were tested. No public deployment, emails, or external submissions were made. The placeholder email and generic social destinations remain pending personal content. Before publication confirm asset reuse permissions and contact destinations, review dependency updates, and configure the host to serve `404.html` for missing URLs.

## Version control on 2026-12-20

The folder is a git working copy of [thapa/shammi-portfolio](https://github.com/thapa/shammi-portfolio), branch `redesign`. The first commit on that branch is the Pimfolio build above, before any of Shammi's content was added. Ignored paths (`node_modules/`, `dist/`, `.astro/`, `doc/reference/`, `doc/output/`) are not committed. Next step: plan and fill Shammi's content from shammi.vercel.app.
