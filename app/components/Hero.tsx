import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero" aria-label="Introduction">
      <div className={`container ${styles.content}`}>
        <div className={styles.topRow}>
          <span className={styles.eyebrow}>
            <span className={styles.statusDot} aria-hidden="true" />
            Independent · Full‑stack developer
          </span>
          <span className={styles.meta}>Chennai, IN &nbsp;/&nbsp; Taking new projects</span>
        </div>

        <h1 className={styles.heading}>
          I build the kind of <em>careful</em>,<br />
          well‑made web products<br />
          most teams never get to.
        </h1>

        <div className={styles.secondary}>
          <p className={styles.lede}>
            I'm Sukumaran, an independent full‑stack developer based in Chennai.
            I work end‑to‑end in the Next.js stack — from the typography on the
            page to the API routes and data behind it. Currently taking on new
            client projects: small, well‑scoped, and done properly.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#projects" className="btn btn-primary btn-lg" id="hero-view-work-btn">
              See the work
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost btn-lg" id="hero-contact-btn">
              Start a project
            </a>
          </div>
        </div>

        <div className={styles.currentlyRow}>
          <span className={styles.currentlyLabel}>Currently</span>
          <p className={styles.currentlyText}>
            Available for new client projects in <em>Next.js 16</em> and the
            React ecosystem · building marketing sites, product UIs, and
            full‑stack web apps end‑to‑end · taking a small number of
            engagements at once so each one gets real attention.
          </p>
        </div>
      </div>
    </section>
  );
}
