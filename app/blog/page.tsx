import Link from "next/link";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import { BLOG_POSTS } from "@/lib/data";
import styles from "./BlogIndex.module.css";

import { getCustomBlogPages } from "@/lib/blog";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.vibecods.com";

export const metadata = {
  title: "SEO, Digital Marketing & Web Development Blog | Vibecods",
  description: "Guides, tutorials, and insights on SEO, digital marketing, web development, and building digital products that grow your business. By Vibecods, Chennai.",
  alternates: {
    canonical: `${BASE_URL}/blog`,
  },
  openGraph: {
    title: "SEO, Digital Marketing & Web Development Blog | Vibecods",
    description: "Guides, tutorials, and insights on SEO, digital marketing, web development, and building digital products that grow your business.",
    url: `${BASE_URL}/blog`,
  },
};

export default function BlogIndex() {
  const allPosts = [...BLOG_POSTS, ...getCustomBlogPages()];
  const featured = allPosts[0];
  const rest = allPosts.slice(1);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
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
            <li aria-current="page">Blog</li>
          </ol>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className="container">
          <Link href="/" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            Home
          </Link>

          <div className={styles.heroHeader}>
            <span className={styles.eyebrow}>Blog</span>
            <h1 className={styles.title}>Insights &amp; articles</h1>
            <p className={styles.subtitle}>
              Thoughts on web development, design decisions, and building digital products that work.
            </p>
          </div>
        </div>
      </section>

      {/* ── Featured post ── */}
      {featured && (
        <section className={styles.featuredSection}>
          <div className="container">
            <Link href={`/blog/${featured.slug}`} className={styles.featuredCard}>
              <div className={styles.featuredImg}>
                <Image src={featured.image} alt="" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 60vw" unoptimized />
              </div>
              <div className={styles.featuredBody}>
                <div className={styles.featuredMeta}>
                  <span className={styles.featuredBadge}>Latest</span>
                  <span>{featured.date}</span>
                  <span className={styles.dot} />
                  <span>{featured.readTime}</span>
                </div>
                <h2 className={styles.featuredTitle}>{featured.title}</h2>
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
                <div className={styles.featuredTags}>
                  {featured.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span className={styles.readMore}>
                  Read article
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ── All posts grid ── */}
      {rest.length > 0 && (
        <section className={styles.gridSection}>
          <div className="container">
            <div className={styles.gridHeader}>
              <h2 className={styles.gridTitle}>All articles</h2>
              <span className={styles.gridCount}>{allPosts.length} posts</span>
            </div>

            <div className={styles.grid}>
              {rest.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className={styles.card}>
                  <div className={styles.cardImg}>
                    <Image src={post.image} alt="" fill style={{ objectFit: "cover" }} sizes="400px" unoptimized />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      <span>{post.date}</span>
                      <span className={styles.dot} />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{post.title}</h3>
                    <p className={styles.cardExcerpt}>{post.excerpt}</p>
                    <div className={styles.cardTags}>
                      {post.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaBand}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Have a project in mind?</h2>
            <Link href="/#contact" className={styles.ctaBtn}>
              Get in touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
