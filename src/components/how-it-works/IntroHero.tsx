import Reveal from "@/components/Reveal";

export default function IntroHero() {
  return (
    <section
      aria-labelledby="hiw-heading"
      className="relative flex min-h-[70svh] items-center bg-porcelain"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-24 lg:px-10">
        <Reveal>
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-sage">
            How it works
          </p>
          <h1
            id="hiw-heading"
            className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.05] tracking-tight text-ink"
          >
            How Ocula works
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft lg:text-xl">
            Support that fits into daily life, with you in control the whole way —
            and useful summaries for the people you choose to share with.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
