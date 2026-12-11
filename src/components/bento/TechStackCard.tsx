import { motion, useReducedMotion } from "framer-motion";
import { techStack } from "../../data/portfolio";
import { BentoCard, CardHeading } from "./BentoCard";

const Tag = ({ label }: { label: string }) => (
  <span className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-lg border border-line bg-raised/60 px-3 text-sm text-fg-2">
    {label}
  </span>
);

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </div>
    );
  }
  // Two identical halves; sliding by -50% loops seamlessly.
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex w-max gap-2 pr-2"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {[...items, ...items].map((t, i) => (
          <Tag key={`${t}-${i}`} label={t} />
        ))}
      </motion.div>
    </div>
  );
}

export function TechStackCard({ className = "" }: { className?: string }) {
  const half = Math.ceil(techStack.length / 2);
  const rowB = [...techStack.slice(half), ...techStack.slice(0, half)];

  return (
    <BentoCard className={`flex flex-col justify-between gap-6 ${className}`}>
      <CardHeading label="Tech stack" title="Tools I ship with" />
      <div className="flex flex-col gap-2">
        <MarqueeRow items={techStack} />
        <MarqueeRow items={rowB} reverse />
      </div>
    </BentoCard>
  );
}
