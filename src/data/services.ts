export const services = [
  {
    title: 'CRO Audit',
    icon: 'check',
    color: 'bg-blue',
    summary: 'A full forensic review of your funnel: heatmaps, session recordings, form analytics, and exit data, synthesized into a prioritized roadmap of high-impact fixes.',
    tags: ['Heatmaps', 'Session recording', 'A/B testing', 'GA4'],
    objective: 'The audit isolates where qualified visitors lose confidence, momentum, or clarity. You get a ranked backlog with impact, effort, evidence, and the exact page-level changes needed for testing or implementation.',
    includes: [
      'Analytics review across acquisition, product, cart, checkout, and lead capture flows.',
      'Session-pattern analysis with recurring objections and friction points grouped by page.',
      'Prioritized experiment roadmap with copy, layout, and measurement recommendations.',
    ],
  },
  {
    title: 'CRO Strategy & Testing',
    icon: 'matrix',
    color: 'bg-mint',
    summary: 'An ongoing testing program for stores with enough traffic to learn from. Hypotheses, builds, QA, and post-test analysis run end to end.',
    tags: ['A/B testing', 'VWO', 'Optimizely', 'Hypothesis design'],
    objective: 'I run tests when there is a real question worth answering, not to keep the dashboard busy. Each test ships with a written hypothesis, a sample-size target, and a decision rule, so the result is something you can act on the day it closes.',
    includes: [
      'Quarterly test roadmap built from audit findings and live performance data.',
      'Hypothesis design, variant build, and QA across desktop, mobile, and tablet.',
      'Statistical readout with winner rationale, segment breakdowns, and follow-up tests queued up.',
    ],
  },
  {
    title: 'Shopify Development',
    icon: 'product',
    color: 'bg-lemon',
    summary: 'Custom Shopify and Shopify Plus builds tuned for conversion: clean Liquid, fast pages, and PDP and checkout flows that move real volume.',
    tags: ['Shopify themes', 'Liquid', 'Checkout', 'Conversion flows'],
    objective: 'I build for stores that already make money and want to make more, not for vanity metrics. Performance is treated as a conversion lever from day one, not a separate audit you have to commission later.',
    includes: [
      'Custom theme development with reusable sections and merchandising controls editors can actually use.',
      'PDP, cart, and checkout optimization on Shopify Plus, including checkout extensibility work.',
      'Core Web Vitals, image pipelines, and third-party script load tightened up before launch.',
    ],
  },
  {
    title: 'WordPress Development',
    icon: 'type',
    color: 'bg-rose',
    summary: 'Fast, well-structured WordPress builds with content models that hold up six months and three editors later.',
    tags: ['Custom themes', 'ACF', 'Core Web Vitals', 'WooCommerce'],
    objective: 'ACF Pro, custom blocks, and a clean Gutenberg editing experience for the team that has to update the site every week. Accessibility and SEO are part of the build, not a phase two.',
    includes: [
      'Custom theme development with ACF Pro, custom blocks, and reusable patterns.',
      'WooCommerce builds covering product, cart, and checkout customization for real catalogs.',
      'Performance, accessibility, and on-page SEO shipped on the same release as the design.',
    ],
  },
  {
    title: 'Landing Page Design',
    icon: 'device',
    color: 'bg-[#dccbf3]',
    summary: 'Standalone landing pages designed for paid traffic and built to be tested. Hand-coded, lightweight, and ready to plug into your testing stack.',
    tags: ['Conversion copy', 'A/B variants', 'HTML / CSS', 'Analytics'],
    objective: 'Pages start at the smallest viable version and earn their way to being a full-blown experiment. You get a page that looks like the design but acts like a salesperson: fast, direct, and focused on the next step.',
    includes: [
      'Conversion-focused copy and design optimized for specific acquisition channels.',
      'Direct-to-code implementation for 90+ Lighthouse scores and total layout control.',
      'Event tracking and analytics instrumentation to capture every scroll and click.',
    ],
  },
]

export const steps = [
  ['Discovery', 'story', 'bg-blue', 'Initial consultation to define project scope, goals, target audience, and technical requirements. Deliverable: project brief and scope document.'],
  ['Planning', 'time', 'bg-mint', 'Sitemap, wireframes, and technical architecture. Technology selection and timeline estimation. Client sign-off before development begins.'],
  ['Development', 'device', 'bg-lemon', 'Iterative build with staged progress reviews. Clean, documented code following platform best practices. Regular updates via staging links.'],
  ['Quality Assurance', 'check', 'bg-rose', 'Cross-browser testing (Chrome, Safari, Firefox, Edge). Mobile responsiveness verification. Performance benchmarking against Core Web Vitals targets.'],
  ['Launch & Handover', 'start', 'bg-[#dccbf3]', 'Production deployment, DNS configuration, CMS walkthrough for your team, and two weeks of post-launch support for bug fixes and adjustments.'],
]

export const results = [
  ['+22%', 'checkout completion', 'For a supplements brand, by killing a three-step form.', 'credit', 'bg-blue'],
  ['+14%', 'PDP add-to-cart', 'From a sticky add-to-cart and a bundle rebuild.', 'product', 'bg-lemon'],
  ['~$100k/mo', 'abandoned revenue recovered', 'Through funnel instrumentation and testing.', 'check', 'bg-[#dccbf3]'],
]

export const skills = ['A/B Testing', 'GA4', 'GTM', 'Hotjar', 'Microsoft Clarity', 'Varify.io', 'Intelligems', 'Shoplift', 'Shopify', 'WordPress', 'WooCommerce', 'Elementor', 'Webflow', 'Squarespace']
