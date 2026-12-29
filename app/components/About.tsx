import styles from "./About.module.css";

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
            <span className="eyebrow">About / Vibecods</span>
            <h2 className={styles.title}>
              A full‑stack web studio with a preference for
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

        </div>
      </div>
    </section>
  );
}
