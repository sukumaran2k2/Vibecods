"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".section");

    sections.forEach((el) => {
      el.classList.remove("revealed");
      const id = el.id || "";
      const variant = SECTION_VARIANTS[id] || "reveal-up";
      el.classList.add("reveal");

      const kids = el.querySelectorAll<HTMLElement>(".container > *");
      kids.forEach((child, i) => {
        child.classList.remove("revealed");
        child.classList.add("reveal", variant);
        child.style.transitionDelay = `${i * 0.1}s`;
      });

      const cards = el.querySelectorAll<HTMLElement>(CARD_SELECTORS);
      cards.forEach((card, i) => {
        card.classList.remove("revealed");
        if (!card.classList.contains("reveal")) {
          const side = i % 2 === 0 ? "reveal-bounce-left" : "reveal-bounce-right";
          card.classList.add("reveal", side);
          card.style.transitionDelay = `${i * 0.05}s`;
        }
      });
    });

    const allRevealable = document.querySelectorAll<HTMLElement>(".reveal");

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

    allRevealable.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
