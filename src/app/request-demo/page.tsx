import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import DemoForm from "@/components/demo/DemoForm";

export const metadata: Metadata = {
  title: "Request a Demo",
  description:
    "See Ocula for your program. Request a tailored walkthrough of care-team dashboards, privacy controls, and workflow support for your organization.",
};

const VALUE_POINTS = [
  "See the care-team and organization dashboards in action",
  "Explore privacy, consent, and permissioned sharing controls",
  "Discuss your program's populations, workflows, and integration needs",
  "Understand how Ocula supports daily routines between visits — without replacing clinical judgment",
];

const ALTERNATE_PATHS = [
  { intent: "sales" as const, label: "Talk to sales" },
  { intent: "waitlist" as const, label: "Join the waitlist" },
  { intent: "partnership" as const, label: "Partner with us" },
];

export default function RequestDemoPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h1 className="font-display text-5xl leading-tight tracking-tight text-ink lg:text-6xl">
            Request a demo
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            See Ocula for your program. We&apos;ll tailor the walkthrough to your
            organization, populations, and workflows.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {VALUE_POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line pt-8">
            <p className="text-sm font-medium text-ink">Other ways to reach us</p>
            <ul className="mt-4 flex flex-col gap-2">
              {ALTERNATE_PATHS.map((path) => (
                <li key={path.intent}>
                  <a
                    href={`#${path.intent}`}
                    className="text-sm text-sage underline-offset-4 transition-colors hover:text-pine hover:underline"
                  >
                    {path.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Select your intent in the form — all paths go to the same team.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <DemoForm />
        </Reveal>
      </div>
    </section>
  );
}
