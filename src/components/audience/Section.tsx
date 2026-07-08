import type { ReactNode } from "react";

type Tone = "porcelain" | "mist" | "dark";

const TONE_CLASSES: Record<Tone, string> = {
  porcelain: "bg-porcelain text-ink",
  mist: "bg-mist text-ink",
  dark: "bg-pine text-porcelain",
};

interface SectionProps {
  tone?: Tone;
  id?: string;
  "aria-label"?: string;
  className?: string;
  children: ReactNode;
}

/** Consistent full-bleed section wrapper with a centered content column. */
export default function Section({
  tone = "porcelain",
  id,
  "aria-label": ariaLabel,
  className = "",
  children,
}: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={TONE_CLASSES[tone]}>
      <div
        className={`mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32 ${className}`}
      >
        {children}
      </div>
    </section>
  );
}
