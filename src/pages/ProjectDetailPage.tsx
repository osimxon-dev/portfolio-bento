import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { GithubIcon } from "../components/BrandIcons";
import { ProjectPreview } from "../components/projects/ProjectPreviews";
import { AnchorButton } from "../components/ui/Button";
import { focusRing } from "../components/ui/button-styles";
import { Panel, PanelTitle } from "../components/ui/Panel";
import { TagList } from "../components/ui/Tag";
import { projects } from "../data/portfolio";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return <NotFoundPage />;

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const repo = project.githubUrl.replace("https://", "");

  return (
    <article>
      <Link
        to="/projects"
        className={`mt-6 inline-flex items-center gap-2 rounded-md text-sm text-fg-2 transition-colors duration-150 hover:text-fg ${focusRing}`}
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        All projects
      </Link>

      <div className="mb-8 mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[44rem]">
          <p className="text-sm tabular-nums text-fg-3">
            Project {String(index + 1).padStart(2, "0")} of {String(projects.length).padStart(2, "0")}
          </p>
          <h1 className="mt-2 font-display text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-fg sm:text-[48px]">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-fg-2">{project.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <AnchorButton href={project.liveUrl} target="_blank" rel="noreferrer">
            Live demo
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </AnchorButton>
          <AnchorButton variant="secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
            <GithubIcon className="size-4" />
            Source
          </AnchorButton>
        </div>
      </div>

      <Panel className="p-3 sm:p-4">
        <div className="h-72 sm:h-[26rem]">
          <ProjectPreview id={project.id} inset="inset-x-4 top-6 sm:inset-x-[12%] sm:top-12" />
        </div>
      </Panel>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <Panel as="section" className="md:col-span-2">
          <PanelTitle>Overview</PanelTitle>
          <p className="mt-4 max-w-[40rem] text-[15px] leading-relaxed text-fg-2">{project.description}</p>
        </Panel>
        <Panel as="aside">
          <dl className="flex flex-col gap-5">
            <div>
              <dt className="text-xs text-fg-3">Stack</dt>
              <dd className="mt-2">
                <TagList tags={project.tags} />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-fg-3">Repository</dt>
              <dd className="mt-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`block truncate rounded-sm text-sm text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-fg ${focusRing}`}
                >
                  {repo}
                </a>
              </dd>
            </div>
          </dl>
        </Panel>
      </div>

      <nav aria-label="More projects" className="mt-5 grid gap-5 sm:grid-cols-2">
        {[
          { p: prev, dir: "Previous", Icon: ArrowLeft },
          { p: next, dir: "Next", Icon: ArrowRight },
        ].map(({ p, dir, Icon }) => (
          <Link
            key={dir}
            to={`/projects/${p.id}`}
            className={`group flex items-center justify-between gap-4 rounded-[20px] border border-line bg-card p-6 transition-colors duration-150 ease-out hover:border-line-strong ${focusRing} ${
              dir === "Next" ? "sm:flex-row-reverse sm:text-right" : ""
            }`}
          >
            <Icon className="size-4 shrink-0 text-fg-3 transition-colors duration-150 group-hover:text-fg" strokeWidth={1.5} />
            <span className="min-w-0 flex-1">
              <span className="block text-xs text-fg-3">{dir} project</span>
              <span className="mt-1 block truncate font-display text-lg font-medium text-fg">{p.title}</span>
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
