import styles from './Testimonials.module.css';

/* Process section. Four-step working-together outline.
 * Kept under #testimonials so anchor links don't break. */

const STEPS = [
  {
    index: '01',
    title: 'A short conversation',
    desc: "Tell me what you're building, who it's for, and what's worth doing first. A paragraph is plenty — I'll ask the rest.",
  },
  {
    index: '02',
    title: 'A written‑back brief',
    desc: "I send a short document: what we'll ship, what we won't, how long it should take, and what it costs. No surprises later.",
  },
  {
    index: '03',
    title: 'Weekly cycles',
    desc: "I work in week‑long iterations with a shared staging link and a short written update. You see progress, not status meetings.",
  },
  {
    index: '04',
    title: 'Handoff you can live with',
    desc: "A readable codebase, a short walkthrough, and two weeks of follow‑up fixes included. Nothing is a black box.",
  },
];

export default function Testimonials() {
  return (
    <section
      className={`section ${styles.testimonials}`}
      id="testimonials"
      aria-label="How I work"
    >
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Working together / How it unfolds</span>
          <h2 className={styles.title}>
            A simple way to <em>work together</em>.
          </h2>
        </div>

        <figure className={styles.honestNote}>
          <span className={styles.mark} aria-hidden="true">&ldquo;</span>
          <blockquote className={styles.quote}>
            Small, well‑made things take longer than they look. I'd rather
            quote honestly, scope tightly, and spend the time it takes than
            ship something I'll be embarrassed to open in a year.
          </blockquote>
          <figcaption className={styles.credit}>
            <span className={styles.creditName}>Sukumaran S.</span>
            <span className={styles.creditRole}>
              Full‑stack developer, Chennai
            </span>
          </figcaption>
        </figure>

        <ol className={styles.steps}>
          {STEPS.map(({ index, title, desc }) => (
            <li key={index} className={styles.step}>
              <span className={styles.stepIdx}>{index}</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepDesc}>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
