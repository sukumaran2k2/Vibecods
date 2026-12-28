import styles from './Skills.module.css';

const CAPABILITIES = [
  {
    label: 'Frontend',
    note: 'Interfaces & interaction',
    items: [
      'React',
      'Next.js (App Router)',
      'TypeScript',
      'CSS Modules & Tailwind',
      'Framer Motion',
      'Responsive & accessible layouts',
    ],
  },
  {
    label: 'Backend',
    note: 'APIs & data',
    items: [
      'Node.js',
      'Next.js API routes',
      'REST APIs',
      'MongoDB',
      'Authentication & sessions',
      'Email with nodemailer',
    ],
  },
  {
    label: 'Design & craft',
    note: 'How it looks',
    items: [
      'Figma',
      'Typography systems',
      'Design tokens',
      'Motion & micro‑interaction',
      'SEO & Core Web Vitals',
    ],
  },
  {
    label: 'Ship & operate',
    note: 'Deploy, monitor, iterate',
    items: [
      'Git & GitHub',
      'Vercel',
      'CI/CD basics',
      'Environment & secrets',
      'npm / pnpm',
    ],
  },
];

export default function Skills() {
  return (
    <section
      className={`section ${styles.skills}`}
      id="skills"
      aria-label="Capabilities"
    >
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Toolkit / Index</span>
          <h2 className={styles.title}>
            What I <em>reach for</em>.
          </h2>
          <p className={styles.sub}>
            The materials that show up in most of my work. I keep the stack
            deliberately small — a few things done well tends to beat many
            things done approximately.
          </p>
        </div>

        <div className={styles.grid}>
          {CAPABILITIES.map(({ label, note, items }, idx) => (
            <div
              key={label}
              className={styles.card}
              style={{ ["--i" as string]: idx }}
            >
              <span className={styles.cardNum}>0{idx + 1}</span>
              <div className={styles.cardContent}>
                <div className={styles.cardTop}>
                  <h3 className={styles.cardLabel}>{label}</h3>
                  <span className={styles.cardNote}>{note}</span>
                </div>
                <div className={styles.cardRule} />
                <ul className={styles.pills}>
                  {items.map((item) => (
                    <li key={item} className={styles.pill}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <footer className={styles.coda}>
          <p>
            Also comfortable with: <span className={styles.codaInline}>Redux · Context + reducers · Server Components · route handlers · schema design · Markdown/MDX content pipelines</span>
          </p>
        </footer>
      </div>
    </section>
  );
}
