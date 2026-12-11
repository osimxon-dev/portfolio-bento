export function Tag({ children }: { children: string }) {
  return <li className="inline-flex h-6 items-center rounded-md bg-raised px-2 text-xs text-fg-2">{children}</li>;
}

export function TagList({ tags, className = "" }: { tags: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
