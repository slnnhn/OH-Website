"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const STATEMENT_LINES = [
  "Daily health happens",
  "outside appointments.",
  "People need support in the moment —",
  "not more logging to do later.",
];

const SUPPORTING = [
  {
    title: "Routines live in real life",
    body: "Meals, movement, sleep, and stress unfold between visits, where support is hardest to reach.",
  },
  {
    title: "Manual logging is a burden",
    body: "Tracking everything by hand rarely lasts. People need help that fits into the day.",
  },
  {
    title: "Care teams lack context",
    body: "Providers and coaches see snapshots, not the everyday moments in between.",
  },
  {
    title: "Organizations need engagement",
    body: "Programs want to support people at scale — without surveillance or data overload.",
  },
];

export default function ProblemSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll<HTMLElement>("[data-line]");
      gsap.set(lines, { opacity: 0.12 });
      gsap.to(lines, {
        opacity: 1,
        ease: "none",
        stagger: 0.5,
        scrollTrigger: {
          trigger: root,
          start: "top 70%",
          end: "center center",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="problem-heading"
      className="bg-gradient-to-b from-porcelain to-mist"
    >
      <div className="mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-40">
        <h2
          id="problem-heading"
          className="max-w-4xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.15] tracking-tight text-ink"
        >
          {STATEMENT_LINES.map((line) => (
            <span key={line} data-line className="block">
              {line}
            </span>
          ))}
        </h2>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORTING.map((item) => (
            <article key={item.title} className="bg-porcelain p-7">
              <h3 className="font-display text-xl font-normal text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
