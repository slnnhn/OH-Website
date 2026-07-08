import Reveal from "@/components/Reveal";

type Tone = "light" | "dark";

interface PillGridProps {
  items: string[];
  tone?: Tone;
  className?: string;
}

/** Wrapping pill/chip list for short labels (e.g. buyer segments). */
export default function PillGrid({ items, tone = "light", className = "" }: PillGridProps) {
  const pillClass =
    tone === "dark"
      ? "border-porcelain/25 bg-porcelain/10 text-porcelain"
      : "border-line bg-white/70 text-ink";

  return (
    <Reveal
      as="ul"
      stagger={0.04}
      className={`flex flex-wrap gap-3 ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full border px-5 py-2.5 text-sm font-medium ${pillClass}`}
        >
          {item}
        </li>
      ))}
    </Reveal>
  );
}
