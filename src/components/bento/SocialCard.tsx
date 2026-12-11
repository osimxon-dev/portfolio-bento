import { Copy, Mail } from "lucide-react";
import type { ComponentType } from "react";
import type { SocialLink } from "../../data/portfolio";
import { profile, socials } from "../../data/portfolio";
import { copyText } from "../../lib/clipboard";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "../BrandIcons";
import { useToast } from "../toast-context";
import { BentoCard, CardHeading } from "./BentoCard";

const icons: Record<SocialLink["id"], ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  telegram: TelegramIcon,
  linkedin: LinkedinIcon,
};

const tile =
  "flex h-14 min-w-0 items-center gap-3 rounded-[10px] border border-line bg-card px-3 text-left transition-colors duration-150 ease-out hover:border-line-strong hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent";
const iconBox = "grid size-8 shrink-0 place-items-center rounded-lg bg-raised text-fg-2";

export function SocialCard({ className = "", columns = 2 }: { className?: string; columns?: 1 | 2 }) {
  const toast = useToast();

  const copyEmail = async () => {
    toast((await copyText(profile.email)) ? `Copied ${profile.email}` : `Email: ${profile.email}`);
  };

  return (
    <BentoCard className={`flex flex-col gap-4 ${className}`}>
      <CardHeading label="Contact" title="Working on a web or AI product?" />
      <div className={`grid grid-cols-1 gap-2 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {socials.map((s) => {
          const Icon = icons[s.id];
          return (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className={tile}>
              <span className={iconBox}>
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">{s.label}</span>
                <span className="block truncate text-xs text-fg-3">{s.handle}</span>
              </span>
            </a>
          );
        })}
        <button type="button" onClick={copyEmail} className={tile}>
          <span className={iconBox}>
            <Mail className="size-4" strokeWidth={1.5} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-fg">Email</span>
            <span className="block truncate text-xs text-fg-3">{profile.email}</span>
          </span>
          <Copy className="size-4 shrink-0 text-fg-3" strokeWidth={1.5} />
        </button>
      </div>
    </BentoCard>
  );
}
