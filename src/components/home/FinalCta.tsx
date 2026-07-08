import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-porcelain">
      <div className="mx-auto max-w-4xl px-6 py-32 text-center lg:px-10 lg:py-48">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="mx-auto max-w-3xl font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-light leading-[1.08] tracking-tight text-ink"
          >
            Bring calm, private support to daily health.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            See how Ocula fits your program, your care team, and the people you
            support.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/request-demo"
              className="rounded-full bg-pine px-7 py-3.5 text-sm font-medium text-porcelain transition-colors hover:bg-ink"
            >
              Request a demo
            </Link>
            <Link
              href="/request-demo"
              className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Talk to sales
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
