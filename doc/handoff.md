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

## Home page content on 2026-12-20

Implemented [home-spec](home-spec.md): sections Intro, Work, Services, Process, About, Results and Contact, with new navigation, footer, meta, social card and Pim lines. New files are `src/components/Services.astro`, `src/components/Process.astro` and `src/data/services.ts`. Project data in `src/data/projects.json` now holds Shammi's nine projects, with `featured`, `tagline` and `stack` fields.

Checks completed:
- `npm.cmd run build` generated 12 pages (home, work index, nine case studies, 404).
- `node doc/verify.mjs http://127.0.0.1:4327` passed against the production preview. It now checks section order, five services, five steps, three results, the new email and the Unplugged case-study link, as well as WebGL, sticky cards, the mobile menu, widths from 320 to 1920 px and the 404.
- Reviewed section screenshots at 1440, 960 and 390 px from `node doc/capture-home.mjs` (saved to `doc/output/home/`).

Not done: the `/work` index and case-study pages show sparse content (no story, year or live link). The 404 copy is unchanged. Safari, Firefox and physical devices were not tested.

## Case studies on 2026-12-20

Unplugged is the first complete pilot: four framed images (desktop home, product page, mobile, logo), a lean story from the existing description, live link and role. The other eight pages are lean and show only the logo card. Their URLs are already in `projects.json`.

To do another project: `node doc/capture-client.mjs <slug> <url> [full inner-page URL]`, review the raw captures, add a `brand` colour, run `node doc/frame-shots.mjs <slug>`, then set `photos`, `caption`, `role` and the story fields. In Git Bash, pass a full URL for the inner page, because a bare `/path` argument is rewritten into a Windows path.

Checks completed: build of 12 pages; `doc/verify.mjs` passed on the production preview; full-page screenshots of `/work/unplugged` at 1440 and 390 px reviewed with no console or network errors.

Open: Unplugged's result and metrics need Shammi's numbers. The `/work` filter (All / Shopify / WordPress) is not built yet.

## Home copy rewrite on 2026-12-21

Changed areas:
- `src/data/services.ts`: six services (Shopify, WordPress, apps and plugins, speed and care, CRO and landing pages, interactive builds), plain-language process steps, a fourth proof card ("70+ sites shipped on time"), grouped skills, FAQ, ways to work together, and an empty `reviews` list.
- `src/pages/index.astro`: new headline and lead, fact chips replace the unsourced metric chips, new section copy, Results renamed Proof (`#proof`), a hidden reviews block, a new FAQ section (`#faq`), "Three ways to work together" under Process, WhatsApp and Upwork links in Contact, new title and description, and Person, ProfessionalService and FAQPage JSON-LD.
- `src/data/links.ts`: phone replaced by `whatsapp`; `upwork` added; footer links include Proof and FAQ.
- `src/components/Experience.astro` (grouped skills), `Layout.astro` (nav Proof, footer copy), `Contact.astro` (copy, WhatsApp button), `src/scene/scene.js` (new Pim lines, `proof` and `faq` cues).
- `doc/verify.mjs` and `doc/capture-home.mjs` follow the new sections.

Checks run:
- `npm.cmd run build`: 12 pages, passed.
- `node doc/verify.mjs http://127.0.0.1:4327` against the production preview: passed.
- Section screenshots at 1440, 960 and 390 px reviewed. The ways-to-work cards first sat in Contact and covered Pim, so they moved under Process. No horizontal overflow at 390 px.

Not run: Safari, Firefox, physical devices, a structured-data validator.

Open:
- Review quotes and developer outcome numbers from Shammi.
- Claims to confirm: "200+ projects", the MK TechSoft title, "Who owns the code? You do", and the client regions in Contact (US, Europe, Australia).
- IFHI case study once the new build is live.

## Authority Partners case study on 2026-12-21

- `src/data/projects.json`: full story, year 2025, role, brand #C1D82E, caption, five points and the result. Framed images in `public/images/projects/authority-partners/` (desktop home, services page, mobile, logo).
- `doc/capture-client.mjs` now hides HubSpot's cookie banner (`#hs-eu-cookie-confirmation`).
- Checks: build passed (12 pages); `doc/verify.mjs` passed on the production preview; full-page review at 1440 and 390 px with no console or network errors and no horizontal overflow.

## Coded phone gallery on 2026-12-21

- New `src/components/Phones.astro`: three phone screens on cards, after the story. One large tilted phone with a headline, plus two smaller phones that run off their cards. It follows the Pimfolio mobile-card reference. The phone frame, the island and all backgrounds are CSS, tinted from the project's `brand` colour. The images are plain screenshots.
- `projects.json` gets an optional `phones` field: `{ title, shots: [{ src, alt, label, title }] }`. Authority Partners uses home, careers (open roles) and contact (HubSpot form). Its baked `mobile.jpg` is gone from `photos` and from disk.
- New `doc/capture-mobile.mjs`: run it from PowerShell, not Git Bash, which rewrites `/path` arguments. Each screen is `name=/path[@selector]`. The popup-closing helper moved to `doc/settle.mjs` and is shared with `capture-client.mjs`.
- Checks:
  - Build passed (12 pages).
  - `doc/verify.mjs` passed on the production preview.
  - The section was reviewed at 1440, 960 and 390 px: no console or network errors, and no horizontal overflow.
- Open: Unplugged still uses the baked `mobile.jpg`. It can move to `phones` with two more captures.

## IFHI case study on 2026-12-21

- `src/data/projects.json`: new featured `ifhi` entry, second in the list, so the home page alternates Shopify and WordPress. Full story, eight points, result, brand #177EC2, colours blue and mint, phone gallery (menu, home, FAQ).
- Facts came from the IFHI project folder (`C:/Users/thapa/Local Sites/ifhi/app/public`: README, docs/SESSION_STATE.md, docs/SEO-AEO-GEO-PLAN.md, plugin source) and Shammi's answers:
  - The design came from the client's Figma, and Shammi built the HTML prototype.
  - Shammi did the SEO migration, the cookie banner, content entry, hosting and launch.
  - The site is live.
- The "before" (WordPress 6.1, Jupiter, WPBakery, Slider Revolution, WPML) comes from the Wayback Machine snapshot of 14 Aug 2026. The 27-block count is the number of `block.json` files in `ifhi-blocks/src`.
- Images:
  - Captured from the Hostinger staging copy (cornflowerblue-termite-523529.hostingersite.com), because ifhi.pt does not connect from here. Framed covers, the logo card `public/images/projects/ifhi.jpg` (white logo on #177EC2) and phone screens are in `public/images/projects/ifhi/`.
  - `doc/settle.mjs` now also clicks "Rejeitar" cookie buttons. `doc/capture-mobile.mjs` gained `!selector` to click before capturing (used for the menu).
- `Phones.astro` takes an `accent` (the project's second colour) for the last card, so blue brands get a contrasting card. Authority Partners' last card is now lilac.
- `doc/verify.mjs`: the /work card count is now 10.
- Checks:
  - Build passed (13 pages).
  - `doc/verify.mjs` passed on the production preview.
  - Full-page review of /work/ifhi at 1440, 960 and 390 px: no console or network errors, and no horizontal overflow.
  - The phone galleries of IFHI and Authority Partners were re-checked.
- Not checked: the live ifhi.pt itself (unreachable from here).

## Coded desktop covers on 2026-12-21

- New `src/components/Cover.astro` draws each desktop screenshot on a light brand gradient blended with the page colour. A CSS browser frame holds the screenshot, and the project name runs as a faded wordmark along the bottom.
  - The name's size is `min(60cqh, 92cqw / (length x 0.5))`, so short names are tall and long names fit the width.
  - The frame keeps the screenshot's proportions and always overlaps the top of the name.
- `projects.json`: Unplugged, Authority Partners and IFHI gained `desktop` (the cover shot) and `pages` (the inner-page shot), each a plain 1440 x 900 capture. The images are `public/images/projects/<slug>/desktop.jpg` and `page.jpg`, copied from `doc/output/captures/<slug>/`.
- The logo card was removed from those three pages, and the framed `inner.jpg` and `logo.jpg` files were deleted. `cover.jpg` stays only as the social share image.
- Unplugged still shows its baked `mobile.jpg` until it gets the phone gallery.
- Checks:
  - Build passed.
  - `doc/verify.mjs` passed.
  - The three case-study pages were reviewed full-page at 1440, 960 and 390 px: no console or network errors, and no horizontal overflow.
- Follow-up the same day, at Shammi's request:
  - The frame is larger: 91% of the card's width, starting 7% from the top, at most 78% of the card's height (the screenshot's bottom is cropped).
  - The name is uppercase. A small script in `Cover.astro` fits it to 90% of the card's width (capped at 70% of its height) once the font loads and on resize. CSS gives a close first guess without JavaScript.
  - The name may be partly hidden behind the frame. That is intended.
  - Checks: `doc/verify.mjs` passed, and the covers were reviewed at 1440, 960 and 390 px with no errors.

## Developer Pim mascot on 2026-12-22 (branch `feat/pim-dev`)

Created branch `feat/pim-dev` off `redesign` (`69edbec`) to test the developer-shaped Pim mascot while keeping Pim's original grainy coral-pink-lavender WebGL SDF texture and floating orbs.

### Changed areas

- `src/scene/pim.glsl`: sculpted the rounded head, dark-framed glasses with lens sheen, eyes with highlights and small smile, multi-part over-ear headphones around the neck (dark oval plush cushions, metallic silver-lavender outer housings, and an arched headband seated above the hoodie collar), matte charcoal-lavender hoodie with kangaroo pocket and `</>` chest badge, backpack with shoulder straps, open laptop with `</>` emblem, stubby legs, and soft contact shadow.
- `src/scene/renderer.js` and `src/scene/scene.js`: wired `uArm` lift uniform, adjusted head projection (`HEAD_S = 1.02`), increased torso turn slightly so the backpack peeks out, and tuned compact mobile vertical placement.
- `src/components/Face.astro`: added Pim's rounded developer glasses and smile over the existing coral-pink-lavender avatar.
- `public/favicon.png` (512 × 512), `public/favicon-dark.png` (512 × 512), `public/apple.png` (180 × 180), and `public/social.jpg` (1200 × 630): regenerated from the updated shader and live hero.
- `doc/verify.mjs`: added hoodie and leg pixel checks alongside the glowing face, pointer tracking, `#work` side movement, mobile render, breakpoint widths, and 404 checks.

### Checks completed

- `npm.cmd run build` (with `ASTRO_TELEMETRY_DISABLED=1`): built all 13 static routes cleanly.
- `node doc/verify.mjs http://127.0.0.1:4327`: passed WebGL, CTA width, anchor scrolling, sticky cards, case study, mobile menu, 320–1920 px breakpoint widths, and 404 checks with zero console/network errors.
- Visually reviewed desktop (hero, pointer left/right, `#work`, `#contact`, `/work/ifhi`, `404`), mobile (`390 × 844`), favicons, Apple touch icon, and `public/social.jpg`.

### Not run / next steps

- Safari, Firefox, and physical mobile devices were not tested.
- `feat/pim-dev` was pushed to `origin` on 2026-12-23; `feat/kibo` is local only. Review `feat/pim-dev` against `redesign` and `feat/kibo` to choose or refine the preferred mascot.

## Developer Pim refinement on 2026-12-23 (branch `feat/pim-dev`)

Shammi chose to fix the modelling faults and keep the same character and accessories.

- `src/scene/pim.glsl`: Pim holds a silver laptop in both hands, with the `</>` lid facing the visitor. The pocket and the hand inside it are gone. The headphones are one band behind the collar with a cup on each side of the neck below the ears, cushions turned in and up towards them. Sleeves, cuffs, hood and hem have separate shapes, and the hoodie is slightly lighter. The backpack loop is gone and its straps mostly sit under the hood.
- Same file: normals and occlusion now sample the scene in loops to shorten shader compilation.
- `public/favicon.png`, `favicon-dark.png`, `apple.png` and `social.jpg` regenerated. `doc/verify.mjs` also checks for the laptop.

Checks: build passed (13 pages) and `doc/verify.mjs` passed on the production preview. Reviewed six poses, then the hero, work, contact, `/work/ifhi` and 404 at 1440 px and the hero at 390 px. On one Intel Arc laptop at 1326 × 829, shader compile went from 5.7 s to 2.8 s and the median frame from 25.2 ms to 24.1 ms. The original Pim measured 6.0 s and 12.3 ms, so developer Pim still costs about twice as much per frame and the adaptive resolution may lower sharpness.

Not run: Safari, Firefox and physical phones. Open: on the contact section at 1440 × 900 the social icons sit over Pim's forehead. The layout was not changed here.

Later on 2026-12-23, at Shammi's request, Pim's glasses were removed from `src/scene/pim.glsl`, `src/components/Face.astro`, the icons and the social card. The eyes and smile stay. The build and `doc/verify.mjs` passed again, and the six poses and live pages were re-reviewed. The timings above were measured with the glasses on.

Also on 2026-12-23, at Shammi's request, the hoodie became a round-neck T-shirt with a ribbed collar, short sleeves and bare forearms. Pim's neck now shows, the headphones sit close around it with the cushions turned towards his ears, and the backpack straps lie flat on the shirt. This replaces the hoodie, hood and cuffs described above. `doc/verify.mjs` now checks for the shirt, with the pixel minimum lowered from 10000 to 6000 because the arms are bare.

Also on 2026-12-23: calmer eyes on the small face icon (`Layout.astro`, `Face.astro`) and a film grain on the project card covers (`Project.astro`), used on the home page, `/work` and the related projects on case studies. The build and `doc/verify.mjs` passed after both.

Also on 2026-12-23: redesigned Skills & tech card in `src/components/Experience.astro`, with data in `src/data/services.ts`. Reviewed at 1440, 960 and 390 px; the build and `doc/verify.mjs` passed.
