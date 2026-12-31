import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata: Metadata = {
  title: "Toolkit",
  description:
    "The frontend, backend, design, SEO, and deployment stack Vibecods uses to ship fast, maintainable web applications.",
  alternates: { canonical: `${BASE_URL}/toolkit` },
  openGraph: {
    title: "Toolkit | Vibecods",
    description:
      "The frontend, backend, design, SEO, and deployment stack Vibecods uses to ship fast, maintainable web applications.",
    url: `${BASE_URL}/toolkit`,
  },
};

const STACK_GROUPS = [
  {
    index: "01",
    label: "Frontend & UI",
    note: "Interfaces, routing, state management, and smooth interactions.",
    tools: [
      { name: "Next.js", role: "App Router · SSR/SSG" },
      { name: "React", role: "Component architecture" },
      { name: "TypeScript", role: "Strict type safety" },
      { name: "CSS Modules", role: "Scoped styling" },
      { name: "Tailwind CSS", role: "Utility layouts" },
      { name: "Framer Motion", role: "UI transitions" },
      { name: "Redux / Context", role: "Client state" },
      { name: "Accessible HTML", role: "WCAG semantics" },
    ],
  },
  {
    index: "02",
    label: "Backend & Data",
    note: "Reliable APIs, structured data layers, authentication, and email.",
    tools: [
      { name: "Node.js", role: "Runtime & services" },
      { name: "REST & GraphQL", role: "API contracts" },
      { name: "PostgreSQL", role: "Relational storage" },
      { name: "MongoDB", role: "Document storage" },
      { name: "Prisma", role: "Typed ORM" },
      { name: "Redis", role: "Caching & sessions" },
      { name: "JWT / OAuth 2.0", role: "Auth & RBAC" },
      { name: "Nodemailer", role: "Transactional email" },
    ],
  },
  {
    index: "03",
    label: "Design & Craft",
    note: "How a product feels — systems, typography, layout rhythm, and speed.",
    tools: [
      { name: "Figma", role: "Systems & prototypes" },
      { name: "Design Tokens", role: "Light & dark themes" },
      { name: "Typography Systems", role: "Fluid scales" },
      { name: "Core Web Vitals", role: "LCP · INP · CLS" },
      { name: "Motion Craft", role: "Reduced-motion safe" },
      { name: "Maze / Hotjar", role: "Usability insight" },
    ],
  },
  {
    index: "04",
    label: "Growth, SEO & Ops",
    note: "Shipping safely, measuring real outcomes, and compounding visibility.",
    tools: [
      { name: "Vercel", role: "Edge deployment" },
      { name: "Git & GitHub Actions", role: "CI/CD pipelines" },
      { name: "Docker", role: "Reproducible builds" },
      { name: "Sentry", role: "Error monitoring" },
      { name: "GA4 & Search Console", role: "Attribution & SEO" },
      { name: "Ahrefs / Semrush", role: "Keyword research" },
      { name: "Razorpay / Stripe", role: "Payments & UPI" },
      { name: "Cloudflare", role: "DNS & protection" },
    ],
  },
];

const STANDARDS = [
  {
    index: "01",
    title: "Small stack, deep fluency",
    desc: "A handful of proven tools used well consistently beats chasing a new framework every quarter.",
  },
  {
    index: "02",
    title: "Zero vendor lock-in",
    desc: "Open standards and clean repositories mean you own every line of code and can host anywhere.",
  },
  {
    index: "03",
    title: "Performance as a baseline",
    desc: "Lean bundles, sized images, semantic markup, and strict types are built in from day one.",
  },
];

export default function ToolkitPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Toolkit", item: `${BASE_URL}/toolkit` },
    ],
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className={styles.main}>
        <nav aria-label="Breadcrumb">
          <div className="container">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Toolkit</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroCopy}>
              <span className="eyebrow">Toolkit / Stack</span>
              <h1 className={styles.title}>
                What we <em>reach for</em> every day.
              </h1>
              <p className={styles.lead}>
                The languages, frameworks, design tools, and operational
                infrastructure behind our production websites, apps, APIs, and
                growth campaigns.
              </p>
              <div className={styles.heroActions}>
                <Link href="/projects" className="btn btn-primary">
                  See it in production
                </Link>
                <Link href="/services/web-dev" className="btn btn-outline">
                  Web engineering details
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            {STACK_GROUPS.map((group) => (
              <div key={group.index} className={styles.stackRow}>
                <div className={styles.stackMeta}>
                  <span className={styles.cardIdx}>{group.index}</span>
                  <h2 className={styles.sectionHeading}>{group.label}</h2>
                  <p className={styles.stackNote}>{group.note}</p>
                </div>

                <ul className={styles.toolGrid} role="list">
                  {group.tools.map((tool) => (
                    <li key={tool.name} className={styles.toolCard}>
                      <span className={styles.toolName}>{tool.name}</span>
                      <span className={styles.toolRole}>{tool.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bandAlt}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className="eyebrow">Standards</span>
                <h2 className={styles.sectionHeading} style={{ marginBlockStart: "0.75rem" }}>
                  Why we keep it <em>boring</em>.
                </h2>
              </div>
            </div>

            <div className={styles.grid3}>
              {STANDARDS.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIdx}>{item.index}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Working with an <em>existing stack</em>?
              </h2>
              <p className={styles.sectionSub}>
                We can audit, refactor, or extend an existing React, Next.js, or
                Node.js codebase without rewriting what already works.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Discuss your codebase
              </Link>
              <Link href="/services/api" className="btn btn-ghost">
                API development
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
