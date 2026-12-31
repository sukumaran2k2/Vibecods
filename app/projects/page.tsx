import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectsDirectory from "./ProjectsDirectory";
import { PROJECTS } from "@/lib/data";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected web development, e-commerce, and full-stack case studies built by Vibecods in Chennai.",
  alternates: { canonical: `${BASE_URL}/projects` },
  openGraph: {
    title: "Work | Vibecods",
    description:
      "Selected web development, e-commerce, and full-stack case studies built by Vibecods in Chennai.",
    url: `${BASE_URL}/projects`,
  },
};

export default function ProjectsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${BASE_URL}/projects` },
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
              <li aria-current="page">Work</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroCopy}>
              <span className="eyebrow">Work / Archive</span>
              <h1 className={styles.title}>
                Selected <em>builds</em> &amp; case studies.
              </h1>
              <p className={styles.lead}>
                A focused archive of storefronts and web applications shipped
                with clean state architecture, responsive layouts, and fast
                rendering.
              </p>
              <div className={styles.heroMeta}>
                <span>{String(PROJECTS.length).padStart(2, "0")} published builds</span>
                <span>·</span>
                <span>E-Commerce &amp; Web Apps</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <ProjectsDirectory />
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Have a build worth <em>doing properly</em>?
              </h2>
              <p className={styles.sectionSub}>
                More in-progress work and walkthroughs are available on request.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Start a project
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Explore services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
