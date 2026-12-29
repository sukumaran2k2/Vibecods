import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import { SERVICES } from "@/lib/data";
import styles from "./ServiceDetail.module.css";
import AnimateIn from "./AnimateIn";
import { ProcessTimeline, FaqItem } from "./ServiceClient";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: ServicePageProps): Promise<Metadata> {
  const params = await props.params;
  const service = SERVICES.find((s) => s.id === params.slug);
  if (!service) return {};
  return { title: `${service.title} — Vibecods`, description: service.desc };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export default async function ServicePage(props: ServicePageProps) {
  const params = await props.params;
  const service = SERVICES.find((item) => item.id === params.slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const idx = SERVICES.findIndex((s) => s.id === service.id);
  let sectionNum = 0;

  return (
    <main className={styles.page}>
      <Navbar />

      {/* ══════ 1. CINEMATIC HERO ══════ */}
      <section className={styles.hero}>
        {service.image && (
          <div className={styles.heroBg}>
            <Image src={service.image} alt="" fill className={styles.heroBgImg} priority sizes="100vw" unoptimized />
            <div className={styles.heroBgOverlay} />
          </div>
        )}

        <div className={`container ${styles.heroInner}`}>
          <Link href="/#services" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            Services
          </Link>

          <div className={styles.heroContent}>
            <AnimateIn animation="blur-in" duration={900}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} style={{ background: service.color }} />
                {service.icon} {service.title}
              </span>
            </AnimateIn>

            <AnimateIn animation="slide-up" delay={120} duration={900}>
              <h1 className={styles.title}>{service.title}</h1>
            </AnimateIn>

            {service.tagline && (
              <AnimateIn animation="fade-up" delay={220}>
                <p className={styles.tagline}>{service.tagline}</p>
              </AnimateIn>
            )}

            <AnimateIn animation="fade-up" delay={320}>
              <p className={styles.desc}>{service.desc}</p>
            </AnimateIn>

            <AnimateIn animation="fade-up" delay={440}>
              <div className={styles.ctaGroup}>
                <Link href="/#contact" className={styles.ctaPrimary}>
                  Start a project
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
                </Link>
                <Link href="/#contact" className={styles.ctaOutline}>Get in touch</Link>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn animation="fade-in" delay={300} className={styles.heroNum}>
            <span>0{idx + 1}</span>
            <span className={styles.heroNumSlash}>/</span>
            <span>0{SERVICES.length}</span>
          </AnimateIn>
        </div>
      </section>

      {/* ══════ 2. STATS BAR ══════ */}
      {service.stats && service.stats.length > 0 && (
        <section className={styles.statsBar}>
          <div className="container">
            <div className={styles.statsGrid}>
              {service.stats.map((s, i) => (
                <AnimateIn key={i} animation="fade-up" delay={i * 100}>
                  <div className={styles.statItem}>
                    <span className={styles.statValue} style={{ color: service.color }}>{s.value}</span>
                    <span className={styles.statLabel}>{s.label}</span>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════ 3. CONTENT — What you get ══════ */}
      <section className={styles.section}>
        <div className="container">
          <AnimateIn animation="fade-up">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
              <h2 className={styles.sectionTitle}>What you get</h2>
            </div>
          </AnimateIn>

          <div className={styles.contentGrid}>
            <AnimateIn animation="fade-up" delay={100} className={styles.contentMain}>
              {service.content.trim().split("\n\n").map((p, i) => (
                <p key={i} className={styles.paragraph}>{p.trim()}</p>
              ))}
            </AnimateIn>
            <div className={styles.contentSide}>
              <AnimateIn animation="fade-left" delay={200}>
                <div className={styles.sideCard}>
                  <span className={styles.sideCardLabel}>Includes</span>
                  {service.features.map((f) => (
                    <div key={f} className={styles.sideCardItem}>
                      <span className={styles.sideCardDot} style={{ background: service.color }} />
                      {f}
                    </div>
                  ))}
                </div>
              </AnimateIn>

              {service.tools && (
                <AnimateIn animation="fade-left" delay={350}>
                  <div className={styles.sideCard} style={{ marginTop: "1.25rem" }}>
                    <span className={styles.sideCardLabel}>Tools we use</span>
                    <div className={styles.toolsGrid}>
                      {service.tools.map((t) => (
                        <span key={t} className={styles.toolPill}>{t}</span>
                      ))}
                    </div>
                  </div>
                </AnimateIn>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ 4. HIGHLIGHTS — Bento grid ══════ */}
      {service.highlights && service.highlights.length > 0 && (
        <section className={styles.bentoSection}>
          <div className="container">
            <AnimateIn animation="fade-up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
                <h2 className={styles.sectionTitle}>Key deliverables</h2>
              </div>
            </AnimateIn>

            <div className={styles.bentoGrid}>
              {service.highlights.map((h, i) => (
                <AnimateIn key={i} animation="scale-in" delay={i * 100} className={`${styles.bentoCard} ${i === 0 ? styles.bentoLarge : ""}`}>
                  <div className={styles.bentoCardInner}>
                    <span className={styles.bentoNum} style={{ color: service.color }}>0{i + 1}</span>
                    <h3 className={styles.bentoTitle}>{h.title}</h3>
                    <p className={styles.bentoDesc}>{h.desc}</p>
                    <div className={styles.bentoGlow} style={{ background: service.color }} />
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════ 5. WHY US ══════ */}
      {service.whyUs && service.whyUs.length > 0 && (
        <section className={styles.whySection}>
          <div className="container">
            <AnimateIn animation="fade-up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
                <h2 className={styles.sectionTitle}>Why work with us</h2>
              </div>
            </AnimateIn>

            <div className={styles.whyGrid}>
              {service.whyUs.map((item, i) => (
                <AnimateIn key={i} animation="fade-up" delay={i * 120}>
                  <div className={styles.whyCard}>
                    <div className={styles.whyCardIcon} style={{ background: service.color }}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className={styles.whyCardTitle}>{item.title}</h3>
                    <p className={styles.whyCardDesc}>{item.desc}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════ 6. PROCESS — Timeline ══════ */}
      {service.process && (
        <section className={styles.processSection}>
          <div className="container">
            <AnimateIn animation="fade-up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
                <h2 className={styles.sectionTitle}>How we work</h2>
              </div>
            </AnimateIn>

            <ProcessTimeline process={service.process} color={service.color} />
          </div>
        </section>
      )}

      {/* ══════ 7. FAQ — Accordion ══════ */}
      {service.faq && service.faq.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <AnimateIn animation="fade-up">
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
                <h2 className={styles.sectionTitle}>Common questions</h2>
              </div>
            </AnimateIn>

            <div className={styles.faqList}>
              {service.faq.map((item, i) => (
                <AnimateIn key={i} animation="fade-up" delay={i * 80}>
                  <FaqItem q={item.q} a={item.a} color={service.color} />
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════ 8. RELATED SERVICES ══════ */}
      <section className={styles.relatedSection}>
        <div className="container">
          <AnimateIn animation="fade-up">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum} style={{ color: service.color }}>0{++sectionNum}</span>
              <h2 className={styles.sectionTitle}>Also explore</h2>
            </div>
          </AnimateIn>

          <div className={styles.relatedGrid}>
            {otherServices.map((s, i) => (
              <AnimateIn key={s.id} animation="fade-up" delay={i * 100}>
                <Link href={`/services/${s.id}`} className={styles.relatedCard}>
                  {s.image && (
                    <div className={styles.relatedImg}>
                      <Image src={s.image} alt={s.title} fill sizes="400px" style={{ objectFit: "cover" }} unoptimized />
                    </div>
                  )}
                  <div className={styles.relatedBody}>
                    <span className={styles.relatedIcon} style={{ color: s.color }}>{s.icon}</span>
                    <h4 className={styles.relatedTitle}>{s.title}</h4>
                    <p className={styles.relatedDesc}>{s.desc}</p>
                  </div>
                  <svg className={styles.relatedArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ 9. BOTTOM CTA ══════ */}
      <section className={styles.ctaBand}>
        <div className="container">
          <AnimateIn animation="slide-up">
            <div className={styles.ctaBandInner}>
              <h2 className={styles.ctaBandTitle}>
                Ready to start<br />your <em>{service.title.toLowerCase()}</em> project?
              </h2>
              <Link href="/#contact" className={styles.ctaBandBtn}>
                Let&rsquo;s talk
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </main>
  );
}
