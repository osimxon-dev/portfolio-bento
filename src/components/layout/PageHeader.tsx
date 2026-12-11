import type { ReactNode } from "react";

/** Title block at the top of every inner page. */
export function PageHeader({ label, title, lead, children }: { label: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 mt-8 flex flex-col gap-6 sm:mt-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[44rem]">
        <p className="text-sm text-fg-3">{label}</p>
        <h1 className="mt-2 font-display text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-fg sm:text-[48px]">{title}</h1>
        {lead && <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-fg-2">{lead}</p>}
      </div>
      {children}
    </div>
  );
}
