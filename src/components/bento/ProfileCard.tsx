import { location, profile } from "../../data/portfolio";
import { useClock } from "../../lib/useClock";
import { ContactActions } from "../contact/ContactActions";
import { BentoCard } from "./BentoCard";

/** Signature line: availability with the live Samarkand time. Reused on the About page. */
export function AvailabilityLine() {
  const time = useClock(location.timeZone);
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg-2">
      <span aria-hidden className="size-2 rounded-full bg-positive" />
      {profile.availability}
      <span aria-hidden className="text-fg-3">·</span>
      <span className="text-fg-3">
        <time className="tabular-nums">{time}</time> in {location.city}
      </span>
    </p>
  );
}

export function ProfileCard({ className = "" }: { className?: string }) {
  return (
    <BentoCard className={`flex flex-col justify-between gap-12 sm:p-8 ${className}`}>
      <div>
        <AvailabilityLine />
        <h1 className="mt-8 font-display text-[40px] font-medium leading-[1.04] tracking-[-0.03em] text-fg sm:text-[56px]">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg text-fg-2">{profile.role}</p>
        <p className="mt-6 max-w-[36rem] text-[15px] leading-relaxed text-fg-2">{profile.bio}</p>
      </div>
      <ContactActions />
    </BentoCard>
  );
}
