import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "./ContactForm";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@vibecods.com";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web development, SEO, e-commerce, UI/UX, or digital marketing project with Vibecods in Chennai. Get a free consultation.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact | Vibecods",
    description:
      "Start a web development, SEO, e-commerce, UI/UX, or digital marketing project with Vibecods in Chennai.",
    url: `${BASE_URL}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${BASE_URL}/contact` },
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
              <li aria-current="page">Contact</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroCopy}>
              <span className="eyebrow">Contact / Inquiry</span>
              <h1 className={styles.title}>
                Tell us what you&apos;re <em>building</em>.
              </h1>
              <p className={styles.lead}>
                Short and specific works best. We usually reply within a day
                with honest thoughts on scope, timing, and the simplest path to
                launch.
              </p>
              <div className={styles.heroMeta}>
                <span className={styles.availBadge}>
                  <span className={styles.availDot} aria-hidden="true" />
                  Taking new projects
                </span>
                <span>·</span>
                <span>Chennai, IN · IST</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className={`container ${styles.contactGrid}`}>
            <ContactForm />

            <aside className={styles.contactAside}>
              <figure className={styles.landscapeFigure}>
                <div className={styles.landscapeFrame}>
                  <Image
                    src="/contact-photo.jpg"
                    alt="Bundled letters, fountain pen, and inkwell on a desk"
                    fill
                    sizes="(max-width: 960px) 100vw, 420px"
                    className={styles.coverImg}
                    fetchPriority="high"
                    loading="eager"
                  />
                </div>
                <figcaption className={styles.caption}>
                  Direct studio correspondence · Replies within 24 hours
                </figcaption>
              </figure>

              <div className={styles.factsCard}>
                <span className={styles.factsTitle}>Direct Channels</span>
                <ul className={styles.channelList} role="list">
                  <li className={styles.channelItem}>
                    <span className={styles.channelLabel}>Email</span>
                    <a href={`mailto:${CONTACT_EMAIL}`} className={styles.channelLink}>
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                  <li className={styles.channelItem}>
                    <span className={styles.channelLabel}>GitHub</span>
                    <a
                      href="https://github.com/sukumaran2k2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.channelLink}
                    >
                      sukumaran2k2 ↗
                    </a>
                  </li>
                  <li className={styles.channelItem}>
                    <span className={styles.channelLabel}>Telegram</span>
                    <a
                      href="https://t.me/webifydev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.channelLink}
                    >
                      @webifydev ↗
                    </a>
                  </li>
                  <li className={styles.channelItem}>
                    <span className={styles.channelLabel}>Location</span>
                    <span className={styles.channelLink}>Chennai, IN</span>
                  </li>
                </ul>
              </div>

              <div className={styles.factsCard}>
                <span className={styles.factsTitle}>Helpful to Include</span>
                <ul className={styles.deliverableList}>
                  <li>What you are launching or fixing</li>
                  <li>Ideal launch window or deadline</li>
                  <li>Any live URL, Figma link, or references</li>
                  <li>Approximate budget range</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Prefer to explore <em>first</em>?
              </h2>
              <p className={styles.sectionSub}>
                Browse our service catalogue, recent builds, or working process.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/services" className="btn btn-outline">
                Services
              </Link>
              <Link href="/projects" className="btn btn-outline">
                Work
              </Link>
              <Link href="/process" className="btn btn-outline">
                Process
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
