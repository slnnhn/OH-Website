import Link from "next/link";

export interface CtaLinkData {
  label: string;
  href: string;
}

type Variant = "primary" | "secondary";
type Tone = "light" | "dark";

const STYLES: Record<Tone, Record<Variant, string>> = {
  light: {
    primary:
      "inline-flex items-center justify-center rounded-full bg-pine px-7 py-3.5 text-base font-medium text-porcelain transition-colors hover:bg-ink",
    secondary:
      "inline-flex items-center gap-2 text-base font-medium text-ink transition-colors hover:text-sage",
  },
  dark: {
    primary:
      "inline-flex items-center justify-center rounded-full bg-porcelain px-7 py-3.5 text-base font-medium text-ink transition-colors hover:bg-mist",
    secondary:
      "inline-flex items-center gap-2 text-base font-medium text-porcelain transition-colors hover:text-sage-soft",
  },
};

interface AudienceCtaProps extends CtaLinkData {
  variant?: Variant;
  tone?: Tone;
}

/** Shared CTA link used across hero and closing CTA bands. */
export default function AudienceCta({
  label,
  href,
  variant = "primary",
  tone = "light",
}: AudienceCtaProps) {
  return (
    <Link href={href} className={STYLES[tone][variant]}>
      {label}
      {variant === "secondary" && <span aria-hidden="true">&rarr;</span>}
    </Link>
  );
}
