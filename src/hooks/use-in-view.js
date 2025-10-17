"use client";

import { useEffect, useRef } from "react";

/**
 * useInView
 * @param {{ once?: boolean, margin?: string, threshold?: number }} options
 * @returns {import('react').RefObject<HTMLElement>}
 */
export function useInView(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-visible", "true");
          if (options.once) obs.disconnect();
        }
      },
      {
        root: null,
        rootMargin: options.margin ?? "0px",
        threshold: options.threshold ?? 0.1,
      }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [options.once, options.margin, options.threshold]);

  return ref;
}
