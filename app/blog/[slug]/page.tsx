import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { BLOG_POSTS } from "@/lib/data";
import styles from "./BlogDetail.module.css";
import AnimateIn from "./AnimateIn";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: BlogPageProps): Promise<Metadata> {
  const params = await props.params;
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Vibecods`,
    description: post.excerpt,
    alternates: {
      canonical: `${BASE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} — Vibecods`,
      description: post.excerpt,
      url: `${BASE_URL}/blog/${post.slug}`,
      type: "article",
      images: post.image ? [{ url: post.image }] : undefined,
    },
    authors: [{ name: "Sukumaran S." }],
  };
}

export default async function BlogPage(props: BlogPageProps) {
  const params = await props.params;
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);
  const paragraphs = post.content.trim().split("\n\n").map((p) => p.trim()).filter(Boolean);
  const midPoint = Math.ceil(paragraphs.length / 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image || undefined,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Sukumaran S.",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Vibecods",
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/vibecods-logo.png` },
    },
    mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${BASE_URL}/blog/${post.slug}` },
    ],
  };

  return (
    <main className={styles.page}>
      <Navbar />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* ── Breadcrumb nav ── */}
      <nav aria-label="Breadcrumb">
        <div className="container">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        {post.image && (
          <div className={styles.heroBg}>
            <Image src={post.image} alt={post.title} fill className={styles.heroBgImg} priority sizes="100vw" unoptimized />
            <div className={styles.heroBgOverlay} />
          </div>
        )}

        <div className={`container ${styles.heroInner}`}>
          <Link href="/blog" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            Blog
          </Link>

          <AnimateIn animation="blur-in" duration={900}>
            <div className={styles.heroMeta}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.heroTag}>{tag}</span>
              ))}
              <span className={styles.heroDot} />
              <span>{post.date}</span>
              <span className={styles.heroDot} />
              <span>{post.readTime}</span>
            </div>
          </AnimateIn>

          <AnimateIn animation="slide-up" delay={120} duration={900}>
            <h1 className={styles.title}>{post.title}</h1>
          </AnimateIn>

          <AnimateIn animation="fade-up" delay={280}>
            <p className={styles.excerpt}>{post.excerpt}</p>
          </AnimateIn>
        </div>
      </section>

      {/* ── Article content ── */}
      <article className={styles.article}>
        <div className="container">
          <div className={styles.articleGrid}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <AnimateIn animation="fade-left" delay={100}>
                <div className={styles.sidebarSticky}>
                  <div className={styles.sidebarBlock}>
                    <span className={styles.sidebarLabel}>Published</span>
                    <span className={styles.sidebarValue}>{post.date}</span>
                  </div>
                  <div className={styles.sidebarBlock}>
                    <span className={styles.sidebarLabel}>Read time</span>
                    <span className={styles.sidebarValue}>{post.readTime}</span>
                  </div>
                  <div className={styles.sidebarBlock}>
                    <span className={styles.sidebarLabel}>Topics</span>
                    <div className={styles.sidebarTags}>
                      {post.tags.map((tag) => (
                        <span key={tag} className={styles.sidebarTag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            </aside>

            {/* Content */}
            <div className={styles.content}>
              <AnimateIn animation="fade-up" delay={100}>
                <div className={styles.prose}>
                  {paragraphs.slice(0, midPoint).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </AnimateIn>

              {/* Pull quote */}
              {paragraphs.length > 2 && (
                <AnimateIn animation="fade-up" delay={200}>
                  <blockquote className={styles.pullQuote}>
                    <p>{paragraphs[0].slice(0, 120)}…</p>
                  </blockquote>
                </AnimateIn>
              )}

              <AnimateIn animation="fade-up" delay={150}>
                <div className={styles.prose}>
                  {paragraphs.slice(midPoint).map((p, i) => (
                    <p key={i + midPoint}>{p}</p>
                  ))}
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </article>

      {/* ── Share bar ── */}
      <section className={styles.shareBar}>
        <div className="container">
          <AnimateIn animation="fade-up">
            <div className={styles.shareInner}>
              <span className={styles.shareLabel}>Topics</span>
              <div className={styles.shareTags}>
                {post.tags.map((tag) => (
                  <span key={tag} className={styles.shareTag}>{tag}</span>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── Related posts ── */}
      {relatedPosts.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="container">
            <AnimateIn animation="fade-up">
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Keep reading</h2>
              </div>
            </AnimateIn>

            <div className={styles.relatedGrid}>
              {relatedPosts.map((p, i) => (
                <AnimateIn key={p.slug} animation="fade-up" delay={i * 100}>
                  <Link href={`/blog/${p.slug}`} className={styles.relatedCard}>
                    <div className={styles.relatedImg}>
                      <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover" }} sizes="500px" unoptimized />
                    </div>
                    <div className={styles.relatedBody}>
                      <div className={styles.relatedMeta}>
                        <span>{p.date}</span>
                        <span className={styles.relatedDot} />
                        <span>{p.readTime}</span>
                      </div>
                      <h3 className={styles.relatedTitle}>{p.title}</h3>
                      <p className={styles.relatedExcerpt}>{p.excerpt}</p>
                    </div>
                    <svg className={styles.relatedArrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
                  </Link>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaBand}>
        <div className="container">
          <AnimateIn animation="slide-up">
            <div className={styles.ctaInner}>
              <h2 className={styles.ctaTitle}>Have a project in mind?</h2>
              <Link href="/#contact" className={styles.ctaBtn}>
                Let&rsquo;s talk
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </main>
  );
}
