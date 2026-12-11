import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import type { ReactNode } from "react";

/** One entrance for the whole page: a short fade and 8px rise. */
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const tones = {
  default: "bg-card border-line hover:border-line-strong shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:shadow-none",
  inverse: "bg-inverse border-transparent text-[#efe9de] dark:border-line dark:hover:border-line-strong",
} as const;

interface BentoCardProps {
  children: ReactNode;
  /** Grid span classes — always breakpoint-gated (md:/lg:) so mobile stays 1 column. */
  className?: string;
  tone?: keyof typeof tones;
}

export function BentoCard({ children, className = "", tone = "default" }: BentoCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      className={`relative min-w-0 overflow-hidden rounded-[20px] border p-6 transition-colors duration-150 ease-out ${tones[tone]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Small muted label + card title, shared by every card. */
export function CardHeading({ label, title }: { label: string; title?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-fg-3">{label}</p>
      {title && <h2 className="mt-1 font-display text-lg font-medium text-fg">{title}</h2>}
    </div>
  );
}
