export const services = [
  {
    title: 'Shopify development',
    icon: 'product',
    color: 'bg-lemon',
    summary: 'Custom Shopify and Shopify Plus themes built on sections your team can edit without calling me. New sections, fixes and migrations for stores that already sell.',
    tags: ['Liquid', 'OS 2.0 sections', 'Shopify Plus', 'Subscriptions', 'Migrations'],
    objective: 'A store your team can run day to day. I build sections and blocks with sensible settings, keep the code clean, and treat page speed as part of the build, not a fix for later.',
    includes: [
      'Custom themes, or new sections and templates on the theme you already have.',
      'Shopify Plus checkout work, subscriptions, bundles and timed sale launches.',
      'Migrations from WooCommerce, Wix or Squarespace, with redirects and data checked.',
    ],
  },
  {
    title: 'WordPress development',
    icon: 'type',
    color: 'bg-rose',
    summary: 'Custom block themes, structured content and WooCommerce builds that stay fast and editable after launch. No heavy page builder unless you want one.',
    tags: ['Block themes', 'Gutenberg blocks', 'ACF Pro', 'WooCommerce', 'Elementor & Divi'],
    objective: 'A WordPress site your editors can update every week without breaking the layout. Reusable blocks and patterns, a clear content model, and accessibility and SEO in the same release.',
    includes: [
      'Native block themes with custom Gutenberg blocks and patterns.',
      'Custom post types and ACF content models for projects, products, listings or events.',
      'Elementor and Divi builds and fixes when the site already runs on them.',
    ],
  },
  {
    title: 'Apps, plugins and integrations',
    icon: 'matrix',
    color: 'bg-mint',
    summary: 'For when a theme setting isn’t enough: Shopify apps and theme extensions, WordPress plugins and builder modules, and connections to the tools you already pay for.',
    tags: ['Shopify apps', 'WordPress plugins', 'REST & GraphQL', 'HubSpot', 'Klaviyo'],
    objective: 'Small, focused code that does one job and survives updates. The logic lives in an app or plugin, not pasted into the theme, so a redesign doesn’t break it.',
    includes: [
      'Shopify apps with theme app extensions, built on the Admin and Storefront APIs.',
      'WordPress plugins: custom blocks, Divi and Elementor modules, calculators, data feeds and admin tools.',
      'CRM, email and listing integrations such as HubSpot, Klaviyo, Recharge and property portals.',
    ],
  },
  {
    title: 'Speed, fixes and ongoing care',
    icon: 'time',
    color: 'bg-blue',
    summary: 'For sites that are slow, broken or left behind by the last developer. I find the cause, fix it, and can stay on as the developer who already knows your setup.',
    tags: ['Core Web Vitals', 'Caching & CDN', 'Rescues', 'Monthly support'],
    objective: 'A site that loads fast and stays up. Every change is logged with a way to roll it back, so nothing on your live site is a guess.',
    includes: [
      'Speed fixes for Core Web Vitals, images, fonts and third-party scripts.',
      'Debugging and stabilising: cache conflicts, server errors, broken updates and plugin clashes.',
      'Monthly retainers for updates, small builds and on-call fixes.',
    ],
  },
  {
    title: 'CRO and landing pages',
    icon: 'check',
    color: 'bg-[#dccbf3]',
    summary: 'Once the store works, I help it sell more. Audits, A/B tests and landing pages built from what your visitors actually do.',
    tags: ['CRO audits', 'A/B testing', 'Landing pages', 'GA4 & GTM'],
    objective: 'Find where visitors lose confidence, fix the biggest problems first, and test when there is a real question to answer. Every test ships with a hypothesis and a decision rule.',
    includes: [
      'Funnel audit from heatmaps, session recordings and analytics, ranked by impact and effort.',
      'A/B tests designed, built and checked on every device with Intelligems, Shoplift or Varify.io.',
      'Landing pages for paid traffic: hand-coded, fast and tracked from the first click.',
    ],
  },
  {
    title: 'Interactive and headless builds',
    icon: 'device',
    color: 'bg-[#c5e8cb]',
    summary: 'Sites that move: Astro, Next.js and React builds with scroll-driven animation, 3D and WebGL. This site is one of them. Pim is the proof.',
    tags: ['Astro', 'Next.js', 'GSAP', 'Three.js & WebGL'],
    objective: 'Motion with a purpose that stays fast. Animation respects reduced-motion settings, and the page still works if the 3D doesn’t load.',
    includes: [
      'Marketing sites and landing pages in Astro or Next.js, static or headless.',
      'Scroll-driven animation with GSAP and ScrollTrigger.',
      '3D and WebGL scenes, and AI features such as chat assistants.',
    ],
  },
]

export const steps = [
  ['Discovery', 'story', 'bg-blue', 'A call about your goals, your customers and what’s broken today. You get a written scope with a timeline and cost.'],
  ['Planning', 'time', 'bg-mint', 'A sitemap, wireframes or a technical plan, depending on the job. Nothing gets built until you sign off.'],
  ['Build', 'device', 'bg-lemon', 'Work happens on staging, with regular updates and links you can click. Clean, documented code.'],
  ['Testing', 'check', 'bg-rose', 'Checked in Chrome, Safari, Firefox and Edge, on real phone sizes, and against Core Web Vitals targets.'],
  ['Launch and after', 'start', 'bg-[#dccbf3]', 'Deployment, a walkthrough for your team and two weeks of fixes. After that, I can stay on as your developer.'],
]

export const results = [
  ['+22%', 'checkout completion', 'For a supplements brand, by killing a three-step form.', 'credit', 'bg-blue'],
  ['+14%', 'PDP add-to-cart', 'From a sticky add-to-cart and a bundle rebuild.', 'product', 'bg-lemon'],
  ['~$100k/mo', 'abandoned revenue recovered', 'Through funnel instrumentation and testing.', 'check', 'bg-[#dccbf3]'],
  ['70+', 'sites shipped on time', 'As project manager at Superior Web Experts, 2015 to 2018.', 'time', 'bg-mint'],
  // Pending from Shammi: one speed before/after and one migration, e.g.
  // ['38 → 91', 'mobile PageSpeed', 'For a … store, by …', 'time', 'bg-rose'],
]

// Real Upwork review quotes go here: { quote, name, role }. The block stays hidden while empty.
export const reviews: { quote: string; name: string; role: string }[] = []

// The two main platforms lead the Skills card; everything else sits below as short lists.
export const platforms = [
  ['Shopify', 'product', 'bg-lemon', ['Shopify Plus', 'Liquid', 'Shopify CLI']],
  ['WordPress', 'type', 'bg-rose', ['WooCommerce', 'Gutenberg blocks', 'ACF Pro', 'Elementor', 'Divi', 'PHP', 'WP-CLI']],
] as const

export const skills = [
  ['Front end', 'device', 'bg-blue', ['JavaScript', 'React', 'Next.js', 'Astro', 'Tailwind']],
  ['Motion and 3D', 'start', 'bg-mint', ['GSAP', 'Three.js', 'WebGL']],
  ['CRO and analytics', 'check', 'bg-[#dccbf3]', ['GA4', 'GTM', 'Hotjar', 'Clarity', 'Intelligems', 'Shoplift']],
  ['Tools', 'matrix', 'bg-lemon', ['Git', 'Supabase', 'Claude Code']],
  ['Also build on', 'work', 'bg-rose', ['Webflow', 'Squarespace', 'Wix']],
] as const

export const faqs = [
  ['Which platforms do you work on?', 'Mostly Shopify, Shopify Plus and WordPress, including WooCommerce. I also build and fix Webflow, Squarespace and Wix sites, and use Astro or Next.js when a project needs a custom front end.'],
  ['Can you work on my existing theme or site?', 'Yes. Much of my work is new sections, fixes and speed work on sites that already run. I look first, then tell you honestly whether to extend what you have or rebuild.'],
  ['How does the time difference work?', 'I’m in India (IST). My afternoons and evenings overlap with the European working day and US mornings. You get regular written updates and staging links, and calls when they help.'],
  ['Do you use AI?', 'Yes. Claude Code helps me audit themes, find broken code and test faster. Every line is still reviewed and tested by me before it goes live, and if you have an AI policy, I work within it.'],
  ['Who owns the code?', 'You do. Everything I build goes into your store, your repository or your hosting, and stays yours when the project ends.'],
  ['What happens after launch?', 'Two weeks of fixes are included. After that, you can keep me on a monthly retainer for updates, small builds and on-call fixes.'],
  ['How do quotes work?', 'Send me your URL and what you want done. I’ll reply with an honest take on scope, timeline and cost, usually a fixed price per task.'],
]

export const ways = [
  ['Build', 'A new store or site, from scope to launch.', 'device', 'bg-blue'],
  ['Fix', 'Speed, bugs, or a site the last developer left behind.', 'check', 'bg-mint'],
  ['Stay on', 'A monthly retainer with a developer who knows your setup.', 'time', 'bg-lemon'],
]
