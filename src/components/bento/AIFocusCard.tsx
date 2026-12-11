import { aiFocus } from "../../data/portfolio";
import { BentoCard, CardHeading } from "./BentoCard";

export function AIFocusCard({ className = "" }: { className?: string }) {
  return (
    <BentoCard className={`flex flex-col justify-between gap-6 ${className}`}>
      <CardHeading label="Focus" title={aiFocus.title} />
      <div>
        <p className="text-sm leading-relaxed text-fg-2">{aiFocus.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {aiFocus.skills.map((s) => (
            <li key={s} className="inline-flex h-6 items-center rounded-md bg-raised px-2 text-xs text-fg-2">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </BentoCard>
  );
}
