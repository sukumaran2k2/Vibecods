import styles from "./About.module.css";

const STATS = [
  { value: "3+", label: "Years building for the web" },
  { value: "20+", label: "Projects shipped" },
  { value: "100%", label: "Client satisfaction" },
];

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft over ceremony",
    desc: "Details users actually feel — typography, motion, state — not process theatre.",
  },
  {
    index: "02",
    title: "Small scope, finished well",
    desc: "One careful thing shipped beats three half-done ones. Scoped tight so it lands.",
  },
  {
    index: "03",
    title: "Modern, boring defaults",
    desc: "Next.js, TypeScript, React. Deployed to the edge. No speculative architecture.",
  },
  {
    index: "04",
    title: "Written to be read",
    desc: "A repository your future engineers will open without quietly resenting the author.",
  },
];

export default function About() {
  return (
    <section
      className={`section ${styles.about}`}
      id="about"
      aria-label="About"
    >
      <div className="container">
        <div className={styles.top}>
          <div className={styles.topLeft}>
            <span className="eyebrow">About / Studio of one</span>
            <h2 className={styles.title}>
              An independent full-stack practice with a preference for
              <em> considered, long-lived software.</em>
            </h2>
          </div>
          <p className={styles.intro}>
            I started building for the web because I liked the idea of making
            small, well-made things that stay on the internet for years. I
            partner with founders, agencies, and in-house teams on marketing
            sites, product UIs, and full-stack web apps.
          </p>
        </div>

        <div className={styles.stats}>
          {STATS.map(({ value, label }) => (
            <div key={label} className={styles.stat}>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        <div className={styles.band}>
          <div className={styles.bandLeft}>
            <div className={styles.bandHeading}>
              <span className={styles.bandEyebrow}>How I work</span>
              <h3 className={styles.bandTitle}>Principles</h3>
            </div>
            <div className={styles.principles}>
              {PRINCIPLES.map(({ index, title, desc }) => (
                <div key={index} className={styles.principle}>
                  <span className={styles.principleIdx}>{index}</span>
                  <div>
                    <h4 className={styles.principleTitle}>{title}</h4>
                    <p className={styles.principleDesc}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.bandRight}>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Name</dt>
                <dd>Sukumaran S.</dd>
              </div>
              <div className={styles.fact}>
                <dt>Discipline</dt>
                <dd>Full-stack web development</dd>
              </div>
              <div className={styles.fact}>
                <dt>Based</dt>
                <dd>Chennai, India (IST +05:30)</dd>
              </div>
              <div className={styles.fact}>
                <dt>Stack</dt>
                <dd>Next.js · React · TypeScript · Node.js · MongoDB</dd>
              </div>
              <div className={styles.fact}>
                <dt>Serves</dt>
                <dd>Founders, agencies, and product teams worldwide</dd>
              </div>
              <div className={styles.fact}>
                <dt>Status</dt>
                <dd className={styles.statusActive}>
                  <span className={styles.dot} />
                  Taking new client projects
                </dd>
              </div>
            </dl>
            <a href="#contact" className={styles.cta}>
              Start a project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7" /><path d="M8 7h9v9" />
              </svg>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
