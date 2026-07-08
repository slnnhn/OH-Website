"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import AmbientBackground from "@/components/webgl/AmbientBackground";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const HEADLINE_LINES = [
  "Support for the moments",
  "your health actually happens.",
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!root || !content || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealTargets = content.querySelectorAll<HTMLElement>(
        "[data-hero-reveal]",
      );

      // Slow, staggered reveal on load.
      gsap.set(revealTargets, { opacity: 0, y: 32 });
      gsap.to(revealTargets, {
        opacity: 1,
        y: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.15,
      });

      // Gentle parallax on scroll-out.
      gsap.to(content, {
        y: 90,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <AmbientBackground />

      <div
        ref={contentRef}
        className="mx-auto w-full max-w-5xl px-6 py-32 lg:px-10"
      >
        <p
          data-hero-reveal
          className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-sage"
        >
          Lifestyle support operating system
        </p>

        <h1
          id="hero-heading"
          className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[1.05] tracking-tight text-ink"
        >
          {HEADLINE_LINES.map((line) => (
            <span key={line} data-hero-reveal className="block">
              {line}
            </span>
          ))}
        </h1>

        <p
          data-hero-reveal
          className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft lg:text-xl"
        >
          Ocula helps people follow through on daily routines — meals, movement,
          medication routines, sleep, and more — in real-life moments. Private by
          design, with permissioned summaries for the care teams they choose.
        </p>

        <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/request-demo"
            className="rounded-full bg-pine px-7 py-3.5 text-sm font-medium text-porcelain transition-colors hover:bg-ink"
          >
            Request a demo
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            See how it works
          </Link>
        </div>

        <p data-hero-reveal className="mt-8 text-sm text-ink-soft">
          Private by design. You control what&rsquo;s shared.
        </p>
      </div>
    </section>
  );
}
