import Reveal from "@/components/Reveal";
import AudienceCta, { type CtaLinkData } from "./AudienceCta";

type Tone = "light" | "dark";

interface CtaBandProps {
  title: string;
  subline?: string;
  primaryCta: CtaLinkData;
  secondaryCta?: CtaLinkData;
  tone?: Tone;
}

/** Closing CTA band shared by every audience page. */
export default function CtaBand({
  title,
  subline,
  primaryCta,
  secondaryCta,
  tone = "dark",
}: CtaBandProps) {
  const titleClass = tone === "dark" ? "text-porcelain" : "text-ink";
  const sublineClass = tone === "dark" ? "text-porcelain/80" : "text-ink-soft";

  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal
        as="h2"
        className={`font-display text-3xl leading-tight tracking-tight sm:text-4xl ${titleClass}`}
      >
        {title}
      </Reveal>
      {subline && (
        <Reveal
          as="p"
          delay={0.05}
          className={`mt-5 text-lg leading-relaxed ${sublineClass}`}
        >
          {subline}
        </Reveal>
      )}
      <Reveal
        as="div"
        delay={0.1}
        className="mt-9 flex flex-wrap items-center justify-center gap-6"
      >
        <AudienceCta {...primaryCta} variant="primary" tone={tone} />
        {secondaryCta && (
          <AudienceCta {...secondaryCta} variant="secondary" tone={tone} />
        )}
      </Reveal>
    </div>
  );
}
