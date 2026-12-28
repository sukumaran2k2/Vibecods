import Link from "next/link";
import styles from "./Services.module.css";
import { SERVICES } from "@/lib/data";

/* A small stroke-icon set — intentionally thin, uniform, no color */
const Icons: Record<string, React.ReactNode> = {
  "digital-marketing": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 15v-4a1 1 0 0 1 1-1h3l5-4v14l-5-4H4a1 1 0 0 1-1-1z"/>
      <path d="M16 8a4 4 0 0 1 0 8"/>
      <path d="M19 5a8 8 0 0 1 0 14"/>
    </svg>
  ),
  "web-dev": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
      <line x1="13" y1="4" x2="11" y2="20"/>
    </svg>
  ),
  "ui-ux": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 3a9 9 0 0 1 0 18"/>
      <path d="M3 12h18"/>
    </svg>
  ),
  ecommerce: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3h2l2.5 13h11L21 7H6"/>
      <circle cx="9" cy="20" r="1.3"/>
      <circle cx="17" cy="20" r="1.3"/>
    </svg>
  ),
  seo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"/>
      <line x1="21" y1="21" x2="16" y2="16"/>
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v6"/>
      <path d="M12 16v6"/>
      <circle cx="12" cy="12" r="4"/>
      <path d="M4.5 4.5l3 3"/>
      <path d="M16.5 16.5l3 3"/>
      <path d="M4.5 19.5l3-3"/>
      <path d="M16.5 7.5l3-3"/>
    </svg>
  ),
  maintenance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z"/>
    </svg>
  ),
};

export default function Services() {
  return (
    <section
      className={`section ${styles.services}`}
      id="services"
      aria-label="Services"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={`eyebrow ${styles.eyebrow}`}>Services / Where I can help</span>
            <h2 className={styles.title}>
              What I'm set up to <em>work on</em>.
            </h2>
          </div>
            <p className={styles.headerText}>
              I take a small number of engagements at a time so each one gets
              real attention. Below is the kind of work I'm set up for —
              Next.js end‑to‑end, built to last.
            </p>
        </div>

        <ol className={styles.list}>
          {SERVICES.map(({ id, title, desc, features }, i) => (
            <li key={id} className={styles.row} style={{ ["--i" as string]: i }}>
              <Link
                href={`/services/${id}`}
                id={`service-${id}`}
                className={styles.rowLink}
                aria-label={`View details for ${title}`}
              >
                <span className={styles.rowIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className={styles.rowIcon} aria-hidden="true">
                  {Icons[id] ?? Icons["web-dev"]}
                </span>

                <span className={styles.rowBody}>
                  <span className={styles.rowTitle}>{title}</span>
                  <span className={styles.rowDesc}>{desc}</span>
                </span>

                <span className={styles.rowFeatures} aria-hidden="true">
                  {features.slice(0, 3).map((f) => (
                    <span key={f} className={styles.featureTag}>{f}</span>
                  ))}
                </span>

                <span className={styles.rowArrow} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7"/>
                    <path d="M8 7h9v9"/>
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
