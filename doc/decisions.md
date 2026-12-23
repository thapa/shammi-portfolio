# Decisions

## 2026-12-18

- Use Astro static generation and the Tailwind Vite plugin. Project data in `src/data/projects.json` drives the cards and case-study pages. Reviews and shared link destinations live alongside it.
- Keep the reference’s 810 px and 1200 px breakpoints, 1120 px content width, 54 vh compact scene space and sticky card behavior. Match the different card arrangements on the work and detail routes.
- Serve the reference’s General Sans and Caveat files, photographs, and cover images from `public/`. The vector icons are in `src/components/Sprite.astro`. The Lawmind preview retains the reference content.
- Removed the floating promotion and footer credits at the owner’s request. Preserve the handwritten note’s placement, including the space previously occupied by wrapped credit links on narrow phones.
- Keep local inspection captures under `doc/reference/` and browser test images under `doc/output/`. Both directories are ignored and excluded from the deployed site.

## 2026-12-20

- Restored Pim at the owner’s request. The original fragment shader from the saved reference is in `src/scene/pim.glsl`. The scene uses one WebGL canvas for the character, sky and orbs. The local controller handles speech, pose, gaze, scrolling, reduced motion and adaptive resolution.
- Restored the original light, dark and Apple icons, the social card and the small animated face. The two floating promotions and two footer template links stay removed.
- Archived the Curl experiment locally under `doc/reference/curl-experiment/`, excluded from the build. Removed its Three.js dependency.

## 2026-12-20 (version control)

- Track this client folder in [thapa/shammi-portfolio](https://github.com/thapa/shammi-portfolio) on the `redesign` branch. The branch starts from `master` (the live Vite and Supabase site) and replaces its files with this Astro project, so a later pull request shows the full switch. `master` is unchanged.

## 2026-12-20 (home page content)

- Filled the home page with Shammi Thapa's content per [home-spec](home-spec.md). Kept the Pimfolio look, Pim and motion. Added Services and Process sections. Replaced Kind words with Results, because the source site has no testimonials. Dropped Partners, the theme toggle and the AI chat.
- The site stays static. Contact uses email, phone and social links, with no form.
- Project thumbnails were downloaded from the live site's image storage into `public/images/projects/`. The Vixen & Fox PNG was converted to WebP.
- Removed the template's testimonials, avatars, case-study photos, logo and wordmark. They remain in git history.
- Regenerated `public/social.jpg` from the new hero at 1200 × 630.

## 2026-12-20 (case studies)

- Case studies keep Pimfolio's structure: hero card with Pim, Year or Platform / Client / Role tiles, framed cover with a handwritten caption, the story, a three-image gallery, more projects and contact. Sections without content are hidden. "What we made" reads "What I built" because Shammi works solo.
- Hybrid depth: all nine projects get lean pages from existing copy. The three featured projects (Unplugged, Planet Protein, Authority Partners) get a full story and result once Shammi supplies notes and real numbers. "The result" appears only with real data.
- Live client URLs come from the old site's project details and are stored in `projects.json`.
- Case-study images are live captures of the client sites (`doc/capture-client.mjs`, raw files in the ignored `doc/output/captures/`), framed on the project's `brand` colour by `doc/frame-shots.mjs`. Common cookie, chat and accessibility widgets are removed before capture. Cards keep the logo thumbnail through the `thumb` field.

## 2026-12-21 (positioning and content audit)

- Repositioned from "CRO-minded developer" to a Shopify and WordPress developer who builds, extends, fixes and speeds up sites, with CRO as one service. Full reasoning in [content-audit](content-audit.md).
- Headline: "Shopify and WordPress, built properly."
- Agency client work appears only anonymised, with no names, logos, links or agency name. IFHI (ifhi.pt) is Shammi's own work and will become a case study.
- Contact uses a WhatsApp link instead of a public phone number. No prices on the site. A Lab section for concept and motion work is deferred.

## 2026-12-21 (Authority Partners case study)

- Written from Shammi's answers: 2025 WordPress build from the client designer's Figma, Elementor chosen so the client could manage the site himself, ACF custom post type and fields, custom Elementor widgets, embedded HubSpot forms (contact, careers, newsletter, gated downloads), launched on time, fast and responsive at launch.
- The Wayback Machine shows WordPress and Elementor through at least 17 Nov 2026 and a React (Vite) app by 21 Dec 2026 with the same design. The case study says so in one line, so nobody reads it as a claim to the React code. Screenshots come from the live React site because the design is unchanged.
- No page counts in the copy: the sitemap grew from 18 pages (April 2025) to 40 (September 2025), and who added the later pages is unknown.

## 2026-12-21 (Phone gallery)

- Mobile screens show in a coded three-phone gallery, with the frame and backgrounds in CSS, not baked into the image. Swapping a screen means recapturing only the screenshot, and the colours follow each project's brand. The layout follows the Pimfolio case-study mobile cards.

## 2026-12-21 (IFHI case study)

- IFHI is the fourth featured project and the strongest WordPress story: a native block theme and plugin with no page builder. Shammi confirmed the full scope, so the copy claims it all: the HTML prototype from the client's Figma, the build, the SEO migration, the cookie banner, content entry and the launch.
- Screenshots come from the Hostinger staging copy, which matches the live site. ifhi.pt is not reachable from India.
- No performance numbers in the copy until Shammi shares measured ones. The result states what the docs support: launched, editable in the block editor, old URLs redirected, and checked at four widths with automated script tests.

## 2026-12-21 (Coded covers)

- Shammi asked for the dark baked backgrounds to go. Desktop screenshots now sit on a coded, light brand gradient with the project name as a background wordmark, following the Pimfolio Mentora cover. The logo card at the end of the full case studies is removed at Shammi's request.

## 2026-12-22 (Developer Pim mascot on branch `feat/pim-dev`)

- Created branch `feat/pim-dev` from `redesign` (`69edbec`) to test a developer-shaped Pim mascot based on Shammi's uploaded reference, while preserving Pim's original grainy coral-pink-lavender WebGL SDF texture (`#a3b3f4`, `#f4e3ee`, `#ff6427`, `#f590c0`, `#17151f`) and floating orbs.
- Sculpted the full developer silhouette in `src/scene/pim.glsl`: wide rounded head, sleek dark-framed glasses with lens sheen, glossy eyes with specular highlights and a small smile, over-ear headphones around the neck, cozy matte charcoal-lavender hoodie with kangaroo pocket and `</>` emblem, backpack behind the shoulders, open laptop with `</>` lid emblem, and stubby rounded legs on a soft ground contact shadow.
- Updated head projection (`HEAD_S = 1.02`), body turn, arm lift (`uArm`), and compact mobile vertical offset in `src/scene/scene.js` and `src/scene/renderer.js`.
- Added glasses and smile to `src/components/Face.astro`, and regenerated `public/favicon.png`, `public/favicon-dark.png`, `public/apple.png`, and `public/social.jpg` from the updated shader and hero.

## 2026-12-23 (Developer Pim refinement)

- Kept every accessory and fixed how each is modelled, instead of simplifying the character. The laptop lid faces the visitor so its `</>` mark reads at small sizes. The pocket was removed because both hands now hold the laptop. The face, palette, grain, orbs, speech and scroll behaviour are unchanged.
- Removed Pim’s glasses everywhere at Shammi’s request. He keeps the eyes, smile and other developer gear.
- Turned Pim’s headphone cups towards his ears at Shammi’s request. They sit at the sides of the neck, no longer flat on the chest.
- Replaced the hoodie with a round-neck T-shirt at Shammi’s request, so the neck and headphones read clearly.
- Calmed the small face icon’s eyes at Shammi’s request: travel is 5% of the face width (was 13%), reached at 480 px from the pointer (was 130 px), with a 0.6 s ease.
- Added a soft film grain to the project card covers at Shammi’s request, to match Pim’s scene. It is a CSS layer in `src/components/Project.astro`, so the images are untouched. Raise or lower its `opacity` to change the strength.
- Redesigned the About Skills card at Shammi’s request. Shopify and WordPress lead as two coloured tiles holding their own tools, and the other skills are short icon rows below. All 32 skills were kept, only regrouped. “Building blocks” was split between the two platforms, PHP moved under WordPress and Liquid under Shopify. Data is in `platforms` and `skills` in `src/data/services.ts`.
