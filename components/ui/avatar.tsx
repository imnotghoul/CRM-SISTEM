import { initials } from "@/lib/utils";

export function Avatar({ name, size = "md" }: { name?: string | null; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-16 text-xl" };
  return <div className={`grid shrink-0 place-items-center rounded-full bg-[var(--primary-soft)] font-bold text-[var(--primary)] ${sizes[size]}`}>{initials(name)}</div>;
}
