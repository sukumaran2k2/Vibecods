import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import { BLOG_POSTS } from "@/lib/data";
import styles from "./BlogDetail.module.css";
import AnimateIn from "./AnimateIn";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPage(props: BlogPageProps) {
  const params = await props.params;
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className={styles.page}>
      <Navbar />

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className="container">
          <Link href="/#blog" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Blog
          </Link>

          <div className={styles.topRow}>
            <div className={styles.tags}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
            <div className={styles.meta}>
              <span>{post.date}</span>
              <span className={styles.metaDot} aria-hidden="true" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </section>

      {/* ── Hero image ── */}
      <AnimateIn className={styles.imageSection} animation="fade-up">
        <div className="container">
          <div className={styles.imageWrap}>
            <Image
              src={post.image}
              alt={`${post.title} hero image`}
              fill
              className={styles.image}
              priority
              sizes="100vw"
            />
          </div>
        </div>
      </AnimateIn>

      {/* ── Content ── */}
      <AnimateIn animation="fade-up">
        <section className={styles.body}>
          <div className="container">
            <div className={styles.bodyGrid}>
              <span className={styles.bodyLabel}>Article</span>
              <div className={styles.bodyContent}>
                {post.content.trim().split("\n\n").map((p, i) => (
                  <p key={i}>{p.trim()}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimateIn>

      {/* ── Share / tags ── */}
      <AnimateIn animation="fade-up">
        <section className={styles.tagsSection}>
          <div className="container">
            <div className={styles.bodyGrid}>
              <span className={styles.bodyLabel}>Topics</span>
              <div className={styles.tagsList}>
                {post.tags.map((tag) => (
                  <span key={tag} className={styles.tagLarge}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimateIn>

      {/* ── Related posts ── */}
      {relatedPosts.length > 0 && (
        <AnimateIn animation="fade-up">
          <section className={styles.relatedSection}>
            <div className="container">
              <div className={styles.bodyGrid}>
                <span className={styles.bodyLabel}>Keep reading</span>
                <div className={styles.relatedGrid}>
                  {relatedPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className={styles.relatedCard}>
                      <div className={styles.relatedImage}>
                        <Image src={p.image} alt={p.title} fill className={styles.relatedImg} sizes="400px" />
                      </div>
                      <div className={styles.relatedInfo}>
                        <div className={styles.relatedMeta}>
                          <span>{p.date}</span>
                          <span className={styles.metaDot} aria-hidden="true" />
                          <span>{p.readTime}</span>
                        </div>
                        <h4 className={styles.relatedTitle}>{p.title}</h4>
                        <p className={styles.relatedExcerpt}>{p.excerpt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </AnimateIn>
      )}

      {/* ── Bottom CTA ── */}
      <section className="container">
        <div className={styles.bottomCta}>
          <p className={styles.bottomText}>Have a project in mind?</p>
          <Link href="/#contact" className="btn btn-ghost">
            Get in touch
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
