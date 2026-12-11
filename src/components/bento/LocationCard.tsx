import { location } from "../../data/portfolio";
import { useClock } from "../../lib/useClock";
import { BentoCard } from "./BentoCard";

export function LocationCard({ className = "" }: { className?: string }) {
  const time = useClock(location.timeZone, true);

  return (
    <BentoCard className={`flex min-h-56 flex-col justify-end p-3 ${className}`}>
      {/* Stylised map of the old city: street grid, two avenues, the Siab stream, a park */}
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-fg/[0.06]"
        viewBox="0 0 300 220"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="300" height="220" className="fill-raised" />
        <g stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`v${i}`} x1={i * 28} y1="0" x2={i * 28 + 24} y2="220" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 28} x2="300" y2={i * 28 - 16} />
          ))}
        </g>
        <path d="M-10 150 C 80 120, 160 140, 310 70" className="stroke-card" strokeWidth="8" fill="none" />
        <path d="M60 -10 C 90 80, 130 150, 120 230" className="stroke-card" strokeWidth="6" fill="none" />
        <path
          d="M-10 40 C 70 60, 150 20, 310 35"
          className="stroke-accent"
          strokeOpacity="0.22"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="190" y="116" width="60" height="40" rx="8" className="fill-positive" fillOpacity="0.12" />
      </svg>

      {/* Pin */}
      <span
        aria-hidden
        className="absolute left-1/2 top-[40%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-card"
      />

      <div className="relative flex items-end justify-between gap-2 rounded-lg border border-line bg-card p-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-fg">{location.city}</p>
          <p className="truncate text-xs text-fg-3">{location.country}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium tabular-nums text-fg">
            <time>{time}</time>
          </p>
          <p className="text-xs text-fg-3">{location.utcLabel}</p>
        </div>
      </div>
    </BentoCard>
  );
}
