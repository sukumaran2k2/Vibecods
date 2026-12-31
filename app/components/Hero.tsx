import HeroScene from './HeroScene';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero" aria-label="Introduction">
      {/* Warm diagonal window sunlight shafts matching the editorial paper aesthetic */}
      <div className={styles.sunlight} aria-hidden="true" />
      {/* Square checked graph-paper grid lines beneath the isometric scene */}
      <div className={styles.checkedGrid} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <div className={styles.mainGrid}>
          <div className={styles.mainCopy}>
            <h1 className={styles.heading}>
              Web Development &amp;<br />
              Digital Marketing Studio<br />
              in <em>Chennai</em>
            </h1>

            <div className={styles.secondary}>
              <p className={styles.lede}>
                Vibecods is a full‑stack web development and digital marketing
                studio based in Chennai. We build websites, web apps, e‑commerce
                stores, and run SEO &amp; growth campaigns — end‑to‑end.
                Currently taking on new client projects.
              </p>

              <div className={styles.ctaGroup}>
                <a href="#projects" className="btn btn-primary btn-lg" id="hero-view-work-btn">
                  See the work
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                  </svg>
                </a>
                <a href="#contact" className="btn btn-ghost btn-lg" id="hero-contact-btn">
                  Get a Free Consultation
                </a>
              </div>
            </div>
          </div>

          <HeroScene />
        </div>

        <div className={styles.currentlyRow}>
          <span className={styles.currentlyLabel}>Currently</span>
          <p className={styles.currentlyText}>
            Available for new client projects · web development, SEO,
            digital marketing, e‑commerce, and UI/UX design · taking a
            small number of engagements at once so each one gets real
            attention.
          </p>
        </div>
      </div>
    </section>
  );
}
