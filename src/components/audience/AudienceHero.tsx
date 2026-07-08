import Reveal from "@/components/Reveal";
import AudienceCta, { type CtaLinkData } from "./AudienceCta";

interface AudienceHeroProps {
  eyebrow: string;
  title: string;
  subline: string;
  primaryCta: CtaLinkData;
  secondaryCta?: CtaLinkData;
}

/** ~60vh intro hero shared by all audience pages. */
export default function AudienceHero({
  eyebrow,
  title,
  subline,
  primaryCta,
  secondaryCta,
}: AudienceHeroProps) {
  return (
    <section className="flex min-h-[60vh] items-center border-b border-line bg-porcelain">
      <div className="mx-auto w-full max-w-4xl px-6 py-24 lg:px-10">
        <Reveal
          as="p"
          className="text-sm font-semibold uppercase tracking-[0.2em] text-sage"
        >
          {eyebrow}
        </Reveal>
        <Reveal
          as="h1"
          delay={0.05}
          className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        >
          {title}
        </Reveal>
        <Reveal
          as="p"
          delay={0.1}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl"
        >
          {subline}
        </Reveal>
        <Reveal
          as="div"
          delay={0.15}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <AudienceCta {...primaryCta} variant="primary" tone="light" />
          {secondaryCta && (
            <AudienceCta {...secondaryCta} variant="secondary" tone="light" />
          )}
        </Reveal>
      </div>
    </section>
  );
}
