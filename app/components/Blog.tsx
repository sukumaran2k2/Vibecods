'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';
import styles from './Blog.module.css';

export default function Blog() {
  return (
    <section
      className={`section ${styles.blog}`}
      id="blog"
      aria-label="Latest journal posts"
    >
      <div className="container">
        <div className={styles.top}>
          <div className={styles.topLeft}>
            <span className="eyebrow">Journal / Writing</span>
            <h2 className={styles.title}>
              Notes from <em>the studio</em>.
            </h2>
          </div>
          <Link href="/blog" className={styles.viewAll}>
            All articles
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className={styles.grid}>
          {BLOG_POSTS.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className={styles.card}
              aria-label={`Read: ${post.title}`}
            >
              <div className={styles.cardImg}>
                {post.image && (
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className={styles.img}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}
                <span className={styles.cardNum}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  <span>{post.date}</span>
                  <span className={styles.metaDot}>&middot;</span>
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
  );
}
