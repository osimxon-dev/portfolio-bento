import { ArrowLeft } from "lucide-react";
import { LinkButton } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60dvh] flex-col items-start justify-center gap-6">
      <p className="text-sm tabular-nums text-fg-3">404</p>
      <h1 className="font-display text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-fg sm:text-[48px]">
        This page doesn't exist
      </h1>
      <p className="max-w-[32rem] text-lg text-fg-2">The link may be old, or the address has a typo.</p>
      <LinkButton to="/" variant="secondary">
        <ArrowLeft className="size-4 text-fg-2" strokeWidth={1.5} />
        Back to home
      </LinkButton>
    </section>
  );
}
