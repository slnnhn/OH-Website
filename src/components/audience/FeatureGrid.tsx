import Reveal from "@/components/Reveal";

export interface FeatureItem {
  title: string;
  description: string;
}

type Tone = "light" | "dark";

const COLUMN_CLASSES: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

interface FeatureGridProps {
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  tone?: Tone;
  className?: string;
}

/** Responsive card grid for feature/capability lists, staggered on reveal. */
export default function FeatureGrid({
  items,
  columns = 3,
  tone = "light",
  className = "",
}: FeatureGridProps) {
  const cardClass =
    tone === "dark"
      ? "border-porcelain/15 bg-porcelain/5"
      : "border-line bg-white/80";
  const titleClass = tone === "dark" ? "text-porcelain" : "text-ink";
  const descClass = tone === "dark" ? "text-porcelain/75" : "text-ink-soft";

  return (
    <Reveal
      as="div"
      stagger={0.08}
      className={`grid grid-cols-1 gap-5 ${COLUMN_CLASSES[columns]} ${className}`}
    >
      {items.map((item) => (
        <div key={item.title} className={`rounded-2xl border p-6 ${cardClass}`}>
          <h3 className={`font-display text-xl leading-snug ${titleClass}`}>
            {item.title}
          </h3>
          <p className={`mt-2 text-sm leading-relaxed ${descClass}`}>
            {item.description}
          </p>
        </div>
      ))}
    </Reveal>
  );
}
