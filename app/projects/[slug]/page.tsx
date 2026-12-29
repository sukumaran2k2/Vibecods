import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { PROJECTS } from "@/lib/data";
import styles from "./ProjectDetail.module.css";
import AnimateIn from "./AnimateIn";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: ProjectPageProps): Promise<Metadata> {
  const params = await props.params;
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.category} Project | Vibecods`,
    description: project.desc,
    alternates: {
      canonical: `${BASE_URL}/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Vibecods Portfolio`,
      description: project.desc,
      url: `${BASE_URL}/projects/${project.slug}`,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectPage(props: ProjectPageProps) {
  const params = await props.params;
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE_URL}/#projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${BASE_URL}/projects/${project.slug}` },
    ],
  };

  return (
    <main className={styles.page}>
      <Navbar />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* ── Breadcrumb nav ── */}
      <nav aria-label="Breadcrumb">
        <div className="container">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/#projects">Projects</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className="container">
          <Link href="/#projects" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Projects
          </Link>

          <div className={styles.topRow}>
            <div className={styles.meta}>
              <span className={styles.category}>{project.category}</span>
              <span className={styles.separator}>&middot;</span>
              <span className={styles.emoji}>{project.emoji}</span>
            </div>
            <div className={styles.techRow}>
              {project.tech.map((t) => (
                <span key={t} className={styles.techTag}>{t}</span>
              ))}
            </div>
          </div>

          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.desc}>{project.desc}</p>
        </div>
      </section>

      {/* ── Hero image ── */}
      {project.image && (
        <AnimateIn className={styles.imageSection} animation="fade-up">
          <div className="container">
            <div className={styles.imageWrap}>
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className={styles.image}
                priority
                sizes="100vw"
              />
            </div>
          </div>
        </AnimateIn>
      )}

      {/* ── About ── */}
      <AnimateIn animation="fade-up">
        <section className={styles.body}>
          <div className="container">
            <div className={styles.bodyGrid}>
              <span className={styles.bodyLabel}>About</span>
              <div className={styles.bodyContent}>
                {project.content.trim().split("\n\n").map((p, i) => (
                  <p key={i}>{p.trim()}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimateIn>

      {/* ── Tech stack detail ── */}
      <AnimateIn animation="fade-up">
        <section className={styles.techSection}>
          <div className="container">
            <div className={styles.bodyGrid}>
              <span className={styles.bodyLabel}>Built with</span>
              <div className={styles.techGrid}>
                {project.tech.map((t, i) => (
                  <AnimateIn key={t} animation="fade-up" delay={i * 80} className={styles.techCard}>
                    <span className={styles.techCardNum}>0{i + 1}</span>
                    <span className={styles.techCardName}>{t}</span>
                  </AnimateIn>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimateIn>

      {/* ── Related projects ── */}
      {otherProjects.length > 0 && (
        <AnimateIn animation="fade-up">
          <section className={styles.relatedSection}>
            <div className="container">
              <div className={styles.bodyGrid}>
                <span className={styles.bodyLabel}>More work</span>
                <div className={styles.relatedGrid}>
                  {otherProjects.map((p) => (
                    <Link key={p.slug} href={`/projects/${p.slug}`} className={styles.relatedCard}>
                      {p.image && (
                        <div className={styles.relatedImage}>
                          <Image src={p.image} alt={p.title} fill className={styles.relatedImg} sizes="300px" />
                        </div>
                      )}
                      <div className={styles.relatedInfo}>
                        <span className={styles.relatedCat}>{p.category}</span>
                        <h4 className={styles.relatedTitle}>{p.title}</h4>
                        <p className={styles.relatedDesc}>{p.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </AnimateIn>
      )}

      {/* ── Actions ── */}
      <section className="container">
        <div className={styles.actions}>
          <a href={project.link} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            View live
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7" /><path d="M8 7h9v9" />
            </svg>
          </a>
          {project.github !== "#" && (
            <a href={project.github} className="btn btn-outline" target="_blank" rel="noopener noreferrer">Source code</a>
          )}
          <Link href="/#contact" className="btn btn-ghost">
            Work with us
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
