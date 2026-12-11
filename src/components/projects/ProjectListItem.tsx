import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../../data/portfolio";
import { Panel } from "../ui/Panel";
import { TagList } from "../ui/Tag";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectPreview } from "./ProjectPreviews";

/** One project row on the Projects page: preview on one side, summary on the other. */
export function ProjectListItem({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <Panel as="section" className="grid gap-6 md:grid-cols-2 md:items-stretch">
      <div className={`h-64 md:h-80 ${flipped ? "md:order-2" : ""}`}>
        <ProjectPreview id={project.id} inset="inset-x-6 top-6 sm:inset-x-10 sm:top-8" />
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-6 md:py-2">
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs tabular-nums text-fg-3">{String(index + 1).padStart(2, "0")}</p>
            <ProjectLinks project={project} />
          </div>
          <h2 className="mt-2 font-display text-[28px] font-medium leading-tight text-fg">{project.title}</h2>
          <p className="mt-2 text-[15px] text-fg-2">{project.subtitle}</p>
          <p className="mt-4 max-w-[36rem] text-[15px] leading-relaxed text-fg-2">{project.description}</p>
        </div>
        <div className="flex flex-col gap-4">
          <TagList tags={project.tags} />
          <Link
            to={`/projects/${project.id}`}
            className="group inline-flex w-fit items-center gap-2 rounded-md text-sm font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Project details
            <ArrowRight className="size-4 text-fg-3 transition-transform duration-150 ease-out group-hover:translate-x-0.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </Panel>
  );
}
