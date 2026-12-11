import { PageHeader } from "../components/layout/PageHeader";
import { ProjectListItem } from "../components/projects/ProjectListItem";
import { projects } from "../data/portfolio";

export function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="Projects"
        title="Things I've built"
        lead="Full-stack platforms, a storefront with its back office, and a small shop — each with its source on GitHub."
      />
      <div className="flex flex-col gap-5">
        {projects.map((p, i) => (
          <ProjectListItem key={p.id} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
