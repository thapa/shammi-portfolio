# Content audit: shammithapa portfolio (redesign branch)

Date: 2026-12-21. Scope: home page copy, services, proof, work, about, contact and metadata on the `redesign` branch (commit `10004a8`), compared with the work Shammi has shipped or is shipping. This is a private working document. It names agency engagements only to describe the work. Nothing here goes on the site without Shammi's approval.

## 1. The problem in one line

The site sells a CRO specialist who also codes. Shammi's actual work is a Shopify and WordPress developer who builds, extends, fixes and speeds up sites, writes custom apps and plugins, does motion and interactive front-end, works with AI tooling, and treats CRO as one of several layers. Visitors who need a theme built, a plugin written, a site rescued or an app integrated won't see themselves in the current copy.

## 2. What the work actually covers

Evidence from Shammi's projects, freelance profile and working notes:

| Area | Evidence (types of work) | On the site today? |
|---|---|---|
| Shopify themes | OS 2.0 custom themes, section-by-section port to Horizon, multiple store themes, sale launches with timed discounts, bundles, Recharge subscriptions, checkout work on Plus | Partly (one service card) |
| Shopify apps and integrations | A Remix-based Shopify app with Prisma and theme extensions (character/memoji builder), Admin and Storefront API work | **No** |
| WordPress builds | Custom block theme with a performance target, 96-page conversion to a sections editor, museum homepage and events calendar, telecom redesign to brand docs, ACF-driven themes, Elementor, Divi | Partly (one service card) |
| WordPress plugins | Divi 5 custom modules plugin, Elementor add-ons, a pricing-feed updater, a mortgage/QMI calculator, listing feeds to Zillow and Realtor | **No** |
| Speed, stability and care | Stabilisation engagements, NitroPack and Cloudflare cache issues, revision caps fixing 500 errors, WP-CLI operations on live sites, rollback-ready changelogs | **No** (only a line inside Shopify card) |
| Migrations and moves | Platform moves (Wix/Squarespace to Shopify or Webflow), a Replit/Next.js transfer, staging to live runbooks | **No** |
| Custom WordPress platform (IFHI, ifhi.pt) | Native block theme plus a companion plugin with 35 custom blocks, `ifhi_project` and `ifhi_solution` post types, ACF Pro content model, Portuguese-only front end, GDPR cookie banner with Google Consent Mode v2, SEO/AEO/GEO plan with Yoast and redirects, performance rules and automated tests. No page builder. | **No** (strongest WordPress showcase; candidate featured case study) |
| JavaScript apps | Next.js app (site prompt architect), React/Vite planner with Playwright tests, a learning app with Hindi support, the old portfolio itself (React, Supabase, admin panel, serverless API, AI chat) | **No** |
| Motion and interactive front-end | Astro + GSAP + ScrollTrigger + Lenis builds, Three.js and WebGL (this site's Pim shader, a 3D character, product scenes), scroll-driven parallax concepts | **No** (the site itself shows it, the copy never says so) |
| AI-assisted development | Claude Code in every build, MCP connections to live WordPress, AI image prompt pipelines, an AI chat assistant on the old site | **Dropped** (the old site said it; the new copy cut it) |
| CRO and analytics | CRO audits for a DTC client, landers, quizzes, A/B testing, GA4/GTM/Clarity/Hotjar | **Yes, heavily** |
| Other CMS | Webflow, Squarespace, Wix edits, builds and migrations | Only as skill tags |

Industries actually served: DTC ecommerce (fashion, beauty, supplements, food, sleep, golf apparel), home builders and real estate, healthcare and clinics, hotels and hospitality, museums, telecom, education, B2B manufacturing, salons, events.

## 3. Section-by-section audit

Rating: **Keep**, **Rewrite**, **Remove**, **Add**.

### Intro (hero)
| Item | Verdict | Why |
|---|---|---|
| "Conversions don't happen by accident." | **Rewrite** | Strong line, but it frames the whole person as CRO. Keep the idea as a supporting line further down. |
| Lead: "...the only number I care about is the one on your dashboard" | **Rewrite** | Narrows the offer to metrics. A store owner with a broken theme leaves here. |
| Metric chips (+47% CVR, ROAS 4.2x, AOV +$31, 14% A/B win) | **Remove** | Not attributed to any project. ROAS and CTR are ad-buying metrics, not developer outcomes. Unsourced numbers in a hero hurt trust. |
| Pill "Available now · Replies within 24 hours" | **Keep** | Clear and useful. |
| Buttons *See the results* / *Start a project* | **Rewrite** first one | "See the work" fits a broader offer. |
| Note "that's Pim, my dashboard buddy" | **Rewrite** | CRO joke. Something like "that's Pim, he reviews my code" or "my tiny QA team". |

Headline options that keep conversion as a layer, not the identity:
1. "Shopify and WordPress, built properly." Lead: "I build, fix and extend stores and sites for brands that have outgrown templates. Custom themes, plugins and apps, fast pages, and changes your team can make without breaking anything. Then I help them sell more."
2. "I build the store. Then I make it sell." (keeps the CRO hook as the second beat)
3. "One developer. Every line, start to finish." (leans on the solo, no-hand-off promise from the freelance profile)

Recommended: option 1 as H1 with option 2 reused as the Results or Services intro.

Hero proof row (replacing the metric chips), using facts that are true and checkable:
`10+ years` · `200+ builds` · `Shopify · WordPress · Webflow` · `Every line written by me`

### Selected work
| Item | Verdict | Why |
|---|---|---|
| Heading "Builds made to convert" | **Rewrite** | "Recent builds" or "Stores and sites I've built". |
| Unplugged, Authority Partners | **Keep** | Good spread: Shopify Plus and WordPress. |
| Planet Protein | **Keep for now** | Swap later for a project that shows apps, plugins or motion work once one can be shown. |
| 9 projects, all theme/site builds | **Add** | Nothing shows an app, a plugin, a migration or a speed rescue. Add at least one of each type as they become shareable. |
| Card tags | **Keep** | Already practical (Checkout flow, Subscriptions, HubSpot leads). |

### Services (biggest gap)
Current: 5 cards, 3 of them CRO-flavoured (CRO Audit, CRO Strategy & Testing, Landing Page Design). Missing apps, plugins, speed and care, migrations, custom JS and motion builds.

Recommended set of 6, ordered by demand:

1. **Shopify development.** Custom OS 2.0 themes and sections your team can edit, Shopify Plus checkout, subscriptions and bundles, sale launches, migrations to Shopify.
2. **WordPress development.** Custom themes and Gutenberg blocks, ACF, Elementor and Divi builds, WooCommerce, multilingual sites, large page rebuilds.
3. **Custom apps, plugins and integrations.** Shopify apps and theme extensions, WordPress plugins and custom modules, calculators, feeds, CRM and API integrations (HubSpot, Klaviyo, Recharge, listing portals).
4. **Speed, fixes and ongoing care.** Core Web Vitals, caching and CDN setup, rescues for broken or abandoned sites, security, monthly support retainers with change logs and rollbacks.
5. **CRO and landing pages.** Merge the two CRO cards and the landing page card into one: audits, A/B testing, landers and quizzes, analytics setup. Keep the strong "Objective / Includes" copy, trimmed.
6. **Interactive and headless builds.** Astro, Next.js and React sites, scroll-driven motion (GSAP), 3D and WebGL, AI features such as chat assistants. Point to this site as the live example.

Also fix:
- Tags "VWO" and "Optimizely" appear in services but not in the skills list (which names Varify.io, Intelligems, Shoplift). Keep only tools actually used.
- Each card's "What you get" is good structure. Keep it.

### Process
| Item | Verdict | Why |
|---|---|---|
| "A methodical process." / "A proven five-step workflow that delivers quality, on time, every time." | **Rewrite** | Generic agency language. Replace with something specific to working with one developer, e.g. "How a project runs" / "Clear scope up front, regular updates, and I'm still here after launch." |
| Steps 1 to 4 | **Keep**, tighten | Useful for first-time clients. |
| Step 5 "Launch & Handover" with two weeks of support | **Rewrite** | Add the ongoing option: "Then, if you want, I stay on as your developer." This matches the freelance profile's strongest promise ("I don't disappear after launch"). |

### About
| Item | Verdict | Why |
|---|---|---|
| Heading "I build. I optimize." | **Keep** | Works for a broader offer too. |
| Bio | **Rewrite** | Lead with the build, then range, then CRO, then AI. Bring back the AI line from the old site in the freelance profile's honest framing: Claude Code speeds up audits and QA, every change is still reviewed and tested by hand. |
| Tiles 10+ yrs, 200+ projects | **Keep** | Make sure "200+" is defensible (agency plus freelance). |
| Timeline | **Rewrite** | The freelance profile lists MK TechSoft as "Project Manager"; the site says "Web Developer / PM". Pick one. Consider whether to show current agency work as "Senior developer at a US digital agency" without naming it. |
| Skills card | **Rewrite** | 8 of 14 tags are CRO and analytics tools. Group the stack instead: **Platforms** Shopify, Shopify Plus, WordPress, WooCommerce, Webflow, Squarespace, Wix. **Code** Liquid, PHP, JavaScript, React, Next.js, Astro, Tailwind. **Building blocks** ACF, Gutenberg blocks, Elementor, Divi, Shopify CLI, Theme Check, WP-CLI, Git. **Motion** GSAP, Three.js, WebGL. **Data and AI** Supabase, Claude Code, MCP. **CRO and analytics** GA4, GTM, Hotjar, Clarity, Intelligems, Shoplift. |
| Note "and yes, Pim checks my numbers" | **Rewrite** | Broaden, e.g. "and yes, Pim reviews my pull requests". |
| Education | **Add** (optional) | B.Tech, BCET Gurdaspur. One small line. |

### Results
| Item | Verdict | Why |
|---|---|---|
| +22% checkout, +14% add-to-cart, ~$100k/mo recovered | **Keep** | Real, specific, good. |
| Only CRO outcomes | **Add** | Add 2 to 3 developer outcomes: a PageSpeed before/after, a migration (SKU or page count), a rescue or stabilisation, "70+ sites shipped on time" (already in the experience copy). Needs Shammi's real numbers. |
| Heading "Numbers, not adjectives." | **Keep** | Rename the section "Proof" so testimonials can sit beside the numbers. |

### Testimonials (missing)
**Add.** The freelance profile has 10 Upwork reviews across 22 jobs. Two to four short real quotes with first name and brand type would be the single biggest trust gain. Bring back the Pimfolio "Kind words" cards for them.

### Contact
| Item | Verdict | Why |
|---|---|---|
| Email and socials | **Keep** | |
| Phone number in public | **Decide** | Invites spam calls. A WhatsApp link or "call on request" may serve better. |
| Upwork profile link | **Add** | "Prefer Upwork? Hire me there" with "22 jobs, 10 reviews" is a trust signal for cautious buyers. |
| Ways to work together | **Add** | Three options the profile already defines: full builds, fixes and rescues, ongoing retainer. Rates optional. |
| Timezone | **Add** | "IST, overlapping US mornings and EU afternoons". Removes a common objection. |

### Missing sections worth adding
1. **Who I work with:** industries row (DTC ecommerce, home builders, healthcare, hospitality, museums, B2B). No client names unless permitted.
2. **FAQ:** platforms, timezone and communication, code ownership, AI use, what happens after launch, how quotes work.
3. **Lab (optional):** concept and motion builds, clearly labelled as experiments, to show the Astro/GSAP/WebGL range.

### Metadata and SEO
| Item | Verdict | Fix |
|---|---|---|
| Title "CRO-minded Shopify & WordPress developer" | **Rewrite** | "Shammi Thapa · Shopify & WordPress developer" |
| Description | **Rewrite** | Match the new lead. |
| Structured data | **Add** | `Person` and `ProfessionalService` JSON-LD with services and area served. |
| Case-study titles and descriptions | **Keep** | Already per project. |

### Pim's lines
Rewrite the CRO-only jokes so Pim reflects the wider offer:
- Intro: "Hi, I'm Pim. Scroll and I'll show you around."
- Work: "These were built to last. Have a look."
- Services: "Themes, plugins, apps. Pick one."
- Process: "No surprises. I checked."
- Results: "Real numbers. Real clients."
- Contact: "Your turn. What are we building?"

## 4. Remove list (summary)

1. Hero metric chips (unsourced, ad metrics).
2. "the only number I care about is the one on your dashboard".
3. Two separate CRO service cards and the separate landing page card (merge into one).
4. VWO and Optimizely tags unless used.
5. "A methodical process for maximum results" and similar agency phrasing.
6. CRO-only Pim lines and notes ("dashboard buddy", "checks my numbers").

## 5. Add list (summary)

1. New positioning line and lead (developer first, CRO as a layer).
2. Service cards for apps and plugins, speed and care, and interactive/headless builds.
3. Grouped tech stack.
4. Testimonials from real reviews.
5. Developer outcomes in Results.
6. Ways to work together, timezone, FAQ.
7. AI workflow statement in About.
8. Upwork link as a trust option.
9. JSON-LD.

## 6. Decisions

Made 2026-12-21:

1. **Headline:** "Shopify and WordPress, built properly." with the build-first lead. "I build the store. Then I make it sell." moves to the Results or Services intro.
2. **Agency work:** describe it anonymised ("a US home builder", "a museum", "a telecom provider"). No client names, logos, links or agency name. IFHI is Shammi's own project and can be shown as a case study.
3. **Phone:** replace the public number with a WhatsApp link.
4. **Rates:** no prices. "Send me your URL for an honest quote."
5. **Lab:** later. Services mention interactive builds and point to this site.

Still needed from Shammi:

1. Two to four Upwork review quotes (first name and brand type).
2. Real numbers for developer outcomes: one speed before/after, one migration, any rescue.
3. Whether "200+ projects" and the MK TechSoft title are right.
4. ~~IFHI: whether the new build is live~~ Answered 2026-12-21: it is live on ifhi.pt (which does not connect from India); screenshots come from the Hostinger staging copy. Any measured outcome is still welcome.
