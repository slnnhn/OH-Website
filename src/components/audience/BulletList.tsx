import Reveal from "@/components/Reveal";

type Tone = "light" | "dark";

interface BulletListProps {
  items: string[];
  tone?: Tone;
  columns?: 1 | 2;
  className?: string;
}

/**
 * Quiet, dot-bulleted list. Used both for affirmative trust statements and
 * for honest "what this does not do" boundaries — deliberately calm, never
 * alarm-styled (no red, no cross icons).
 */
export default function BulletList({
  items,
  tone = "light",
  columns = 2,
  className = "",
}: BulletListProps) {
  const textClass = tone === "dark" ? "text-porcelain/85" : "text-ink-soft";
  const dotClass = tone === "dark" ? "bg-porcelain/40" : "bg-ink-faint";
  const colClass = columns === 2 ? "sm:grid-cols-2" : "";

  return (
    <Reveal
      as="ul"
      stagger={0.06}
      className={`grid grid-cols-1 gap-4 ${colClass} ${className}`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${dotClass}`}
          />
          <span className={`text-base leading-relaxed ${textClass}`}>
            {item}
          </span>
        </li>
      ))}
    </Reveal>
  );
}
