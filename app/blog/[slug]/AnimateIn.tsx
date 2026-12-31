"use client";

import { useRef, useEffect, useState, useCallback, type ReactNode, type CSSProperties } from "react";

interface AnimateInProps {
  children: ReactNode;
  animation?: "fade-up" | "fade-left" | "fade-in" | "scale-in" | "slide-up" | "blur-in";
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li";
  threshold?: number;
  style?: CSSProperties;
}

const transforms: Record<string, string> = {
  "fade-up": "translateY(40px)",
  "fade-left": "translateX(-30px)",
  "fade-in": "none",
  "scale-in": "scale(0.92)",
  "slide-up": "translateY(60px)",
  "blur-in": "translateY(12px)",
};

export default function AnimateIn({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  className = "",
  as: Tag = "div",
  threshold = 0.12,
  style: extraStyle,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const onIntersect = useCallback(([entry]: IntersectionObserverEntry[], obs: IntersectionObserver) => {
    if (entry.isIntersecting) {
      setVisible(true);
      obs.disconnect();
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(onIntersect, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [onIntersect, threshold]);

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : transforms[animation],
    filter: animation === "blur-in" && !visible ? "blur(6px)" : "none",
    transition: [
      `opacity ${duration}ms ${easing} ${delay}ms`,
      `transform ${duration}ms ${easing} ${delay}ms`,
      animation === "blur-in" ? `filter ${duration}ms ${easing} ${delay}ms` : "",
    ].filter(Boolean).join(", "),
    willChange: "opacity, transform",
    ...extraStyle,
  };

  return (
    <Tag ref={ref as never} style={style} className={className}>
      {children}
    </Tag>
  );
}
