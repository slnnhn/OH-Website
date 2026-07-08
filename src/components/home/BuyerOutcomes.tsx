import Reveal from "@/components/Reveal";

const OUTCOMES = [
  "Helps improve engagement in lifestyle programs",
  "Helps reduce the burden of manual logging",
  "Supports better between-visit visibility",
  "Helps clarify care-team priorities",
  "Supports reduced alert fatigue",
  "Supports documentation-ready summaries",
  "Supports privacy-preserving program insight",
  "Helps scale support workflows",
];

export default function BuyerOutcomes() {
  return (
    <section aria-labelledby="outcomes-heading" className="bg-pine text-porcelain">
      <div className="mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage-soft">
          Outcomes
        </p>
        <h2
          id="outcomes-heading"
          className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight"
        >
          What Ocula helps teams and organizations do.
        </h2>

        <Reveal
          as="ul"
          stagger={0.08}
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-porcelain/15 bg-porcelain/15 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OUTCOMES.map((outcome) => (
            <li
              key={outcome}
              className="bg-pine p-7 text-lg leading-snug text-porcelain/90"
            >
              {outcome}
            </li>
          ))}
        </Reveal>

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-porcelain/80">
          Ocula supports these goals — it does not guarantee outcomes, adherence,
          or cost savings, and it never replaces clinical judgment.
        </p>
      </div>
    </section>
  );
}
