import { Check } from "lucide-react";
import { services } from "../../data/portfolio";
import { BentoCard, CardHeading } from "./BentoCard";

export function ServicesCard({ className = "" }: { className?: string }) {
  return (
    <BentoCard className={`flex flex-col justify-between gap-6 ${className}`}>
      <CardHeading label="What I do" />
      <ul className="flex flex-col gap-3">
        {services.map((s) => (
          <li key={s} className="flex items-center gap-2.5 text-[15px] text-fg">
            <Check className="size-4 shrink-0 text-fg-3" strokeWidth={1.5} />
            {s}
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
