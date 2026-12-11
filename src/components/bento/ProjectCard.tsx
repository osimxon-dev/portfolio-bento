import { Link } from "react-router";
import type { Project } from "../../data/portfolio";
import { ProjectLinks } from "../projects/ProjectLinks";
import { ProjectPreview } from "../projects/ProjectPreviews";
import { TagList } from "../ui/Tag";
import { BentoCard } from "./BentoCard";

function Heading({ project }: { project: Project }) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-fg-3">Project</p>
      <h3 className="mt-1 font-display text-xl font-medium text-fg">
        <Link
          to={`/projects/${project.id}`}
          className="rounded-sm underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out hover:decoration-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-fg-2">{project.subtitle}</p>
    </div>
  );
}

export function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  if (project.variant === "wide") {
    return (
      <BentoCard className={`flex flex-col gap-6 sm:flex-row ${className}`}>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <Heading project={project} />
            <ProjectLinks project={project} />
          </div>
          <p className="text-sm leading-relaxed text-fg-2">{project.description}</p>
          <TagList tags={project.tags} />
        </div>
        <div className="h-44 sm:h-auto sm:w-[44%] sm:shrink-0">
          <ProjectPreview id={project.id} />
        </div>
      </BentoCard>
    );
  }

  if (project.variant === "tall") {
    return (
      <BentoCard className={`flex flex-col gap-4 ${className}`}>
        <div className="relative h-64 md:h-auto md:flex-1">
          <ProjectPreview id={project.id} />
          <div className="absolute right-3 top-3">
            <ProjectLinks project={project} />
          </div>
        </div>
        <Heading project={project} />
        <p className="text-sm leading-relaxed text-fg-2">{project.description}</p>
        <TagList tags={project.tags} />
      </BentoCard>
    );
  }

  // large — Careerly, the page's main moment
  return (
    <BentoCard className={`flex flex-col gap-6 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <Heading project={project} />
        <ProjectLinks project={project} />
      </div>
      <div className="h-64 md:h-auto md:min-h-64 md:flex-1">
        <ProjectPreview id={project.id} />
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-fg-2">{project.description}</p>
        <TagList tags={project.tags} />
      </div>
    </BentoCard>
  );
}
