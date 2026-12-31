"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import styles from "./Projects.module.css";

const categories = ["All", ...new Set(PROJECTS.map(project => project.category))];
const summaries: Record<string, string> = {
  "luke-fashion": "Browse fashion collections, filter products and manage a shopping cart.",
  "urban-nest": "Search homes by location, price and amenities for rent or purchase.",
  "weather-app": "Check local conditions and a five-day forecast using your location.",
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = PROJECTS.filter(project => filter === "All" || project.category === filter);

  return (
    <section className={`section ${styles.work}`} id="projects" aria-labelledby="work-heading">
      <div className="container">
        <header className={styles.header}>
          <div className={styles.heading}>
            <span className={`eyebrow ${styles.eyebrow}`}>Work</span>
            <h2 id="work-heading" className={styles.title}>Selected <em>projects.</em></h2>
          </div>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {categories.map(category => (
              <button key={category} type="button" aria-pressed={filter === category}
                onClick={() => { setFilter(category); }}>
                {category}
              </button>
            ))}
          </div>
        </header>

        <div className={styles.grid}>
          {visible.map(project => {
            const href = "/projects/" + project.slug;
            return (
              <article className={styles.row} key={project.id} data-project={project.slug}>
                <Link href={href} className={styles.preview} aria-label={`Explore ${project.title}`}>
                  <span className={styles.screen}>
                    <Image src={`/cover-${project.slug}.webp`} alt="" fill
                      sizes="33vw" />
                  </span>
                </Link>
                <div className={styles.details}>
                  <div className={styles.meta}>
                    <span aria-hidden="true">{String(PROJECTS.indexOf(project) + 1).padStart(2, "0")}</span>
                    {project.category}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{summaries[project.slug] ?? project.desc}</p>
                  <ul className={styles.stack} role="list">
                    {project.tech.map(tool => <li key={tool}>{tool}</li>)}
                  </ul>
                  <div className={styles.actions}>
                    <Link href={href} id={`project-${project.id}`} aria-label={`Case study for ${project.title}`}>
                      View case study <ArrowRight size={17} />
                    </Link>
                    {project.link && project.link !== "#" && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live site`}>Live site <ArrowUpRight size={16} /></a>
                    )}
                    {project.github && project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}>GitHub <ArrowUpRight size={16} /></a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className={styles.footer}>
          <a href="#contact" id="projects-more-btn">Start a project <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
