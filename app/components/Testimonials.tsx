'use client';

import { useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

const STEPS = [
  {
    index: '01',
    title: 'A short conversation',
    desc: "Tell us what you're building, who it's for, and what's worth doing first. A paragraph is plenty — we'll ask the rest.",
  },
  {
    index: '02',
    title: 'A written brief',
    desc: "We send a short document: what we'll ship, what we won't, how long it should take, and what it costs. No surprises later.",
  },
  {
    index: '03',
    title: 'Weekly cycles',
    desc: "We work in week-long iterations with a shared staging link and a short written update. You see progress, not status meetings.",
  },
  {
    index: '04',
    title: 'Handoff you can live with',
    desc: "A readable codebase, a short walkthrough, and two weeks of follow-up fixes included. Nothing is a black box.",
  },
];

export default function Testimonials() {
  const diagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = diagRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = 'true';
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className={`section ${styles.process}`}
      id="testimonials"
      aria-label="Process"
    >
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Process</span>
          <div className={styles.headerRow}>
            <h2 className={styles.title}>
              How a project <em>unfolds.</em>
            </h2>
            <p className={styles.subtitle}>
              Four steps. Clear scope, weekly progress, clean handoff.
            </p>
          </div>
        </div>

        <div className={styles.diagram} ref={diagRef}>
          <div className={styles.track} aria-hidden="true">
            <div className={styles.trackFill} />
          </div>

          {STEPS.map(({ index, title, desc }, i) => (
            <div
              key={index}
              className={styles.node}
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className={styles.dot}>
                <span className={styles.dotCore} />
              </div>
              <div className={styles.card}>
                <span className={styles.cardNum}>{index}</span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.foot}>
          <p className={styles.footNote}>
            Small, well-made things take longer than they look. We&rsquo;d
            rather quote honestly and spend the time it takes than ship
            something we&rsquo;d be embarrassed to open in a year.
          </p>
          <a href="#contact" className={`btn btn-primary ${styles.footCta}`}>
            Start a project
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
