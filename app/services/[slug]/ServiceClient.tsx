"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./ServiceDetail.module.css";
import AnimateIn from "./AnimateIn";

/* ── Process timeline ── */
function ProcessTimeline({ process, color }: { process: { step: string; title: string; desc: string }[]; color: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={styles.timeline} ref={trackRef}>
      <div className={`${styles.timelineTrack} ${visible ? styles.timelineTrackVisible : ""}`} style={{ "--accent": color } as React.CSSProperties} />
      {process.map((p, i) => (
        <AnimateIn key={i} animation="fade-up" delay={i * 150}>
          <div className={`${styles.timelineStep} ${visible ? styles.timelineStepVisible : ""}`} style={{ transitionDelay: `${300 + i * 200}ms` }}>
            <div className={styles.timelineNode} style={{ borderColor: color }}>
              <span className={styles.timelineNodeDot} style={{ background: color }} />
            </div>
            <div className={styles.timelineCard}>
              <span className={styles.timelineNum} style={{ color }}>{p.step}</span>
              <h4 className={styles.timelineTitle}>{p.title}</h4>
              <p className={styles.timelineDesc}>{p.desc}</p>
            </div>
          </div>
        </AnimateIn>
      ))}
    </div>
  );
}

/* ── FAQ accordion item ── */
function FaqItem({ q, a, color }: { q: string; a: string; color: string }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (bodyRef.current) setHeight(bodyRef.current.scrollHeight);
  }, [a]);

  return (
    <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ""}`}>
      <button className={styles.faqQ} onClick={() => setOpen(!open)} type="button">
        <span>{q}</span>
        <span className={styles.faqIcon} style={{ color }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14" className={styles.faqIconVert} />
            <path d="M5 12h14" />
          </svg>
        </span>
      </button>
      <div className={styles.faqA} style={{ maxHeight: open ? height + 24 : 0 }}>
        <div ref={bodyRef}>
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

export { ProcessTimeline, FaqItem };
