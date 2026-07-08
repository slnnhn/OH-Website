import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CtaBand() {
  return (
    <section aria-labelledby="hiw-cta-heading" className="bg-porcelain">
      <div className="mx-auto max-w-4xl px-6 py-28 text-center lg:px-10 lg:py-40">
        <Reveal>
          <h2
            id="hiw-cta-heading"
            className="mx-auto max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.08] tracking-tight text-ink"
          >
            See it in your program.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Walk through Ocula with our team and see how it fits the people you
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
              href="/privacy-trust"
              className="rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Learn about privacy
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
