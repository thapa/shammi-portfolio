# Home page content spec

> Superseded in part on 2026-12-21 by the copy rewrite in [content-audit](content-audit.md): the positioning is now developer first, `#results` is `#proof`, a `#faq` section sits before Contact, and the phone number is a WhatsApp link. The current section order is intro, work, services, process, about, proof, faq, contact.

Approved 2026-12-20. This round fills the home page with Shammi Thapa's content from [shammi.vercel.app](https://shammi.vercel.app/). The Pimfolio look, Pim, motion and layout system stay. The site stays static: no form, no backend, no theme toggle, no chat.

Out of scope for now: the `/work` index and case-study pages. They read the same `src/data/projects.json`, so they will show the new projects in a sparse state until they get their own pass.

## Sources

- Copy: the live home page, read on 2026-12-20.
- Project thumbnails: the nine images on the live page, downloaded to `public/images/projects/`.
- Contact details: thapa.shammi@gmail.com, +91 9988191688, India, [LinkedIn](https://linkedin.com/in/shammithapa), [GitHub](https://github.com/shammithapa), [X](https://x.com/shammithapa).

## Section order and anchors

| # | Anchor | Section | Pim cue | Pim position |
|---|---|---|---|---|
| 1 | `#intro` | Intro | `intro` | right |
| 2 | `#work` | Selected work, 3 sticky cards | `work`, then one cue per card | left |
| 3 | `#services` | Services (new) | `services` | right |
| 4 | `#process` | Process (new) | `process` | left |
| 5 | `#about` | About | `about` | centre |
| 6 | `#results` | Results (replaces Kind words) | `results` | right |
| 7 | `#contact` | Contact | `contact` | centre |

## Sections

1. **Intro.** Pill "Available now · Replies within 24 hours". H1 "Conversions don't happen by accident." Lead: the live site's opening paragraph. Buttons *See the results* (`#work`) and *Start a project* (`#contact`). A row of tilted metric chips: +47% CVR, ROAS 4.2x, AOV +$31, 14% A/B win. Handwritten note pointing at Pim: "that's Pim, my dashboard buddy".
2. **Selected work.** Heading "Shopify and WordPress builds made to convert." Cards for Unplugged, Planet Protein and Authority Partners, which are the `featured` entries in `projects.json`. Each card shows platform, title, one-line description, two tags and the thumbnail. A *See all 9 projects* button links to `/work`.
3. **Services.** Heading "What I do." Lead "Every engagement starts with one question: what is stopping your visitors from buying? Then we go answer it." Five numbered cards (CRO Audit, CRO Strategy & Testing, Shopify Development, WordPress Development, Landing Page Design). Each shows a summary and four tags. A native `<details>` disclosure reveals Objective and Includes, so it works without JavaScript.
4. **Process.** Heading "A methodical process." Lead "A proven five-step workflow that delivers quality, on time, every time." A dashed-line timeline in the Experience card's style: Discovery, Planning, Development, Quality Assurance, Launch & Handover, each with its description.
5. **About.** Heading "I build. I optimize." Lead is a shortened bio. Tiles: 10+ yrs building, 200+ projects delivered. Timeline: Freelance Web Developer (2018 to now), Project Manager at Superior Web Experts (2015 to 2018), Web Developer / PM at MKTechSoft (2012 to 2015). Closing note "started with WordPress in 2012". Skills shown as tags.
6. **Results.** Heading "Numbers, not adjectives." Three reveal cards in the Kind words style: +22% checkout completion, +14% PDP add-to-cart, ~$100k/mo recovered. Wording comes from the live site's experience entry.
7. **Contact.** Heading "Have a project in mind?" Lead "Currently taking on new projects. I reply within 24 hours." Email and phone buttons, location, LinkedIn, GitHub and X icons.

## Shared pieces

- **Navigation:** Work, Services, About, Results stickers, plus a *Start a project* button that goes to Contact.
- **Footer:** "Explore" links to the five sections. "Elsewhere" links to LinkedIn, GitHub and X. Description: "CRO-minded Shopify and WordPress developer. Based in India, working with brands everywhere."
- **Meta:** title "Shammi Thapa · CRO-minded Shopify & WordPress developer". Description from the intro lead.
- **Brand label:** "Shammi Thapa" next to the small face.
- **Pim's lines:** written in Shammi's CRO voice, one per section and one per project.
- **Removed:** testimonial data, avatars and the template's case-study images, once nothing references them.

## Data

`src/data/projects.json` keeps its current fields so the other routes still build. New fields: `featured` (boolean) and `stack` (array of strings). `photos[0]` is the downloaded thumbnail. Fields that have no source copy yet (`brief`, `made`, `points`, `result`, `year`, `link`) stay empty until the case-study pass.

## Acceptance

- `npm.cmd run build` succeeds.
- The home page shows the seven sections in order with no Noa, Pim-studio or template copy left on it.
- Every nav and footer anchor scrolls to its section. The email, phone and social links point to Shammi's details.
- No horizontal scroll at 320, 375, 809, 810, 1199, 1200 and 1920 px. The mobile menu still opens and closes.
- Pim speaks a line for each section.
- `doc/verify.mjs` is updated to the new copy and passes.
