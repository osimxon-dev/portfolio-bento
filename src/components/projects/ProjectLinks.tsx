import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/portfolio";
import { GithubIcon } from "../BrandIcons";

/** Compact icon links to the repository and the live demo. */
export function ProjectLinks({ project }: { project: Project }) {
  const base =
    "grid size-8 place-items-center rounded-lg border border-line bg-card text-fg-3 transition-colors duration-150 ease-out hover:border-line-strong hover:text-fg focus-visible:outline-2 focus-visible:outline-accent";
  return (
    <div className="flex shrink-0 gap-2">
      <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className={base}>
        <GithubIcon className="size-4" />
      </a>
      <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className={base}>
        <ArrowUpRight className="size-4" strokeWidth={1.5} />
      </a>
    </div>
  );
}
