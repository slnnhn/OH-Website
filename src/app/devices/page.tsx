import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Devices",
  description:
    "Your phone is enough. Ocula works phone-first — connected devices, wearables, and optional smart glasses reduce manual logging but never gatekeep access.",
};

const categories = [
  {
    title: "Mobile app",
    description:
      "The core experience. Daily routines, coaching, memory, and care-team summaries all work on your phone — no extra hardware required.",
  },
  {
    title: "Connected health devices",
    description:
      "Supported meters, scales, cuffs, and trackers can reduce manual logging — syncing readings when you choose to connect them.",
  },
  {
    title: "Wearables",
    description:
      "Optional hands-free reminders and quick check-ins from devices you already wear — always your choice, never required.",
  },
  {
    title: "Optional smart glasses",
    description:
      "An optional support surface for quick moments and gentle nudges — a convenience layer, not the product itself.",
  },
  {
    title: "Phone sensors where permitted",
    description:
      "With your consent, phone sensors can help reduce manual entry for certain routines — only when you enable them and only for what you allow.",
  },
];

export default function DevicesPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10 lg:pb-28 lg:pt-32">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-sage">
            Devices
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight tracking-tight text-ink lg:text-6xl">
            Your phone is enough. Everything else is optional.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft lg:text-xl">
            Ocula is phone-first by design. Connected devices and wearables can
            make daily routines easier — but they never gatekeep the experience.
          </p>
        </Reveal>
      </section>

      <section
        aria-labelledby="categories-heading"
        className="border-t border-line bg-mist"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <h2 id="categories-heading" className="sr-only">
              Device categories
            </h2>
          </Reveal>

          <Reveal stagger={0.08} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <article
                key={category.title}
                className={`rounded-2xl border border-line bg-porcelain p-8 ${
                  index === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-1" : ""
                }`}
              >
                <h3 className="font-display text-2xl leading-snug text-ink">
                  {category.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {category.description}
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="positioning-heading" className="border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:px-10 lg:py-28">
          <Reveal>
            <h2
              id="positioning-heading"
              className="font-display text-3xl leading-snug tracking-tight text-ink lg:text-4xl"
            >
              Phone-only workflows, fully supported
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft lg:text-lg">
              Devices reduce burden — they never gatekeep. Every enrolled member
              can follow through on daily routines with just a phone. Connected
              hardware is a convenience, not a requirement.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Device and integration availability may vary by program and
              organization. Ask your care team or program operator what&apos;s
              supported for you.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="devices-cta-heading"
        className="border-t border-line bg-pine text-porcelain"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="devices-cta-heading"
                className="font-display text-3xl leading-snug tracking-tight lg:text-4xl"
              >
                Ask your program what&apos;s supported
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-porcelain/80">
                Programs choose which integrations to enable. If you&apos;re
                evaluating Ocula for your organization, we can walk through
                options together.
              </p>
            </div>
            <Link
              href="/request-demo"
              className="rounded-full bg-porcelain px-6 py-3 text-sm font-medium text-pine transition-colors hover:bg-cloud"
            >
              Request a demo
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
