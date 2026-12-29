export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  desc: string;
  content: string;
  tech: string[];
  emoji: string;
  gradient: string;
  image: string;
  link: string;
  github: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "luke-fashion",
    slug: "luke-fashion",
    title: "Luke Fashion",
    category: "E-Commerce",
    desc: "A fully responsive e-commerce frontend with product listings, cart management, and state managed via Redux. Built with TypeScript for type safety across every component.",
    content: `
      Luke Fashion is a modern, blazing-fast e-commerce frontend designed to demonstrate the power of React and Redux in a scalable environment.
      It features a fully functional shopping cart, dynamic product filtering, and a seamless checkout simulation.

      CSS Modules keep component styles scoped and isolated; TypeScript enforces strict typing across the Redux store and component props.
    `,
    tech: ["React.js", "Redux", "TypeScript", "CSS Modules"],
    emoji: "👗",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
    image: "/luke-fashion-preview.png",
    link: "https://luke-fashion.vercel.app/",
    github: "#",
    featured: true,
  },
  {
    id: "Urban Nest",
    slug: "urban-nest",
    title: "Urban Nest",
    category: "Web App",
    desc: "A real estate platform for buying, selling, and renting properties. Features advanced search filters, property listings, and a modern, responsive interface.",
    content: `
      Urban Nest redefines how users search for their dream homes. Next.js server-side rendering keeps load times fast and content crawlable from the start.
      The advanced filtering system lets users drill down by price, location, and amenities instantly.

      The UI is custom-built with Tailwind CSS — a premium, modern feel that adapts to any screen size.
    `,
    tech: ["React.js", "Next.js", "Tailwind CSS", "LocalStorage"],
    emoji: "🏠",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    image: "/urbannest-preview.png",
    link: "https://real-estate-landing-page-peach.vercel.app/",
    github: "https://github.com/sukus-dev/Urban-Nest",
    featured: true,
  },
  {
    id: "weather-app",
    slug: "weather-app",
    title: "Weather App",
    category: "Web App",
    desc: "Real-time weather application using the OpenWeatherMap API and browser Geolocation. Displays temperature, humidity, wind speed, and a 5-day forecast with dynamic icons.",
    content: `
      A sleek, highly interactive weather application that provides real-time data at a glance. By integrating the OpenWeatherMap API, the app delivers accurate current conditions and a 5-day forecast.
      
      It features geolocation to automatically detect the user's location upon load, and custom CSS3 animations that change based on the weather conditions.
    `,
    tech: ["React.js", "OpenWeatherMap API", "Geolocation", "CSS3"],
    emoji: "🌤️",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    image: "", // Needs a fallback if empty
    link: "#",
    github: "#",
    featured: false,
  },
];

export interface Service {
  id: string;
  icon: string;
  title: string;
  desc: string;
  content: string;
  features: string[];
  gradient: string;
  color: string;
  highlights?: { title: string; desc: string }[];
  process?: { step: string; title: string; desc: string }[];
  faq?: { q: string; a: string }[];
  image: string;
  tagline?: string;
  stats?: { label: string; value: string }[];
  tools?: string[];
  whyUs?: { title: string; desc: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "digital-marketing",
    icon: "🚀",
    title: "Digital Marketing",
    desc: "Data-driven marketing campaigns, SEO/SEM management, content strategies, and growth engineering to scale your brand.",
    tagline: "Visibility that converts into revenue",
    content: `
      We don't run ads and hope for the best. Every campaign starts with a clear hypothesis — which audience, which message, which channel — and we measure everything against cost-per-acquisition, not vanity metrics like impressions.

      Our approach combines paid acquisition with organic growth. On the paid side, we build campaigns on Google Ads and Meta (Facebook/Instagram) with granular audience segmentation, retargeting funnels, and automated bid strategies. On the organic side, we create content calendars, write SEO-optimised blog posts, and build backlink profiles that compound over months.

      We also handle the infrastructure that most agencies ignore: conversion tracking setup, UTM parameter architecture, Google Analytics 4 configuration, and attribution modelling so you know exactly which channel is driving revenue — not just clicks.

      Email marketing is the highest-ROI channel for most businesses, and we build it properly: segmented lists, automated welcome sequences, abandoned-cart recovery, and monthly newsletters with open-rate optimisation. Everything integrates with your CRM so sales has full context.
    `,
    features: [
      "PPC & Social Ads",
      "Content & Copywriting",
      "Email Automation",
      "Analytics & CRO",
      "Social Media Management",
      "Funnel Architecture",
    ],
    gradient: "linear-gradient(135deg, rgba(244,63,94,0.15), rgba(251,113,133,0.08))",
    color: "#f43f5e",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    tools: ["Google Ads", "Meta Ads", "GA4", "Mailchimp", "Zoho", "Semrush", "Ahrefs", "Canva"],
    stats: [
      { label: "Avg. CPA reduction", value: "35%" },
      { label: "Typical ROAS", value: "4.2x" },
      { label: "Email open rate", value: "28%" },
    ],
    highlights: [
      { title: "Targeted Ad Campaigns", desc: "High-converting PPC and social media advertising with granular audience segmentation, A/B tested creative, and automated bid strategies optimised for your target cost-per-acquisition." },
      { title: "Content & SEO Strategy", desc: "Keyword research, editorial calendars, long-form blog content, and backlink outreach that builds organic domain authority and drives compounding traffic over time." },
      { title: "Conversion Rate Optimization", desc: "Heatmap analysis, session recordings, multivariate landing page tests, and funnel drop-off audits to systematically improve every step from click to purchase." },
      { title: "Marketing Automation", desc: "Welcome sequences, abandoned cart recovery, re-engagement campaigns, and lead scoring workflows that nurture prospects without manual effort." },
    ],
    whyUs: [
      { title: "We track revenue, not clicks", desc: "Every report ties back to actual business outcomes — cost per lead, cost per sale, and lifetime customer value. We don't pad dashboards with impressions." },
      { title: "Full-funnel ownership", desc: "From the ad creative to the landing page to the email sequence — we build and optimise the entire journey, not just one piece of it." },
      { title: "Transparent reporting", desc: "You get a live dashboard and a monthly written report. No jargon, no hidden metrics, no surprises." },
    ],
    process: [
      { step: "01", title: "Audit & research", desc: "We analyse your current channels, competitors, and audience data to find the highest-impact opportunities. This includes a full GA4 audit, competitor ad library review, and keyword gap analysis." },
      { step: "02", title: "Strategy & setup", desc: "Campaign architecture, tracking pixels, conversion events, UTM taxonomy, and creative assets — all configured and tested before a single rupee is spent." },
      { step: "03", title: "Launch & optimise", desc: "Campaigns go live with daily monitoring. We A/B test copy, creative, audiences, and bidding strategies in weekly cycles, killing underperformers early." },
      { step: "04", title: "Report & scale", desc: "Monthly performance reports with clear revenue attribution. We double down on winning channels and reallocate budget from what isn't working." },
    ],
    faq: [
      { q: "How long before I see results?", a: "Paid campaigns typically show traction within 2–4 weeks. SEO and content strategies build over 3–6 months. We set realistic timelines upfront so there are no surprises." },
      { q: "Do you manage ad spend?", a: "Yes. We handle the full lifecycle — budget allocation, bid strategy, creative production, audience management, and reporting. You approve the budget; we handle execution." },
      { q: "What platforms do you work with?", a: "Google Ads, Meta (Facebook/Instagram), LinkedIn, Twitter/X, YouTube, and email platforms like Mailchimp and Zoho. We can also run campaigns on WhatsApp Business and regional platforms." },
      { q: "What's the minimum ad budget you recommend?", a: "For Google Ads, ₹30,000/month minimum to get statistically meaningful data. For Meta, ₹20,000/month. We'll be honest if your budget isn't enough for a given channel." },
      { q: "Do you create the ad creative and copy?", a: "Yes — we write ad copy, design static creatives, and produce short-form video content. We don't outsource creative to freelancers." },
    ],
  },
  {
    id: "web-dev",
    icon: "💻",
    title: "Web Development",
    desc: "Full-stack web apps built with Next.js, React, and Node.js. Fast, scalable, and production-ready.",
    tagline: "Code that ships and stays shipped",
    content: `
      We build web applications from the ground up — not from templates, not from page builders. Every project starts with architecture: how the data flows, how the pages render, how the app will scale when traffic doubles.

      Our frontend stack is React with Next.js for server-side rendering, static generation, and API routes in one framework. TypeScript everywhere — it catches bugs before they reach users and makes the codebase navigable for whoever maintains it next.

      On the backend, we design RESTful APIs with proper authentication, input validation, rate limiting, and error handling. We use PostgreSQL for relational data and MongoDB when the schema needs flexibility. Database queries are optimised with indexes, connection pooling, and caching layers where they make a difference.

      Every project deploys through a CI/CD pipeline. Code goes through linting, type checking, and automated tests before it reaches staging. Production deployments are zero-downtime with rollback capability. We set up monitoring, error tracking, and performance alerts so issues surface before users report them.

      We also handle the operational details most developers skip: DNS configuration, SSL certificates, CDN setup, image optimisation, email deliverability, and analytics integration.
    `,
    features: [
      "Next.js / React",
      "REST & GraphQL APIs",
      "PostgreSQL / MongoDB",
      "CI/CD Pipeline",
      "TypeScript",
      "Authentication & Auth",
    ],
    gradient: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))",
    color: "#6366f1",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Prisma", "Vercel", "Docker", "GitHub Actions"],
    stats: [
      { label: "Avg. Lighthouse score", value: "95+" },
      { label: "Typical build time", value: "4–8 wk" },
      { label: "Post-launch support", value: "2 wk" },
    ],
    highlights: [
      { title: "Server-Side Rendering", desc: "Pages render on the server and arrive fully formed — fast first paint, SEO-friendly, and no flash of unstyled content. We use Next.js App Router with streaming for the best of both worlds." },
      { title: "Database Architecture", desc: "Proper schema design, migrations, seed scripts, and query optimisation. Whether it's PostgreSQL with Prisma or MongoDB with Mongoose, the data layer is built to evolve." },
      { title: "Authentication & Security", desc: "JWT or session-based auth with OAuth providers (Google, GitHub), role-based access control, CSRF protection, and input sanitisation. Security isn't an afterthought." },
      { title: "Performance Engineering", desc: "Code splitting, lazy loading, image optimisation, CDN caching, and database query tuning. We target 90+ Lighthouse scores on every page." },
    ],
    whyUs: [
      { title: "We write code you can read", desc: "Clean architecture, consistent naming, TypeScript types — your next developer (or you) won't need a Rosetta Stone to understand the codebase." },
      { title: "Staging before production", desc: "Every project has a live staging environment from week one. You see real progress, give feedback on working software, and nothing goes live without your approval." },
      { title: "No vendor lock-in", desc: "We use open-source tools and standard platforms. You own every line of code and can deploy anywhere — Vercel, AWS, DigitalOcean, or your own servers." },
    ],
    process: [
      { step: "01", title: "Discovery call", desc: "We understand your product, users, and technical requirements in a 30-minute conversation. We'll ask about your audience, existing tech, timeline, and budget constraints." },
      { step: "02", title: "Architecture & plan", desc: "Database schema, API design, component tree, page structure, and deployment strategy — documented in a written brief before any code is written. You review and approve." },
      { step: "03", title: "Build in sprints", desc: "Weekly iterations with a live staging link and a written update. Each sprint has a clear scope. You see working features, not wireframes or status reports." },
      { step: "04", title: "Ship & support", desc: "Production deployment with DNS, SSL, monitoring, error tracking, and analytics. Two weeks of post-launch bug fixes and performance tuning included." },
    ],
    faq: [
      { q: "What tech stack do you use?", a: "Next.js, React, TypeScript, Node.js on the frontend and API layer. PostgreSQL or MongoDB for the database, Prisma or Mongoose as the ORM. Deployed on Vercel or AWS depending on requirements." },
      { q: "Can you work with my existing codebase?", a: "Yes. We can audit, refactor, or extend an existing project. We'll start with a code health assessment so we know what we're working with before quoting." },
      { q: "How long does a typical project take?", a: "A marketing site takes 3–5 weeks. A web app with authentication, dashboard, and APIs takes 6–12 weeks. Complex platforms with multiple user roles and integrations take 12–20 weeks." },
      { q: "Do you build mobile apps?", a: "We build responsive web apps that work on mobile browsers. For native iOS/Android apps, we can build the backend and API, but we'd refer you to a mobile specialist for the native layer." },
      { q: "What happens after launch?", a: "Two weeks of post-launch support are included. After that, you can continue with a maintenance retainer or walk away with the full codebase and documentation. No lock-in." },
    ],
  },
  {
    id: "ui-ux",
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Pixel-perfect interfaces that delight users. From wireframes to interactive prototypes.",
    tagline: "Design that works, not just looks",
    content: `
      Good design isn't decoration — it's clarity. Every interface we create starts with understanding who uses it, what they need to accomplish, and what gets in their way. The visual layer comes last, after the structure and flow are right.

      We begin with research: competitor audits, user journey mapping, and heuristic evaluation of existing interfaces. This gives us a clear picture of what works, what frustrates users, and where the biggest opportunities are.

      Wireframes come next — low-fidelity layouts for every key screen, tested with real users before we invest in visual polish. This catches structural problems early when they're cheap to fix.

      The visual design phase builds a complete design system in Figma: colour palette, typography scale, spacing tokens, component library, and interaction states. Every component is designed for responsive breakpoints — mobile, tablet, and desktop — not just one screen size.

      We prototype key flows as interactive Figma prototypes for usability testing. Users click through realistic screens while we observe where they hesitate, make mistakes, or give up. These insights feed directly into design revisions.

      The final handoff includes developer-ready specs, exported assets, and a living design system that your team can extend without us.
    `,
    features: [
      "Figma Design",
      "Design Systems",
      "Responsive Layouts",
      "Motion Design",
      "User Research",
      "Usability Testing",
    ],
    gradient: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(14,165,233,0.08))",
    color: "#06b6d4",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200",
    tools: ["Figma", "FigJam", "Maze", "Hotjar", "Lottie", "After Effects", "Principle"],
    stats: [
      { label: "Avg. usability score", value: "92" },
      { label: "Components per system", value: "80+" },
      { label: "Revision rounds incl.", value: "2" },
    ],
    highlights: [
      { title: "User Research & Mapping", desc: "Competitor audits, persona creation, user journey maps, and task flow analysis — the foundation that keeps design decisions grounded in real user behaviour, not assumptions." },
      { title: "Component Design Systems", desc: "A complete Figma component library with auto-layout, variants, design tokens, and responsive breakpoints. Your team can build new screens without designing from scratch." },
      { title: "Interaction & Motion Design", desc: "Micro-interactions, page transitions, loading states, and scroll animations that make the interface feel alive without slowing it down. Exported as Lottie or CSS for easy implementation." },
      { title: "Accessibility-First Design", desc: "WCAG 2.1 AA compliance built into every design: contrast ratios, focus states, screen reader labels, keyboard navigation, and touch target sizing." },
    ],
    whyUs: [
      { title: "We design AND build", desc: "Unlike pure design agencies, we implement our own designs in production code. The result matches the mockup because the same team does both." },
      { title: "Research before pixels", desc: "We don't start in Figma. We start with user problems, competitor analysis, and content structure. The visual design is the last step, not the first." },
      { title: "Systems, not pages", desc: "We deliver a design system, not a folder of static mockups. Your team can extend it for years without the design diverging from the codebase." },
    ],
    process: [
      { step: "01", title: "Research & audit", desc: "User interviews, competitor analysis, heuristic evaluation, and analytics review. We identify the three biggest UX problems and the three biggest opportunities." },
      { step: "02", title: "Wireframes & flow", desc: "Low-fidelity layouts for every key screen and user flow. Validated with you and tested with users before we invest in visual design." },
      { step: "03", title: "Visual design", desc: "High-fidelity mockups in Figma with a complete component library, spacing system, colour tokens, and responsive variants for mobile, tablet, and desktop." },
      { step: "04", title: "Prototype & handoff", desc: "Interactive Figma prototypes for usability testing, plus developer-ready specs with measurements, assets, and a living design system." },
    ],
    faq: [
      { q: "Do you only design, or also build?", a: "Both. We can hand off Figma files to your dev team, or implement the design ourselves in React/Next.js. Most clients prefer the end-to-end option because it eliminates design-to-code drift." },
      { q: "How many revision rounds?", a: "Two rounds of revisions are included in every project. Additional rounds are billed at a day rate, but in practice the wireframe validation step means we rarely need them." },
      { q: "Can you redesign an existing product?", a: "Yes. We'll start with a UX audit of your current product, identify the highest-impact improvements, and redesign iteratively — not a Big Bang rewrite." },
      { q: "Do you create brand identities?", a: "We focus on digital product design, not logo/brand identity work. If you need branding first, we can recommend specialists and then build the digital experience on top of it." },
      { q: "What do I own at the end?", a: "Everything. Full Figma source files, component library, design tokens, exported assets, and documentation. It's yours to use and extend however you want." },
    ],
  },
  {
    id: "ecommerce",
    icon: "🛒",
    title: "E-Commerce",
    desc: "High-converting e-commerce stores with seamless checkout, inventory management, and analytics.",
    tagline: "Stores built to sell, not just to look good",
    content: `
      An e-commerce store is only as good as its conversion rate. We build online stores where every design decision — product page layout, cart UX, checkout flow, payment options — is optimised to reduce friction and increase the percentage of visitors who actually buy.

      We work with Shopify for merchants who want a managed platform with a proven ecosystem, WooCommerce for WordPress-native businesses, and custom Next.js builds for brands that need complete control over the experience.

      Product pages are designed with high-quality image galleries, variant selectors, size guides, trust badges, and urgency elements that drive action. The cart is persistent, mobile-friendly, and supports discount codes, gift wrapping, and delivery estimation.

      Checkout is where most stores lose customers. We build streamlined, single-page checkouts with guest checkout options, address auto-fill, and multiple payment methods — Razorpay, Stripe, UPI, net banking, and cash on delivery for the Indian market.

      Post-purchase, we set up order confirmation emails, shipping notifications, review requests, and referral programs. We also integrate inventory management, accounting exports, and analytics dashboards so you can track revenue, average order value, and customer lifetime value from day one.
    `,
    features: [
      "Shopify / WooCommerce",
      "Payment Gateways",
      "Cart & Checkout",
      "SEO Optimised",
      "Inventory Management",
      "Order Automation",
    ],
    gradient: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.08))",
    color: "#22c55e",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200",
    tools: ["Shopify", "WooCommerce", "Next.js", "Razorpay", "Stripe", "Shiprocket", "Zoho Inventory", "GA4"],
    stats: [
      { label: "Avg. checkout rate", value: "68%" },
      { label: "Payment methods", value: "8+" },
      { label: "Setup time", value: "4–6 wk" },
    ],
    highlights: [
      { title: "Conversion-Optimised Product Pages", desc: "High-quality image galleries with zoom, variant selectors, size guides, trust signals, and urgency elements. Every element is positioned based on e-commerce best practices and A/B testing data." },
      { title: "Frictionless Checkout", desc: "Single-page checkout with guest option, address auto-fill, saved payment methods, and real-time delivery estimates. Mobile-first design for the 70%+ of Indian shoppers on phones." },
      { title: "Payment & Shipping Integration", desc: "Razorpay, Stripe, UPI, net banking, and COD. Shipping via Shiprocket, Delhivery, or custom logistics API. Tax calculation and GST invoicing built in." },
      { title: "Post-Purchase Automation", desc: "Order confirmation emails, shipping tracking, review requests, refund workflows, and referral programs — all automated so you spend time on products, not operations." },
    ],
    whyUs: [
      { title: "Conversion-first thinking", desc: "We don't just build a store that looks nice — we build one that sells. Every design and UX decision is backed by e-commerce conversion data." },
      { title: "Indian market expertise", desc: "We understand UPI, COD preference, GST compliance, Shiprocket/Delhivery integration, and the mobile-first behaviour of Indian shoppers." },
      { title: "Scalable architecture", desc: "Whether you have 50 products or 5,000, the store performs. Proper caching, CDN setup, and database design for catalogue growth." },
    ],
    process: [
      { step: "01", title: "Platform selection", desc: "We pick the right stack — Shopify, WooCommerce, or custom Next.js — based on your catalogue size, growth plan, customisation needs, and budget." },
      { step: "02", title: "Store build", desc: "Product pages, collections, filters, search, cart, wishlist, and checkout — built for speed and conversion. Mobile-first responsive design across all pages." },
      { step: "03", title: "Payment & shipping", desc: "Payment gateways, tax rules, shipping integrations, and order management configured and tested end-to-end with real transactions." },
      { step: "04", title: "Launch & optimise", desc: "Go live with analytics, heatmaps, and session recordings. We monitor conversion funnels and make data-driven improvements in the first month." },
    ],
    faq: [
      { q: "Which payment gateways do you support?", a: "Razorpay, Stripe, PayPal, all major Indian UPI apps, net banking, credit/debit cards, and cash on delivery. We set up the ones that make sense for your audience." },
      { q: "Can you migrate from an existing platform?", a: "Yes — products, customers, order history, and reviews can be migrated cleanly. We also handle 301 redirects so you don't lose SEO value." },
      { q: "Shopify or custom build?", a: "Shopify is faster to launch and has a large app ecosystem. Custom (Next.js) gives you complete control over the experience and no monthly platform fees. We'll recommend based on your specific situation." },
      { q: "Do you handle GST and invoicing?", a: "Yes. We configure GST rates, generate compliant invoices, and can integrate with Zoho Books or Tally for accounting." },
      { q: "What about returns and refunds?", a: "We build return request workflows, refund processing, and exchange management into the store. Automated email notifications keep customers informed at every step." },
    ],
  },
  {
    id: "seo",
    icon: "🔍",
    title: "SEO Optimization",
    desc: "Boost your search rankings with technical SEO, Core Web Vitals optimization, and content strategy.",
    tagline: "Rank higher, get found, grow organically",
    content: `
      SEO isn't a one-time checklist — it's an ongoing discipline of technical optimisation, content creation, and authority building. We focus on the fundamentals that actually move rankings: site architecture, page speed, content relevance, and backlink quality.

      Technical SEO is our starting point. We audit your site for crawlability issues, broken links, duplicate content, missing meta tags, schema markup gaps, and Core Web Vitals failures. These are the structural problems that prevent Google from understanding and ranking your pages properly.

      Page speed is a ranking factor and a conversion factor. We optimise images (WebP/AVIF, lazy loading, responsive sizes), eliminate render-blocking resources, implement code splitting, and configure CDN caching to get Largest Contentful Paint under 2.5 seconds.

      On-page optimisation covers keyword research, title tags, meta descriptions, heading structure, internal linking, and content gap analysis. We identify what your audience is searching for, map those queries to pages, and ensure each page has a clear keyword target with supporting content.

      Off-page SEO builds domain authority through quality backlink acquisition, guest posting on relevant industry sites, digital PR, and business directory listings. We focus on earning links from real, relevant websites — not spammy link farms.

      We provide monthly reports with ranking changes, traffic growth, top-performing pages, and actionable next steps. Everything is tracked in Google Search Console and GA4 with custom dashboards you can check anytime.
    `,
    features: [
      "Core Web Vitals",
      "Schema Markup",
      "Meta Optimization",
      "Site Speed",
      "Keyword Research",
      "Link Building",
    ],
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,146,60,0.08))",
    color: "#f59e0b",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=1200",
    tools: ["Google Search Console", "GA4", "Ahrefs", "Semrush", "Screaming Frog", "PageSpeed Insights", "Schema.org"],
    stats: [
      { label: "Avg. LCP improvement", value: "40%" },
      { label: "Indexing fix rate", value: "98%" },
      { label: "Organic growth (6mo)", value: "2.5x" },
    ],
    highlights: [
      { title: "Technical SEO Audit", desc: "Complete crawl analysis covering indexation issues, broken links, redirect chains, duplicate content, canonical tags, XML sitemaps, and robots.txt configuration. Every issue prioritised by impact." },
      { title: "Core Web Vitals Tuning", desc: "LCP, FID/INP, and CLS optimisation through image compression, font loading strategies, layout shift prevention, and JavaScript execution reduction. We target green scores on all three metrics." },
      { title: "Content & Keyword Strategy", desc: "Keyword research, content gap analysis, topic clustering, and editorial calendar creation. We identify what your audience searches for and map it to pages that rank." },
      { title: "Local SEO & Schema", desc: "Google Business Profile optimisation, local citations, review management, and structured data markup (FAQ, HowTo, Product, LocalBusiness) for rich snippet eligibility." },
    ],
    whyUs: [
      { title: "Developer-level technical SEO", desc: "Unlike marketing-only SEO agencies, we can actually fix the technical issues we find — server config, rendering strategy, code-level performance problems." },
      { title: "No black-hat tactics", desc: "We don't buy links, stuff keywords, or use PBNs. Our approach is sustainable — the kind that survives Google algorithm updates instead of getting penalised by them." },
      { title: "Transparent, honest reporting", desc: "We show you exactly what's improving, what isn't, and why. If a strategy isn't working, we say so and change course — we don't hide behind vanity metrics." },
    ],
    process: [
      { step: "01", title: "Technical audit", desc: "Full site crawl, Core Web Vitals assessment, Search Console review, and competitive analysis. Deliverable: prioritised issue list with estimated impact of each fix." },
      { step: "02", title: "On-page fixes", desc: "Meta tags, headings, schema markup, internal linking, image alt text, URL structure, and content updates — fixed page by page, highest-traffic pages first." },
      { step: "03", title: "Performance tuning", desc: "Image optimisation, font loading, code splitting, server response time, CDN configuration, and render path improvements. We measure before and after." },
      { step: "04", title: "Monitor & report", desc: "Monthly reports covering ranking changes, traffic trends, Core Web Vitals, and backlink profile. Ongoing technical health monitoring with alerts for new issues." },
    ],
    faq: [
      { q: "How long does SEO take to show results?", a: "Technical fixes (page speed, indexing, broken links) show impact within 2–4 weeks. Ranking improvements for competitive keywords typically take 3–6 months of sustained work." },
      { q: "Do you guarantee first-page rankings?", a: "No honest SEO provider can guarantee specific rankings — Google's algorithm considers hundreds of factors. We guarantee best-practice implementation, transparent reporting, and measurable progress." },
      { q: "Is SEO a one-time project or ongoing?", a: "The initial audit and fixes are a project (4–8 weeks). After that, ongoing SEO — content creation, link building, monitoring — is a monthly retainer for sustained growth." },
      { q: "Can you do local SEO for a Chennai business?", a: "Yes. We handle Google Business Profile setup, local citations, review strategy, and location-specific schema markup. We know the Chennai market and local search landscape." },
      { q: "Do you write content or just optimise existing pages?", a: "Both. We optimise what you have and create new content — blog posts, landing pages, FAQ sections — based on keyword research and content gap analysis." },
    ],
  },
  {
    id: "api",
    icon: "🔌",
    title: "API Development",
    desc: "Robust REST and GraphQL APIs with authentication, rate limiting, and comprehensive documentation.",
    tagline: "Backend services built to last",
    content: `
      Your API is the backbone of your product. It connects your frontend to your data, your mobile app to your servers, and your platform to third-party services. We build APIs that are fast, secure, well-documented, and easy to extend.

      We design RESTful APIs following OpenAPI specification — every endpoint has clear naming, proper HTTP methods, consistent error responses, pagination, filtering, and sorting. For applications with complex, nested data requirements, we build GraphQL APIs with proper resolver architecture, DataLoader batching, and query complexity limiting.

      Security is built into every layer: JWT or session-based authentication, OAuth 2.0 provider integration (Google, GitHub, Apple), role-based access control, input validation, SQL injection prevention, rate limiting, and CORS configuration. We also implement API key management for third-party consumers.

      Real-time features use WebSocket connections or Server-Sent Events depending on the use case — live notifications, chat, collaborative editing, or dashboard updates. We handle connection management, heartbeats, and reconnection logic.

      Every API ships with auto-generated OpenAPI/Swagger documentation, Postman collections, and integration guides. Your frontend team, mobile developers, or external partners can integrate immediately without asking us questions.

      We set up CI/CD pipelines with automated testing (unit, integration, and load tests), error tracking (Sentry), uptime monitoring, and alerting. Issues surface before users report them.
    `,
    features: [
      "REST & GraphQL",
      "JWT / OAuth Auth",
      "Rate Limiting",
      "API Documentation",
      "WebSocket / SSE",
      "Automated Testing",
    ],
    gradient: "linear-gradient(135deg, rgba(236,72,153,0.15), rgba(244,63,94,0.08))",
    color: "#ec4899",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200",
    tools: ["Node.js", "Express", "Fastify", "GraphQL", "Prisma", "PostgreSQL", "Redis", "Swagger", "Postman", "Sentry"],
    stats: [
      { label: "Avg. response time", value: "<50ms" },
      { label: "Test coverage", value: "90%+" },
      { label: "Uptime SLA", value: "99.9%" },
    ],
    highlights: [
      { title: "RESTful API Design", desc: "Clean endpoint architecture following OpenAPI specification with proper HTTP methods, status codes, pagination, filtering, error responses, and versioning. Built for longevity." },
      { title: "Authentication & Authorization", desc: "JWT tokens, refresh token rotation, OAuth 2.0 social login, API key management, and role-based access control. Session management with Redis for distributed systems." },
      { title: "Real-Time Capabilities", desc: "WebSocket and Server-Sent Events for live notifications, chat, collaborative features, and dashboard updates. Connection pooling, heartbeats, and automatic reconnection built in." },
      { title: "Testing & Monitoring", desc: "Unit tests, integration tests, and load tests in the CI pipeline. Sentry for error tracking, uptime monitoring with PagerDuty/Opsgenie, and custom Grafana dashboards for performance metrics." },
    ],
    whyUs: [
      { title: "API-first architecture", desc: "We design the API contract before writing code. Your frontend, mobile, and partner teams can start integrating from day one using the OpenAPI spec." },
      { title: "Production-grade from the start", desc: "Rate limiting, error tracking, monitoring, and CI/CD aren't extras — they're in every project. Your API is production-ready, not just demo-ready." },
      { title: "Documentation that stays current", desc: "Auto-generated from code annotations, so the docs always match the implementation. No stale Confluence pages or outdated Postman collections." },
    ],
    process: [
      { step: "01", title: "Requirements spec", desc: "Endpoints, auth flows, rate limits, data models, and error handling — documented in an OpenAPI spec before writing code. You review and approve the contract." },
      { step: "02", title: "Build & test", desc: "API routes built with comprehensive test coverage — unit tests for business logic, integration tests for endpoints, and load tests for performance benchmarks." },
      { step: "03", title: "Documentation", desc: "Auto-generated Swagger/OpenAPI docs, Postman collections with example requests, and integration guides for your frontend or partner teams." },
      { step: "04", title: "Deploy & monitor", desc: "CI/CD pipeline, error tracking with Sentry, uptime monitoring, performance alerting, and log aggregation from day one." },
    ],
    faq: [
      { q: "REST or GraphQL?", a: "REST for CRUD-heavy applications with clear resource boundaries. GraphQL for applications with complex, nested data where the client needs flexible queries. We'll recommend based on your use case." },
      { q: "Can you integrate with third-party APIs?", a: "Yes — payment providers, CRMs, analytics, shipping, communication (SMS/email/WhatsApp), and any service with a documented API. We handle auth, error handling, and retry logic." },
      { q: "What about rate limiting and abuse prevention?", a: "We implement tiered rate limiting per endpoint, API key, and IP address. DDoS protection via Cloudflare, bot detection, and automatic blocking of abusive clients." },
      { q: "How do you handle API versioning?", a: "URL-based versioning (/v1/, /v2/) with clear deprecation policies. Breaking changes go in new versions; backwards-compatible changes are added to the current version." },
      { q: "Can you build microservices?", a: "Yes, but only when the complexity justifies it. For most projects, a well-structured monolith is simpler, cheaper, and easier to maintain. We'll be honest about which approach fits." },
    ],
  },
  {
    id: "maintenance",
    icon: "🛡️",
    title: "Maintenance & Support",
    desc: "Ongoing care for your product — updates, bug fixes, monitoring, and performance improvements.",
    tagline: "Keep it running, keep it growing",
    content: `
      Shipping a product is the beginning, not the end. Code dependencies go stale. Security vulnerabilities get disclosed. Server costs creep up. Users hit edge cases nobody anticipated. Without ongoing maintenance, even a well-built application degrades over time.

      Our maintenance service starts with a comprehensive health check: codebase audit, dependency review, security scan, hosting assessment, and performance baseline. We document everything we find and prioritise fixes by severity.

      Ongoing care runs in monthly cycles. Each month includes: dependency updates (testing each upgrade in staging before production), security patches, database backups, uptime monitoring review, and performance checks. We also include up to 4 hours of bug fixes and minor improvements.

      For critical issues — site down, security breach, payment failures — we provide priority response with same-day resolution. Non-critical issues go into the next monthly cycle.

      We monitor your application 24/7 using automated tools: uptime checks every 60 seconds, error rate alerts, response time degradation warnings, SSL certificate expiry reminders, and domain renewal tracking. Issues trigger notifications to our team before your users notice.

      As your product grows, we scale the infrastructure: database query optimisation, caching layer implementation, CDN configuration, server upgrades, and load balancing. When you're ready to add new features, we're already deep in the codebase and can move fast.

      Every month you get a written report: what we updated, what we fixed, performance metrics compared to last month, and recommendations for the next cycle.
    `,
    features: [
      "24/7 Monitoring",
      "Security Patches",
      "Performance Tuning",
      "Regular Updates",
      "Backup & Recovery",
      "Monthly Reports",
    ],
    gradient: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(167,139,250,0.08))",
    color: "#8b5cf6",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    tools: ["UptimeRobot", "Sentry", "GitHub Actions", "Dependabot", "Cloudflare", "Vercel", "PgAdmin", "Grafana"],
    stats: [
      { label: "Uptime guarantee", value: "99.9%" },
      { label: "Response time (critical)", value: "<2 hr" },
      { label: "Bug fix hours/mo", value: "4 hr" },
    ],
    highlights: [
      { title: "Proactive Monitoring", desc: "Uptime checks every 60 seconds, error rate tracking, response time alerts, SSL expiry warnings, and domain renewal reminders. We catch problems before your users do." },
      { title: "Security & Dependency Updates", desc: "Monthly dependency audits, vulnerability scanning, patch management, and security best-practice reviews. Every update is tested in staging before production deployment." },
      { title: "Performance Optimisation", desc: "Quarterly performance reviews: database query analysis, caching strategy assessment, image and asset optimisation, and server resource right-sizing to keep costs down and speed up." },
      { title: "Backup & Disaster Recovery", desc: "Automated daily database backups, file system snapshots, and tested recovery procedures. We verify backups monthly — because a backup you haven't tested isn't a backup." },
    ],
    whyUs: [
      { title: "We built it, we maintain it", desc: "If we built your product, we already know the codebase intimately. No onboarding period, no learning curve — we can fix issues and add features faster than a new team." },
      { title: "Transparent monthly reports", desc: "Every month you get a written summary of what we did, what we found, and what we recommend for next month. No surprises on the invoice." },
      { title: "Scales to development", desc: "When you're ready to add features, we're already deep in the codebase. Maintenance clients get priority scheduling for development work." },
    ],
    process: [
      { step: "01", title: "Health check", desc: "Full audit of your codebase, dependencies, hosting, security posture, and performance baseline. We document every issue and prioritise by severity and impact." },
      { step: "02", title: "Stabilise", desc: "Critical bug fixes, security patches, dependency updates, and monitoring setup applied immediately. Your application reaches a healthy, stable baseline." },
      { step: "03", title: "Ongoing care", desc: "Monthly maintenance cycles: dependency updates, security scans, backup verification, performance monitoring, and up to 4 hours of bug fixes and minor improvements." },
      { step: "04", title: "Scale when ready", desc: "Quarterly performance reviews and architecture assessments. When you're ready to add features or handle more traffic, we're already prepared with a plan." },
    ],
    faq: [
      { q: "What does a maintenance plan include?", a: "Monthly: dependency updates, security patches, uptime monitoring, backup verification, performance review, and up to 4 hours of bug fixes. Quarterly: deeper performance audit and architecture review." },
      { q: "Can I upgrade to a development retainer later?", a: "Yes — most maintenance clients eventually add feature work. The transition is seamless because we're already in the codebase. Maintenance clients get priority scheduling." },
      { q: "What's your response time for critical issues?", a: "Under 2 hours for critical issues (site down, security breach, payment failures). Non-critical bugs go into the next monthly cycle unless you need them sooner." },
      { q: "Do you maintain sites you didn't build?", a: "Yes, after an initial codebase audit. We need to understand the architecture, test coverage, and deployment process before we can responsibly maintain it." },
      { q: "How much does maintenance cost?", a: "Plans start at ₹15,000/month for small sites and scale based on complexity, traffic, and the number of integrations. We'll quote after the initial health check." },
    ],
  },
];

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  variant?: "marketing" | "story" | "tech";
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "the-vibecods-story",
    title: "The Vibecods Story",
    excerpt:
      "How Vibecods was built and what we mean by doing web projects properly.",
    content: `
      Vibecods started from a straightforward frustration: businesses needed fast, well-made websites, but most agencies delivered slow sites built on bloated templates — with no real transparency about who was doing the work or how.

We're a full-stack web studio based in Chennai. We work end-to-end — from the typography on the page to the API routes and data behind it — and we take on a focused number of projects at once so each one gets real attention.

The name comes from "vibe coding" — using AI tools deliberately and carefully to handle boilerplate and repetitive work, freeing us to focus on architecture, user experience, and the details that actually matter.

What that means in practice: clear project scope, direct communication, and a maintainable handoff when the work is done.
    `,
    date: "May 15, 2026",
    readTime: "3 min read",
    tags: ["Our Story", "Vibe Coding", "AI Standards"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    slug: "nextjs-15-optimizing",
    title: "Next.js 15: Optimizing for the Edge and Beyond",
    excerpt:
      "A deep dive into the latest Next.js features, focusing on Edge rendering, enhanced routing, and how we use it to build lightning-fast experiences.",
    content: `
      Next.js has changed how we build React applications, and version 15 takes performance and flexibility further than ever.
      At Vibecods, performance is a feature, not a metric. I use the Edge runtime to run middleware and server components closer to the user, cutting latency significantly.

      In this article I walk through caching strategies with the App Router, when to reach for Server Components, and the patterns I've settled on after building several production sites with the stack.
    `,
    date: "April 28, 2026",
    readTime: "7 min read",
    tags: ["Next.js", "Performance", "React"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
  },
 
];
