export default function DashboardLoading() {
  return <div className="space-y-6 animate-pulse"><div className="h-8 w-52 rounded-lg bg-[var(--surface-muted)]" /><div className="h-5 w-80 max-w-full rounded bg-[var(--surface-muted)]" /><div className="rounded-xl border bg-[var(--surface)] p-5"><div className="h-10 rounded-lg bg-[var(--surface-muted)]" /><div className="mt-5 space-y-3">{Array.from({ length: 6 }).map((_, index) => <div key={index} className="h-14 rounded-lg bg-[var(--surface-muted)]" />)}</div></div></div>;
}
