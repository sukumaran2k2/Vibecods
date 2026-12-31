import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How a project unfolds at Vibecods — discovery, written brief, weekly staging cycles, launch, and clean handoff.",
  alternates: { canonical: `${BASE_URL}/process` },
  openGraph: {
    title: "Process | Vibecods",
    description:
      "How a project unfolds at Vibecods — discovery, written brief, weekly staging cycles, launch, and clean handoff.",
    url: `${BASE_URL}/process`,
  },
};

const STAGES = [
  {
    index: "01",
    title: "A short conversation",
    rhythm: "Day 1 · 30-minute call or email",
    desc: "Tell us what you are building, who it serves, and what matters most first. A clear paragraph is plenty — we will ask focused follow-up questions about goals, existing tech, timeline, and constraints.",
    deliverables: [
      "Goal and audience alignment",
      "Technical & SEO constraint review",
      "Honest go / no-go recommendation",
    ],
  },
  {
    index: "02",
    title: "A written brief & architecture",
    rhythm: "Week 1 · Scope approved before code",
    desc: "We turn the conversation into a crisp document covering exact deliverables, what is out of scope, database/API structure, timeline, and cost. No hidden extras or vague estimates later.",
    deliverables: [
      "Itemized scope & milestone schedule",
      "Page structure, schema & API plan",
      "Fixed quote with zero surprise fees",
    ],
  },
  {
    index: "03",
    title: "Weekly staging cycles",
    rhythm: "Build phase · Live link every week",
    desc: "We build in week-long iterations with a live staging URL and a concise written update. You review working software in your browser instead of waiting weeks for slide decks or status calls.",
    deliverables: [
      "Shared staging deployment from week one",
      "Short written progress & decision notes",
      "Continuous linting, type checks & QA",
    ],
  },
  {
    index: "04",
    title: "Launch & clean handoff",
    rhythm: "Final week + 2 weeks support",
    desc: "We ship to production with DNS, SSL, monitoring, and analytics configured, walk you through the codebase, and include two weeks of follow-up fixes so nothing feels like a black box.",
    deliverables: [
      "Zero-downtime production launch",
      "Full codebase ownership & walkthrough",
      "Two weeks of post-launch bug fixes",
    ],
  },
];

const GUARANTEES = [
  {
    index: "01",
    title: "Direct communication",
    desc: "You talk directly to the person architecting and writing your site — no account manager telephone game.",
  },
  {
    index: "02",
    title: "Visible weekly progress",
    desc: "Every cycle ends with something real you can click through on desktop and mobile before approving the next step.",
  },
  {
    index: "03",
    title: "Readable ownership",
    desc: "When the project wraps, you keep the full repository, docs, and deployment access with no ongoing lock-in.",
  },
];

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "A marketing website typically takes 3–5 weeks. A web app with authentication, dashboards, and APIs takes 6–12 weeks. Larger multi-role platforms take 12–20 weeks.",
  },
  {
    q: "Can you work with an existing website or codebase?",
    a: "Yes. We start with a quick audit of your current repository, performance, and SEO health before recommending targeted fixes or a phased rebuild.",
  },
  {
    q: "How often will we communicate?",
    a: "Written weekly updates accompany every staging build, plus quick async messages whenever a decision needs your input. Calls are used when they save time, not out of habit.",
  },
  {
    q: "What happens after the site launches?",
    a: "Two weeks of post-launch bug fixes and tuning are included in every build. After that, you can continue on a monthly maintenance plan or manage the codebase independently.",
  },
  {
    q: "Do I own all the code, designs, and assets?",
    a: "Yes — everything we create for your project is handed over cleanly with full ownership and standard open-source tooling.",
  },
];

export default function ProcessPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Process", item: `${BASE_URL}/process` },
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
              <li aria-current="page">Process</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroCopy}>
              <span className="eyebrow">Process / Methodology</span>
              <h1 className={styles.title}>
                How a project <em>unfolds</em>.
              </h1>
              <p className={styles.lead}>
                Four predictable stages built around clear scope, weekly staging
                links, honest estimates, and a handoff your team can maintain.
              </p>
              <div className={styles.heroMeta}>
                <span>04 stages</span>
                <span>·</span>
                <span>Weekly staging URL</span>
                <span>·</span>
                <span>2 wk post-launch support</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <ol className={styles.stageList}>
              {STAGES.map((stage) => (
                <li key={stage.index} className={styles.stageCard}>
                  <span className={styles.stageNum}>{stage.index}</span>

                  <div className={styles.stageMain}>
                    <span className={styles.stageRhythm}>{stage.rhythm}</span>
                    <h2 className={styles.sectionHeading}>{stage.title}</h2>
                    <p className={styles.cardDesc}>{stage.desc}</p>
                  </div>

                  <div className={styles.deliverables}>
                    <span className={styles.deliverableLabel}>Deliverables</span>
                    <ul className={styles.deliverableList}>
                      {stage.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.bandAlt}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className="eyebrow">Working rhythm</span>
                <h2 className={styles.sectionHeading} style={{ marginBlockStart: "0.75rem" }}>
                  What stays <em>consistent</em>.
                </h2>
              </div>
            </div>

            <div className={styles.grid3}>
              {GUARANTEES.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIdx}>{item.index}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className="eyebrow">FAQ</span>
                <h2 className={styles.sectionHeading} style={{ marginBlockStart: "0.75rem" }}>
                  Common <em>questions</em>.
                </h2>
              </div>
            </div>

            <div className={styles.faqList}>
              {FAQS.map((faq) => (
                <details key={faq.q} className={styles.faqItem}>
                  <summary>{faq.q}</summary>
                  <p className={styles.faqAnswer}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Ready to start <em>step 01</em>?
              </h2>
              <p className={styles.sectionSub}>
                Send a short paragraph about your project and we will reply with
                honest next steps within a day.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Start a project
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                View case studies
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
