import Link from "next/link";
import Reveal from "@/components/Reveal";

interface Audience {
  label: string;
  href?: string;
}

const AUDIENCES: Audience[] = [
  { label: "End users", href: "/for-users" },
  { label: "Care teams", href: "/for-care-teams" },
  { label: "Coaches", href: "/for-care-teams" },
  { label: "Employers" },
  { label: "Health plans" },
  { label: "Program operators" },
  { label: "Concierge clinics" },
  { label: "Families & caregivers" },
];

export default function WhoItHelps() {
  return (
    <section aria-labelledby="audiences-heading" className="bg-porcelain">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage">
          Who it helps
        </p>
        <h2
          id="audiences-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight text-ink"
        >
          Built for the people who give and receive support.
        </h2>

        <Reveal
          as="ul"
          stagger={0.06}
          className="mt-12 flex flex-wrap gap-3"
        >
          {AUDIENCES.map((audience) => {
            const base =
              "inline-block rounded-full border border-line px-5 py-2.5 text-base";
            return (
              <li key={audience.label}>
                {audience.href ? (
                  <Link
                    href={audience.href}
                    className={`${base} text-ink transition-colors hover:border-ink`}
                  >
                    {audience.label}
                  </Link>
                ) : (
                  <span className={`${base} text-ink-soft`}>
                    {audience.label}
                  </span>
                )}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
