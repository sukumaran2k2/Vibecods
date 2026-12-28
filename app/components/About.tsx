import styles from "./About.module.css";

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft over ceremony",
    desc: "I spend my time on the details users actually feel — typography, motion, state — not on process theatre or status meetings.",
  },
  {
    index: "02",
    title: "Small scope, finished well",
    desc: "I'd rather ship one careful thing than three half‑done ones. Engagements are scoped tight so they actually land.",
  },
  {
    index: "03",
    title: "Modern, boring defaults",
    desc: "Next.js, TypeScript, and the React ecosystem. Deployed to the edge, instrumented when it matters. No speculative architecture.",
  },
  {
    index: "04",
    title: "Written to be read",
    desc: "The codebase is part of the product. You get a repository your future engineers will open without quietly resenting the person who wrote it.",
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
        <div className={styles.header}>
          <span className="eyebrow">About / Studio of one</span>
          <h2 className={styles.title}>
            An independent full‑stack practice with a preference for
            <em> considered, long‑lived software.</em>
          </h2>
        </div>

        <div className={styles.grid}>
          <aside className={styles.left}>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.cardLabel}>Index</span>
                <span className={styles.cardMeta}>MMXXVI</span>
              </div>

              <dl className={styles.facts}>
                <div className={styles.fact}>
                  <dt>Name</dt>
                  <dd>Sukumaran S.</dd>
                </div>
                <div className={styles.fact}>
                  <dt>Discipline</dt>
                  <dd>Full‑stack web development</dd>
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
                  <dd>Taking new client projects</dd>
                </div>
              </dl>

              <div className={styles.cardFoot}>
                <a href="#contact" className={styles.cardLink}>
                  Start a project &rarr;
                </a>
              </div>
            </div>
          </aside>

          <div className={styles.right}>
            <figure className={styles.plate}>
              <div className={styles.plateImage} role="img" aria-label="A hand writing notes in a notebook by a plant and warm window light" />
              <figcaption className={styles.plateCaption}>
                <span className={styles.plateMark}>Fig. 01</span>
                <span>Every project begins on paper, before a single file is opened.</span>
              </figcaption>
            </figure>

            <p className={styles.lede}>
              I started building for the web because I liked the idea of making
              small, well‑made things that stay on the internet for years. This
              site is where I take on client projects that share that bias.
            </p>
            <p className={styles.body}>
              Below is a selection of recent work. I partner with founders,
              agencies, and in‑house teams on marketing sites, product UIs, and
              full‑stack web apps — short, focused engagements where craft is
              the point, not the afterthought.
            </p>

            <div className={styles.principles}>
              {PRINCIPLES.map(({ index, title, desc }) => (
                <div key={index} className={styles.principle}>
                  <span className={styles.principleIdx}>{index}</span>
                  <div>
                    <h3 className={styles.principleTitle}>{title}</h3>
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
