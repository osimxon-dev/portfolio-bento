import { ArrowUpRight } from "lucide-react";
import { github, projects } from "../../data/portfolio";
import { GithubIcon } from "../BrandIcons";
import { BentoCard } from "./BentoCard";

/** Inverse card listing the repositories shown on this page — real links, no invented stats. */
export function GitHubCard({ className = "" }: { className?: string }) {
  return (
    <BentoCard tone="inverse" className={`flex flex-col justify-between gap-6 ${className}`}>
      <a
        href={github.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <GithubIcon className="size-[18px]" />
        <span className="font-display text-lg font-medium">GitHub</span>
        <span className="ml-auto text-sm text-[#aaa398]">@{github.username}</span>
      </a>

      <ul className="-mx-2 flex flex-col gap-1">
        {projects.map((p) => {
          const repo = p.githubUrl.split("/").pop();
          return (
            <li key={p.id}>
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group/repo flex h-9 items-center justify-between rounded-lg px-2 text-sm text-[#efe9de] transition-colors duration-150 ease-out hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span className="truncate">
                  <span className="text-[#8a847a]">{github.username}/</span>
                  {repo}
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#8a847a] transition-colors duration-150 group-hover/repo:text-[#efe9de]"
                  strokeWidth={1.5}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </BentoCard>
  );
}
