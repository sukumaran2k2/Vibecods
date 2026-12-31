"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import styles from "../components/DedicatedPage.module.css";

const CATEGORIES = ["All", ...new Set(PROJECTS.map((p) => p.category))];

function formatHost(url: string, slug: string): string {
  if (url && url !== "#") {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
  return `vibecods.com/projects/${slug}`;
}

export default function ProjectsDirectory() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === active);

  return (
    <>
      <div
        className={styles.chipRow}
        role="group"
        aria-label="Filter projects by category"
        style={{ marginBlockEnd: "2.25rem" }}
      >
        {CATEGORIES.map((category) => {
          const isSelected = active === category;
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              className={`${styles.filterBtn} ${isSelected ? styles.filterActive : ""}`}
              onClick={() => setActive(category)}
            >
              <span>{category}</span>
              <span style={{ opacity: 0.7 }}>
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className={styles.catalogueList}>
        {visible.map((project, idx) => {
          const hasLive = Boolean(project.link && project.link !== "#");
          const hasGithub = Boolean(project.github && project.github !== "#");
          const summaryParagraph = project.content
            .trim()
            .split("\n\n")[0]
            ?.trim();

          return (
            <article key={project.id} className={styles.serviceRow}>
              <Link
                href={`/projects/${project.slug}`}
                className={styles.browserFrame}
                aria-label={`Read case study — ${project.title}`}
              >
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDots}>
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className={styles.browserUrl}>
                    {formatHost(project.link, project.slug)}
                  </span>
                  <span
                    className={`${styles.browserStatus} ${
                      hasLive ? styles.browserStatusLive : ""
                    }`}
                  >
                    {hasLive ? "Live" : "Preview"}
                  </span>
                </div>
                <div className={styles.browserMedia}>
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 960px) 100vw, 480px"
                    className={styles.imgTop}
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              </Link>

              <div className={styles.serviceBody}>
                <div className={styles.serviceMeta}>
                  <span className={styles.cardIdx}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.tag}>{project.category}</span>
                  {project.featured && (
                    <span className={styles.badgeFeatured}>Featured</span>
                  )}
                </div>

                <h2 className={styles.sectionHeading}>{project.title}</h2>
                <p className={styles.cardDesc}>{project.desc}</p>
                {summaryParagraph && summaryParagraph !== project.desc && (
                  <p className={styles.cardDesc}>{summaryParagraph}</p>
                )}

                <ul className={styles.tagList} role="list">
                  {project.tech.map((tech) => (
                    <li key={tech} className={styles.tag}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.actionRow}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="btn btn-primary"
                  >
                    Read case study →
                  </Link>
                  {hasLive && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.subtleLink}
                    >
                      Live Site ↗
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.subtleLink}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
