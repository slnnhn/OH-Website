"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "./gsap";

export interface RevealOptions {
  /** Vertical rise distance in px. Default 24. */
  y?: number;
  /** Animation duration in seconds. Default 1.1. */
  duration?: number;
  /** Delay before starting, in seconds. Default 0. */
  delay?: number;
  /** Stagger direct children instead of the element itself. */
  stagger?: number;
  /** ScrollTrigger start position. Default "top 85%". */
  start?: string;
  /** Re-run the effect when this key changes (e.g. route). */
  once?: boolean;
}

/**
 * Reusable GSAP scroll-triggered reveal (fade + rise, optional stagger).
 * No-ops under prefers-reduced-motion: content is never hidden without JS,
 * so it stays fully visible if motion is disabled or JS fails.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T>(null);
  const {
    y = 24,
    duration = 1.1,
    delay = 0,
    stagger,
    start = "top 85%",
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const targets =
      stagger != null ? Array.from(el.children) : el;

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "expo.out",
        stagger,
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, duration, delay, stagger, start, once]);

  return ref;
}
