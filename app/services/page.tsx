import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SERVICES } from "@/lib/data";
import styles from "../components/DedicatedPage.module.css";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack web development, e-commerce, UI/UX design, digital marketing, SEO optimization, API development, and maintenance services in Chennai.",
  alternates: { canonical: `${BASE_URL}/services` },
  openGraph: {
    title: "Services | Vibecods",
    description:
      "Full-stack web development, e-commerce, UI/UX design, digital marketing, SEO, APIs, and ongoing maintenance built end-to-end.",
    url: `${BASE_URL}/services`,
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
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
              <li aria-current="page">Services</li>
            </ol>
          </div>
        </nav>

        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroCopy}>
              <span className="eyebrow">Services / Catalogue</span>
              <h1 className={styles.title}>
                Everything built <em>end-to-end</em>, in-house.
              </h1>
              <p className={styles.lead}>
                Seven focused disciplines covering product engineering, design
                systems, e-commerce, organic search, paid acquisition, backend
                APIs, and ongoing site care.
              </p>
              <div className={styles.chipRow} role="navigation" aria-label="Jump to service">
                {SERVICES.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className={styles.chipLink}
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="container">
            <div className={styles.catalogueList}>
              {SERVICES.map((service, idx) => (
                <article
                  key={service.id}
                  id={service.id}
                  className={styles.serviceRow}
                >
                  <div className={styles.serviceVisual}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 960px) 100vw, 460px"
                      className={styles.coverImg}
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className={styles.serviceBody}>
                    <div className={styles.serviceMeta}>
                      <span className={styles.cardIdx}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {service.tagline && (
                        <span className={styles.serviceTagline}>
                          {service.tagline}
                        </span>
                      )}
                    </div>

                    <h2 className={styles.sectionHeading}>{service.title}</h2>
                    <p className={styles.cardDesc}>{service.desc}</p>

                    {service.stats && service.stats.length > 0 && (
                      <div className={styles.statStrip}>
                        {service.stats.map((stat) => (
                          <div key={stat.label} className={styles.statItem}>
                            <span className={styles.statValue}>{stat.value}</span>
                            <span className={styles.statLabel}>{stat.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className={styles.tagList} role="list">
                      {service.features.map((feat) => (
                        <li key={feat} className={styles.tag}>
                          {feat}
                        </li>
                      ))}
                    </ul>

                    <div className={styles.actionRow}>
                      <Link
                        href={`/services/${service.id}`}
                        className="btn btn-primary"
                      >
                        Explore {service.title} →
                      </Link>
                      <Link href="/contact" className={styles.subtleLink}>
                        Request scope
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand}>
          <div className={`container ${styles.ctaInner}`}>
            <div className={styles.ctaCopy}>
              <h2 className={styles.ctaHeading}>
                Not sure which service <em>fits best</em>?
              </h2>
              <p className={styles.sectionSub}>
                Tell us what you want to launch or improve, and we will map out
                a clear scope before any commitment.
              </p>
            </div>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                Get a free consultation
              </Link>
              <Link href="/process" className="btn btn-ghost">
                See our process
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
