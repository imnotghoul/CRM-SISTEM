import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return <div className="flex min-h-56 flex-col items-center justify-center p-8 text-center"><div className="mb-4 grid size-12 place-items-center rounded-full bg-[var(--surface-muted)]"><Icon className="size-5 text-[var(--muted)]" /></div><h3 className="font-bold">{title}</h3><p className="mt-1 max-w-sm text-sm text-[var(--muted)]">{description}</p>{action && <div className="mt-5">{action}</div>}</div>;
}
