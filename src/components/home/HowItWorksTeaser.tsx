"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const STEPS = [
  {
    title: "Set goals and permissions",
    body: "You choose what Ocula helps with and who can see what.",
  },
  {
    title: "Support in daily life",
    body: "The platform helps you follow through on routines in real-life moments.",
  },
  {
    title: "Review and correct summaries",
    body: "Check, edit, or restrict what Ocula remembers. Your memory is editable.",
  },
  {
    title: "Care teams get permissioned summaries",
    body: "The people you choose receive role-appropriate context and tasks — never raw feeds.",
  },
  {
    title: "Organizations manage engagement",
    body: "Programs scale lifestyle support and understand engagement without surveillance.",
  },
];

export default function HowItWorksTeaser() {
  const rootRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.set(line, { scaleY: 0, transformOrigin: "top" });
      gsap.to(line, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 60%",
          end: "bottom 70%",
          scrub: true,
        },
      });

      gsap.set(root.querySelectorAll<HTMLElement>("[data-step]"), {
        opacity: 0,
        y: 24,
      });
      gsap.to(root.querySelectorAll<HTMLElement>("[data-step]"), {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.15,
        scrollTrigger: { trigger: root, start: "top 65%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="teaser-heading"
      className="bg-porcelain"
    >
      <div className="mx-auto max-w-4xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage">
          How it works
        </p>
        <h2
          id="teaser-heading"
          className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight text-ink"
        >
          Five steps, all on your terms.
        </h2>

        <ol className="relative mt-16 pl-10">
          <span
            aria-hidden="true"
            className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-line"
          />
          <span
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[0.6875rem] top-2 bottom-2 w-px bg-sage"
          />
          {STEPS.map((step, i) => (
            <li key={step.title} data-step className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-porcelain text-xs font-medium text-sage"
              >
                {i + 1}
              </span>
              <h3 className="font-display text-xl font-normal text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <Link
          href="/how-it-works"
          className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-pine transition-colors hover:text-ink"
        >
          See how it works
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
