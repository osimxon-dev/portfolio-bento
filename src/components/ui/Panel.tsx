import type { ReactNode } from "react";

/** Static card surface for page content (BentoCard is the animated grid version). */
export function Panel({ children, className = "", as: As = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "aside" }) {
  return (
    <As className={`min-w-0 rounded-[20px] border border-line bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:shadow-none ${className}`}>
      {children}
    </As>
  );
}

export function PanelTitle({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-lg font-medium text-fg">{children}</h2>;
}
