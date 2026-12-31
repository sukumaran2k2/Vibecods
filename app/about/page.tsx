import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, working principles, and capabilities behind Vibecods — a full-stack web development and digital marketing studio in Chennai founded by Sukumaran S.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About | Vibecods",
    description:
      "The story, working principles, and capabilities behind Vibecods, a full-stack web development and digital marketing studio in Chennai.",
    url: `${BASE_URL}/about`,
  },
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft over ceremony",
    desc: "Details users actually feel — typography, speed, state handling, and accessible markup — matter more than decks and process theatre.",
  },
  {
    index: "02",
    title: "Small scope, finished well",
    desc: "One focused product shipped properly beats three half-finished launches. We scope engagements tightly so every deliverable lands cleanly.",
  },
  {
    index: "03",
    title: "Modern, boring defaults",
    desc: "Next.js, React, TypeScript, and clean APIs deployed to reliable infrastructure. No speculative architecture or unnecessary lock-in.",
  },
  {
    index: "04",
    title: "Written to be read",
    desc: "Clear naming, typed interfaces, and structured modules mean your future engineers can open the repository without hesitation.",
  },
];

const DISCIPLINES = [
  {
    index: "01",
    title: "Web Engineering",
    desc: "Full-stack Next.js and React applications, API design, database architecture, and production deployment pipelines.",
    href: "/services/web-dev",
    cta: "Explore web development",
  },
  {
    index: "02",
    title: "Interface & UX Craft",
    desc: "Wireframes, component systems, responsive layouts, and accessibility-first design built alongside the code that runs it.",
    href: "/services/ui-ux",
    cta: "Explore UI/UX design",
  },
  {
    index: "03",
    title: "SEO & Growth",
    desc: "Technical SEO, Core Web Vitals optimization, analytics instrumentation, and conversion-focused campaigns tied to revenue.",
    href: "/services/seo",
    cta: "Explore SEO services",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${BASE_URL}/about` },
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
              <li aria-current="page">About</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className={`container ${styles.heroSplit}`}>
            <div className={styles.heroCopy}>
              <span className="eyebrow">About / Vibecods</span>
              <h1 className={styles.title}>
                Built on craft, <em>clarity</em>, and real outcomes.
              </h1>
              <p className={styles.lead}>
                Vibecods is an independent web development and digital marketing
                studio founded by Sukumaran S. in Chennai. We partner directly
                with founders, product teams, and growing businesses to ship fast
                websites, web apps, and measurable growth campaigns.
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact" className="btn btn-primary">
                  Start a conversation
                </Link>
                <Link href="/projects" className="btn btn-outline">
                  See selected work
                </Link>
              </div>
            </div>

            <figure className={styles.portraitFigure}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/about-photo.jpg"
                  alt="Notebook and pen on a sunlit studio desk during project planning"
                  fill
                  sizes="(max-width: 960px) 100vw, 420px"
                  className={styles.coverImg}
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
              <figcaption className={styles.caption}>
                Vibecods studio notes · Chennai, IN
              </figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.bandAlt}>
          <div className={`container ${styles.storyGrid}`}>
            <div className={styles.prose}>
              <span className="eyebrow">Origin</span>
              <h2 className={styles.sectionHeading}>
                Why we started <em>Vibecods</em>.
              </h2>
              <p>
                Vibecods grew out of a simple frustration: too many businesses
                were sold slow, template-heavy websites with little visibility
                into how the code was structured or who was actually building it.
              </p>
              <p>
                We work <strong>end-to-end</strong> — from interface typography
                and responsive layout systems to API routes, databases, SEO
                architecture, and analytics setup. Using modern AI tooling
                deliberately cuts boilerplate so we can spend more time on
                product decisions, performance, and maintainability.
              </p>
              <p>
                We intentionally take on a focused number of engagements at a
                time so every project gets direct attention, honest scoping, and
                a handoff your team can live with long after launch.
              </p>
            </div>

            <aside className={styles.factsCard} aria-label="Studio facts">
              <span className={styles.factsTitle}>Studio Facts</span>
              <dl className={styles.factsList}>
                <div className={styles.factRow}>
                  <dt>Founder</dt>
                  <dd>Sukumaran S.</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Based In</dt>
                  <dd>Chennai, Tamil Nadu, IN</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Core Focus</dt>
                  <dd>Web Apps, E-Commerce, SEO &amp; Growth</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Working Style</dt>
                  <dd>Direct, scoped weekly iterations</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Availability</dt>
                  <dd>Taking new client projects</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className="eyebrow">How we work</span>
                <h2 className={styles.sectionHeading} style={{ marginBlockStart: "0.75rem" }}>
                  Four guiding <em>principles</em>.
                </h2>
              </div>
              <p className={styles.sectionSub}>
                The habits that keep codebases readable, timelines predictable,
                and launches calm.
              </p>
            </div>

            <div className={styles.grid2}>
              {PRINCIPLES.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIdx}>{item.index}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.bandAlt}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className="eyebrow">Disciplines</span>
                <h2 className={styles.sectionHeading} style={{ marginBlockStart: "0.75rem" }}>
                  Where we <em>focus</em>.
                </h2>
              </div>
              <Link href="/services" className={styles.subtleLink}>
                View all services →
              </Link>
            </div>

            <div className={styles.grid3}>
              {DISCIPLINES.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIdx}>{item.index}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                  <Link href={item.href} className={styles.cardLink}>
                    {item.cta} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Want to build something <em>thoughtfully</em>?
              </h2>
              <p className={styles.sectionSub}>
                Share a short note about your goals and timeline — we reply
                within a day.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get a free consultation
              </Link>
              <Link href="/process" className="btn btn-ghost">
                Read how we work
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
