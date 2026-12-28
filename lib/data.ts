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
}

export const SERVICES: Service[] = [
  {
    id: "digital-marketing",
    icon: "🚀",
    title: "Digital Marketing",
    desc: "Data-driven marketing campaigns, SEO/SEM management, content strategies, and growth engineering to scale your brand.",
    content: `
      Data-backed digital marketing strategies to increase visibility, attract high-intent leads, and drive measurable growth. I bridge creative storytelling with performance analytics to craft end-to-end campaigns tailored to your specific audience.

      From Search Engine Marketing (SEM) and Pay-Per-Click (PPC) on Google and social platforms to automated email workflows, I manage every touchpoint of the sales funnel — precise targeting, continuous A/B testing on landing pages, and real-time conversion tracking.
    `,
    features: [
      "PPC & Social Ads",
      "Content & Copywriting",
      "Email Automation",
      "Analytics & CRO",
    ],
    gradient:
      "linear-gradient(135deg, rgba(244,63,94,0.15), rgba(251,113,133,0.08))",
    color: "#f43f5e",
    highlights: [
      {
        title: "Targeted Ad Campaigns",
        desc: "High-converting PPC and social media advertising optimized for low CPA and maximum ROI.",
      },
      {
        title: "Content & SEO Strategy",
        desc: "Compelling content creation and search strategy to build organic domain authority.",
      },
      {
        title: "Conversion Rate Optimization",
        desc: "Data-led landing page testing and funnel analysis to convert site traffic into active customers.",
      },
      {
        title: "Marketing Automation",
        desc: "Tailored email sequences and customer retention workflows that drive continuous engagement.",
      },
    ],
  },
  {
    id: "web-dev",
    icon: "💻",
    title: "Web Development",
    desc: "Full-stack web apps built with Next.js, React, and Node.js. Fast, scalable, and production-ready.",
    content: `
      Modern web applications built with performance, reliability, and user experience in mind. I focus on creating fast, accessible, and maintainable products that hold up after handoff.

      End-to-end development: frontend architecture, backend APIs, database design, and deployment automation — so your app is production-ready and ready to grow.
    `,
    features: [
      "Next.js / React",
      "REST & GraphQL APIs",
      "PostgreSQL / MongoDB",
      "CI/CD Pipeline",
    ],
    gradient:
      "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))",
    color: "#6366f1",
  },
  {
    id: "ui-ux",
    icon: "🎨",
    title: "UI/UX Design",
    desc: "Pixel-perfect interfaces that delight users. From wireframes to interactive prototypes.",
    content: `
      Intuitive, beautiful design experiences — built from research, wireframing, visual design, and interaction patterns that hold together as a cohesive product.

      I prioritise usability, accessibility, and conversion so every interface feels polished and performs reliably across devices.
    `,
    features: [
      "Figma Design",
      "Design Systems",
      "Responsive Layouts",
      "Motion Design",
    ],
    gradient:
      "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(14,165,233,0.08))",
    color: "#06b6d4",
  },
  {
    id: "ecommerce",
    icon: "🛒",
    title: "E-Commerce",
    desc: "High-converting e-commerce stores with seamless checkout, inventory management, and analytics.",
    content: `
      A digital storefront designed for conversion — custom shopping experiences that are secure, scalable, and optimised for purchase flow.

      I integrate payment processing, product management, customer workflows, and analytics so you can sell more with less friction.
    `,
    features: [
      "Shopify / WooCommerce",
      "Payment Gateways",
      "Cart & Checkout",
      "SEO Optimized",
    ],
    gradient:
      "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(16,185,129,0.08))",
    color: "#22c55e",
  },
  {
    id: "seo",
    icon: "🔍",
    title: "SEO Optimization",
    desc: "Boost your search rankings with technical SEO, Core Web Vitals optimization, and content strategy.",
    content: `
      Better search visibility and organic traffic through technical SEO and performance optimisation — targeting both speed and structure.

      I focus on metadata, schema markup, page speed, and crawlability so your site appears more prominently in search results.
    `,
    features: [
      "Core Web Vitals",
      "Schema Markup",
      "Meta Optimization",
      "Site Speed",
    ],
    gradient:
      "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,146,60,0.08))",
    color: "#f59e0b",
  },
  {
    id: "api",
    icon: "🔌",
    title: "API Development",
    desc: "Robust REST and GraphQL APIs with authentication, rate limiting, and comprehensive documentation.",
    content: `
      Dependable APIs that power your product — scalable backend services with secure authentication and clean documentation.

      REST, GraphQL, and real-time endpoints so your app can connect to data safely and efficiently.
    `,
    features: ["REST & GraphQL", "JWT Auth", "Rate Limiting", "API Docs"],
    gradient:
      "linear-gradient(135deg, rgba(236,72,153,0.15), rgba(244,63,94,0.08))",
    color: "#ec4899",
  },
  {
    id: "maintenance",
    icon: "🛡️",
    title: "Maintenance & Support",
    desc: "Ongoing care for your product – updates, bug fixes, monitoring, and performance improvements.",
    content: `
      Proactive maintenance and support to keep your product running smoothly — monitoring, bug fixes, security updates, and performance tuning.

      I help you stay secure and stable while continuously improving the experience for users.
    `,
    features: [
      "24/7 Monitoring",
      "Security Patches",
      "Performance Tuning",
      "Regular Updates",
    ],
    gradient:
      "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(167,139,250,0.08))",
    color: "#8b5cf6",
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
