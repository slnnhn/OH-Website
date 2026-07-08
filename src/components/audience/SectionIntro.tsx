import Reveal from "@/components/Reveal";

type Tone = "light" | "dark";
type Align = "left" | "center";

interface SectionIntroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: Tone;
  align?: Align;
  className?: string;
}

/** Eyebrow + h2 + optional lead paragraph, used to open every content section. */
export default function SectionIntro({
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: SectionIntroProps) {
  const eyebrowClass = tone === "dark" ? "text-sage-soft" : "text-sage";
  const titleClass = tone === "dark" ? "text-porcelain" : "text-ink";
  const leadClass = tone === "dark" ? "text-porcelain/80" : "text-ink-soft";
  const alignClass = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      <Reveal
        as="p"
        className={`text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowClass}`}
      >
        {eyebrow}
      </Reveal>
      <Reveal
        as="h2"
        delay={0.05}
        className={`mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl ${titleClass}`}
      >
        {title}
      </Reveal>
      {lead && (
        <Reveal
          as="p"
          delay={0.1}
          className={`mt-5 text-lg leading-relaxed ${leadClass}`}
        >
          {lead}
        </Reveal>
      )}
    </div>
  );
}
