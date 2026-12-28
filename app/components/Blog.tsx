'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';
import styles from './Blog.module.css';

export default function Blog() {
  const [feature, ...rest] = BLOG_POSTS;

  return (
    <section
      className={`section ${styles.blogSection}`}
      id="blog"
      aria-label="Latest journal posts"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="eyebrow">Journal / Writing</span>
            <h2 className={styles.title}>
              Notes from <em>the studio</em>.
            </h2>
          </div>
          <p className={styles.headerText}>
            Occasional, usually too long, and only when we have something worth saying.
          </p>
        </div>

        <div className={styles.grid}>
          {feature && (
            <Link
              href={`/blog/${feature.slug}`}
              className={styles.feature}
              aria-label={`Read: ${feature.title}`}
            >
              <div className={styles.featureImage}>
                {feature.image && (
                  <Image
                    src={feature.image}
                    alt=""
                    fill
                    className={styles.img}
                    sizes="(max-width: 1024px) 100vw, 640px"
                  />
                )}
              </div>
              <div className={styles.featureBody}>
                <div className={styles.meta}>
                  <span>{feature.date}</span>
                  <span className={styles.dot} aria-hidden="true">·</span>
                  <span>{feature.readTime}</span>
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureExcerpt}>{feature.excerpt}</p>
                <span className={styles.readLink}>
                  Continue reading
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>
            </Link>
          )}

          <div className={styles.restList}>
            {rest.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={styles.restItem}
                aria-label={`Read: ${post.title}`}
              >
                <div className={styles.meta}>
                  <span>{post.date}</span>
                  <span className={styles.dot} aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className={styles.restTitle}>{post.title}</h3>
                <p className={styles.restExcerpt}>{post.excerpt}</p>
                <div className={styles.tags}>
                  {post.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            ))}

            <Link href="/blog" className={styles.indexLink} id="blog-view-all">
              The full writing index &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
