"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface ModuleItem {
  numeral: string;
  name: string;
  value: string;
}

const MODULES: ModuleItem[] = [
  {
    numeral: "01",
    name: "Mobile app",
    value:
      "Everyday support that lives in your pocket, for the moments routines actually happen.",
  },
  {
    numeral: "02",
    name: "AI lifestyle coach",
    value:
      "A calm, non-judgmental guide that helps you reflect, plan, and take the next small step.",
  },
  {
    numeral: "03",
    name: "Personal dashboard",
    value:
      "A clear view of your routines and progress, so you can see what is working for you.",
  },
  {
    numeral: "04",
    name: "Connected devices",
    value:
      "Bring in the tools you already use to reduce manual logging and keep support effortless.",
  },
  {
    numeral: "05",
    name: "Optional wearables",
    value:
      "Add wearables or smart glasses only if you want to — they are always optional, never required.",
  },
  {
    numeral: "06",
    name: "Care-team dashboard",
    value:
      "Permissioned summaries that give the care team you choose helpful context between visits.",
  },
  {
    numeral: "07",
    name: "Privacy & consent controls",
    value:
      "You decide what is shared and with whom, and you can change it at any time.",
  },
];

export default function ProductOverview() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    // Desktop only: pin the section and scrub the track horizontally.
    mm.add("(min-width: 1024px)", () => {
      const distance = track.scrollWidth - window.innerWidth;
      if (distance <= 0) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="modules-heading"
      className="bg-mist"
    >
      <div className="mx-auto max-w-6xl px-6 pt-28 lg:px-10 lg:pt-40">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage">
          The platform
        </p>
        <h2
          id="modules-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight text-ink"
        >
          One calm system for daily lifestyle support.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Everything works together — from your phone to your care team — while
          you stay in control of what is shared.
        </p>
      </div>

      {/* Desktop: horizontal pinned track. Mobile: vertical stack. */}
      <div className="relative mt-14 lg:mt-20 lg:overflow-hidden">
        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-6 pb-28 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:px-10 lg:pb-40"
        >
          {MODULES.map((mod) => (
            <article
              key={mod.numeral}
              className="flex flex-col rounded-2xl border border-line bg-porcelain p-8 lg:w-[22rem] lg:shrink-0"
            >
              <span
                aria-hidden="true"
                className="font-display text-4xl font-light text-sage"
              >
                {mod.numeral}
              </span>
              <h3 className="mt-8 font-display text-2xl font-normal text-ink">
                {mod.name}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {mod.value}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
