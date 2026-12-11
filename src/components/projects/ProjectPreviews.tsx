import { Search } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "../../data/portfolio";
import { previewSamples } from "../../data/portfolio";
import { formatSum } from "../../lib/format";

/** A window rising from the bottom of a sand-colored backdrop. Fills its parent's height. */
function PreviewFrame({ url, children, inset }: { url: string; children: ReactNode; inset: string }) {
  return (
    <div className="relative h-full overflow-hidden rounded-lg bg-raised" aria-hidden>
      <div
        className={`absolute bottom-0 ${inset} overflow-hidden rounded-t-md border border-b-0 border-line bg-card shadow-[0_8px_24px_rgba(0,0,0,0.06)]`}
      >
        <div className="flex h-7 items-center gap-1 border-b border-line px-3">
          <span className="size-1.5 rounded-full bg-fg-3/40" />
          <span className="size-1.5 rounded-full bg-fg-3/40" />
          <span className="size-1.5 rounded-full bg-fg-3/40" />
          <span className="ml-2 text-[11px] text-fg-3">{url}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function CareerlyPreview({ inset }: { inset: string }) {
  const { query, results, jobs } = previewSamples.careerly;
  return (
    <PreviewFrame url="careerly.app/jobs" inset={inset}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <Search className="size-4 text-fg-3" strokeWidth={1.5} />
        <span className="text-[13px] text-fg">{query}</span>
        <span className="ml-auto text-[11px] tabular-nums text-fg-3">{results} jobs</span>
      </div>
      <ul className="p-2">
        {jobs.map((job, i) => (
          <li key={job.title} className={`flex items-center gap-3 rounded-md px-2 py-2 ${i === 0 ? "bg-accent/10" : ""}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-raised text-[11px] font-medium text-fg-2">
              {job.company
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block truncate text-[13px] font-medium ${i === 0 ? "text-accent" : "text-fg"}`}>{job.title}</span>
              <span className="block truncate text-[11px] text-fg-3">
                {job.company} · {job.place}
              </span>
            </span>
            <span className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 text-[11px] text-fg-2 sm:inline">{job.type}</span>
            <span className="w-6 shrink-0 text-right text-[11px] tabular-nums text-fg-3">{job.posted}</span>
          </li>
        ))}
      </ul>
    </PreviewFrame>
  );
}

const statusDot: Record<string, string> = {
  Paid: "bg-positive",
  Packing: "bg-accent",
  New: "bg-fg-3",
};

function SmenaPreview({ inset }: { inset: string }) {
  const { ordersToday, orders } = previewSamples.smena;
  return (
    <PreviewFrame url="smena.uz/admin" inset={inset}>
      <div className="border-b border-line px-3 py-3">
        <p className="text-[11px] text-fg-3">Orders today</p>
        <p className="mt-1 font-display text-[28px] font-medium leading-none tabular-nums text-fg">{ordersToday}</p>
      </div>
      <ul className="px-3 py-1">
        {orders.map((o) => (
          <li key={o.id} className="flex items-center justify-between gap-2 border-b border-line py-2 last:border-0">
            <span className="min-w-0">
              <span className="block text-[12px] font-medium tabular-nums text-fg">{o.id}</span>
              <span className="flex items-center gap-1 text-[11px] text-fg-3">
                <span className={`size-1.5 rounded-full ${statusDot[o.status]}`} />
                {o.status}
              </span>
            </span>
            <span className="shrink-0 text-[12px] tabular-nums text-fg-2">{formatSum(o.total)}</span>
          </li>
        ))}
      </ul>
    </PreviewFrame>
  );
}

/** A donut drawn in CSS: dough, icing and a hole that shows the window surface. */
function Donut({ icing }: { icing: readonly [string, string] }) {
  return (
    <div
      className="relative aspect-square w-full rounded-full shadow-[0_4px_8px_rgba(60,35,10,0.2)]"
      style={{ background: "radial-gradient(circle at 35% 30%, #edc28a, #c98a4b 72%)" }}
    >
      <div
        className="absolute inset-[9%] rounded-full"
        style={{ background: `radial-gradient(circle at 35% 30%, ${icing[0]}, ${icing[1]} 80%)` }}
      />
      <div className="absolute inset-[35%] rounded-full bg-card shadow-[inset_0_2px_4px_rgba(60,35,10,0.35)]" />
    </div>
  );
}

function DonatPreview({ inset }: { inset: string }) {
  return (
    <PreviewFrame url="donat-store.uz" inset={inset}>
      <ul className="flex flex-col gap-1 p-2">
        {previewSamples.donat.map((d) => (
          <li key={d.name} className="flex items-center gap-3 rounded-md px-2 py-1.5">
            <span className="w-9 shrink-0">
              <Donut icing={d.icing} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-fg">{d.name}</span>
            <span className="shrink-0 whitespace-nowrap text-[12px] tabular-nums text-fg-2">{formatSum(d.price)}</span>
          </li>
        ))}
      </ul>
    </PreviewFrame>
  );
}

const defaultInsets: Record<Project["id"], string> = {
  careerly: "inset-x-4 top-4 sm:inset-x-8 sm:top-6",
  smena: "inset-x-4 top-14",
  "donat-store": "inset-x-4 top-4",
};

/**
 * The coded product screen for a project. Give the parent a height.
 * `inset` overrides where the window sits inside the backdrop.
 */
export function ProjectPreview({ id, inset }: { id: Project["id"]; inset?: string }) {
  const where = inset ?? defaultInsets[id];
  if (id === "careerly") return <CareerlyPreview inset={where} />;
  if (id === "smena") return <SmenaPreview inset={where} />;
  return <DonatPreview inset={where} />;
}
