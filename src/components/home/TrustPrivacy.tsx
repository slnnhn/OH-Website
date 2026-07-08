import Link from "next/link";
import Reveal from "@/components/Reveal";

const PRINCIPLES = [
  {
    title: "You control sharing",
    body: "Decide what is shared, with whom, and for how long — and change it whenever you like.",
  },
  {
    title: "Summaries over raw data",
    body: "Care teams receive helpful summaries, not floods of raw signals.",
  },
  {
    title: "Sensitive media is minimized",
    body: "Camera and microphone context is minimized by design and never shared by default.",
  },
  {
    title: "Role-based access",
    body: "People see only what their role and your permissions allow.",
  },
  {
    title: "Editable memory",
    body: "You can correct or restrict the context Ocula remembers about you.",
  },
  {
    title: "Permission-first visibility",
    body: "Care teams and programs see only what you and your program permit.",
  },
  {
    title: "Accountability by design",
    body: "Audit logs support transparency and accountability across the platform.",
  },
];

export default function TrustPrivacy() {
  return (
    <section aria-labelledby="trust-heading" className="bg-mist">
      <div className="mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage">
          Privacy &amp; trust
        </p>
        <h2
          id="trust-heading"
          className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight text-ink"
        >
          Trust by design.
        </h2>

        <Reveal
          as="ul"
          stagger={0.07}
          className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRINCIPLES.map((principle) => (
            <li key={principle.title}>
              <h3 className="font-display text-xl font-normal text-ink">
                {principle.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">
                {principle.body}
              </p>
            </li>
          ))}
        </Reveal>

        <Link
          href="/privacy-trust"
          className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-pine transition-colors hover:text-ink"
        >
          Learn about privacy
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
