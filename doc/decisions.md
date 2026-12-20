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
