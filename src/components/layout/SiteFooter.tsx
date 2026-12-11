import { Link } from "react-router";
import type { ComponentType } from "react";
import type { SocialLink } from "../../data/portfolio";
import { navLinks, profile, socials } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "../BrandIcons";
import { focusRing } from "../ui/button-styles";

const icons: Record<SocialLink["id"], ComponentType<{ className?: string }>> = {
  github: GithubIcon,
  telegram: TelegramIcon,
  linkedin: LinkedinIcon,
};

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-fg-3">
        © {year} {profile.name}
      </p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className={`rounded-sm text-fg-2 transition-colors duration-150 hover:text-fg ${focusRing}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="flex items-center gap-1">
        {socials.map((s) => {
          const Icon = icons[s.id];
          return (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className={`grid size-8 place-items-center rounded-lg text-fg-3 transition-colors duration-150 hover:bg-raised hover:text-fg ${focusRing}`}
              >
                <Icon className="size-4" />
              </a>
            </li>
          );
        })}
      </ul>
    </footer>
  );
}
