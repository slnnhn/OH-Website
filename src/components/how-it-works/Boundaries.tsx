import Reveal from "@/components/Reveal";

export default function Boundaries() {
  return (
    <section aria-labelledby="boundaries-heading" className="bg-mist">
      <div className="mx-auto max-w-3xl px-6 py-20 lg:px-10 lg:py-28">
        <Reveal>
          <h2
            id="boundaries-heading"
            className="text-sm font-medium uppercase tracking-[0.2em] text-ink-soft"
          >
            A quiet note on boundaries
          </h2>
          <p className="mt-6 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-snug tracking-tight text-ink">
            Ocula supports daily routines and care workflows. It does not
            diagnose, treat, or replace medical care — and care teams review
            summaries, not raw feeds.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
