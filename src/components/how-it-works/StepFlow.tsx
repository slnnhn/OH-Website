"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

interface Step {
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    title: "Set your goals and permissions",
    body: "You decide what Ocula helps with and who can see what. Nothing is shared until you say so.",
  },
  {
    title: "Connect supported devices, if relevant",
    body: "Bringing in devices is optional — the phone app alone works. Use only what fits your life.",
  },
  {
    title: "Ocula helps identify routine patterns",
    body: "With your permission, the platform helps surface patterns in your daily routines so support can meet the moment.",
  },
  {
    title: "Your AI lifestyle coach supports the next step",
    body: "Reflect, plan, and get small, supportive nudges. The coach is encouraging — never judgmental.",
  },
  {
    title: "Review, correct, or restrict summaries",
    body: "Your memory is editable. Check what Ocula remembers, fix what is off, and restrict what you would rather keep private.",
  },
  {
    title: "Care teams receive permissioned summaries",
    body: "The care team you choose sees role-appropriate summaries and tasks — helpful context, not raw feeds.",
  },
  {
    title: "Organizations manage programs and workflows",
    body: "Programs support engagement and workflows at scale, without surveillance of individual behavior.",
  },
];

export default function StepFlow() {
  const rootRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");

      if (line) {
        gsap.set(line, { scaleY: 0, transformOrigin: "top" });
        gsap.to(line, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 40%",
            end: "bottom 60%",
            scrub: true,
          },
        });
      }

      panels.forEach((panel, i) => {
        gsap.fromTo(
          panel.querySelector("[data-panel-inner]"),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: panel, start: "top 75%", once: true },
          },
        );

        ScrollTrigger.create({
          trigger: panel,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="steps-heading"
      className="bg-mist"
    >
      <h2 id="steps-heading" className="sr-only">
        The seven-step flow
      </h2>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-24 lg:grid-cols-[7rem_1fr] lg:gap-16 lg:px-10 lg:py-32">
        {/* Desktop: sticky progress rail with live step counter. */}
        <aside
          aria-hidden="true"
          className="hidden lg:block"
        >
          <div className="sticky top-32">
            <span className="font-display text-6xl font-light text-pine">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="mt-1 block text-sm text-ink-soft">
              / {String(STEPS.length).padStart(2, "0")}
            </span>
            <div className="relative mt-8 h-40 w-px bg-line">
              <span
                ref={lineRef}
                className="absolute inset-0 block w-px bg-sage"
              />
            </div>
          </div>
        </aside>

        <ol className="flex flex-col">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-panel
              className="flex min-h-[60vh] flex-col justify-center border-t border-line py-14 first:border-t-0 lg:min-h-[70vh]"
            >
              <div data-panel-inner className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="font-display text-3xl font-light text-sage lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <StepGlyph index={i} />
                </div>
                <h3 className="mt-6 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-light leading-tight tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Abstract, calm gradient glyph — a different soft shape per step. */
function StepGlyph({ index }: { index: number }) {
  const shapes = [
    "rounded-full",
    "rounded-[38%]",
    "rounded-2xl",
    "rounded-[50%_50%_50%_20%]",
    "rounded-[20%_50%_50%_50%]",
    "rounded-[45%]",
    "rounded-[30%]",
  ];
  return (
    <span
      aria-hidden="true"
      className={`block h-12 w-12 bg-gradient-to-br from-sage-soft to-sage/40 ${shapes[index % shapes.length]}`}
    />
  );
}
