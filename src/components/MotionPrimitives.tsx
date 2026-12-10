"use client";

import React, { useEffect, useRef, useState } from "react";

/** Verbatim Noorvella Scroll & Entrance Reveal (800ms cubic-bezier(0.22, 1, 0.36, 1)) */
export function Reveal({
  children,
  y = 40,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  y?: number;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [immediate]);

  const vars = { "--reveal-y": `${y}px` } as React.CSSProperties;

  if (immediate) {
    return (
      <div
        className={`reveal-immediate ${className}`}
        style={delay > 0 ? { ...vars, animationDelay: `${delay}ms` } : vars}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? "is-visible" : ""} ${className}`}
      style={delay > 0 ? { ...vars, transitionDelay: `${delay}ms` } : vars}
    >
      {children}
    </div>
  );
}
