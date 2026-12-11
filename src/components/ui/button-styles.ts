export type ButtonVariant = "primary" | "secondary" | "ghost";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const base = `inline-flex h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-medium transition-[transform,opacity,border-color,background-color,color] duration-150 ease-out active:scale-[0.98] ${focusRing}`;

const variants: Record<ButtonVariant, string> = {
  primary: "bg-fg text-page hover:opacity-90",
  secondary: "border border-line bg-raised text-fg hover:border-line-strong",
  ghost: "px-3 text-fg-2 hover:bg-raised hover:text-fg",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}
