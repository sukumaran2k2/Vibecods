"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import styles from "./Projects.module.css";

const TAGS = ["All", "E-Commerce", "Web App"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTag);

  return (
    <section
      className={`section ${styles.projects}`}
      id="projects"
      aria-label="Selected work"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="eyebrow">Work / Selected</span>
            <h2 className={styles.title}>
              A handful of <em>recent</em> builds.
            </h2>
          </div>
          <div
            className={styles.filters}
            role="tablist"
            aria-label="Project categories"
          >
            {TAGS.map((tag) => (
              <button
                key={tag}
                role="tab"
                aria-selected={activeTag === tag}
                id={`filter-${tag.replace(/\s/g, "-").toLowerCase()}`}
                className={`${styles.filterBtn} ${activeTag === tag ? styles.active : ""}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <ul className={styles.list}>
          {filtered.map((project, i) => (
            <li
              key={project.id}
              className={styles.item}
              style={{ ["--i" as string]: i }}
            >
              <Link
                href={`/projects/${project.slug}`}
                id={`project-${project.id}`}
                className={styles.itemLink}
                aria-label={`${project.title} — View details`}
              >
                <div className={styles.meta}>
                  <span className={styles.year}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.category}>{project.category}</span>
                  {project.featured && (
                    <span className={styles.featured}>Featured</span>
                  )}
                </div>

                <div className={styles.titleCell}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.desc}>{project.desc}</p>
                  <div className={styles.techRow}>
                    {project.tech.map((t) => (
                      <span key={t} className={styles.tech}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.thumb}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className={styles.thumbImg}
                      sizes="(max-width: 1024px) 100vw, 320px"
                    />
                  ) : (
                    <div className={styles.thumbPlaceholder} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                        <path d="M3 3h18v18H3z"/>
                        <path d="M3 3l18 18M21 3L3 21"/>
                      </svg>
                    </div>
                  )}
                </div>

                <div className={styles.arrow} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7"/>
                    <path d="M8 7h9v9"/>
                  </svg>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.footerCta}>
          <p className={styles.footerText}>
            More work and in‑progress builds available on request.
          </p>
          <a href="#contact" className="btn btn-ghost" id="projects-more-btn">
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
}
