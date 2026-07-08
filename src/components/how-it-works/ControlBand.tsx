import Reveal from "@/components/Reveal";

const CONTROLS = [
  {
    title: "Review & correct",
    body: "See what Ocula remembers and fix anything that is not right.",
  },
  {
    title: "Choose what's shared",
    body: "Decide who sees what, from care teams to your support circle.",
  },
  {
    title: "Turn things off",
    body: "Pause features, restrict context, or stop sharing at any time.",
  },
];

export default function ControlBand() {
  return (
    <section aria-labelledby="control-heading" className="bg-porcelain">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-sage">
          Your control
        </p>
        <h2
          id="control-heading"
          className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.1] tracking-tight text-ink"
        >
          What stays in your control.
        </h2>

        <Reveal
          as="ul"
          stagger={0.08}
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3"
        >
          {CONTROLS.map((control) => (
            <li key={control.title} className="bg-porcelain p-8">
              <h3 className="font-display text-xl font-normal text-ink">
                {control.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {control.body}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
