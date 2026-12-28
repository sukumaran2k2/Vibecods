"use client";

import { useEffect } from "react";

const SECTION_VARIANTS: Record<string, string> = {
  about: "reveal-left",
  services: "reveal-scale",
  projects: "reveal-right",
  skills: "reveal-blur",
  testimonials: "reveal-left",
  blog: "reveal-scale",
  contact: "reveal-blur",
};

const CARD_SELECTORS = [
  "[class*='card']",
  "[class*='stat']",
  "[class*='principle']",
  "[class*='row']",
  "[class*='chip']",
  "[class*='pill']",
  "[class*='item']",
  "[class*='post']",
  "[class*='testimonial']",
  "[class*='project']",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".section");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((el) => {
      const id = el.id || "";
      const variant = SECTION_VARIANTS[id] || "reveal-up";
      el.classList.add("reveal");
      io.observe(el);

      const kids = el.querySelectorAll<HTMLElement>(".container > *");
      kids.forEach((child, i) => {
        child.classList.add("reveal", variant);
        child.style.transitionDelay = `${i * 0.1}s`;
        io.observe(child);
      });

      const cards = el.querySelectorAll<HTMLElement>(CARD_SELECTORS);
      cards.forEach((card, i) => {
        if (card.classList.contains("reveal")) return;
        const side = i % 2 === 0 ? "reveal-bounce-left" : "reveal-bounce-right";
        card.classList.add("reveal", side);
        card.style.transitionDelay = `${i * 0.05}s`;
        io.observe(card);
      });
    });

    return () => io.disconnect();
  }, []);

  return null;
}
