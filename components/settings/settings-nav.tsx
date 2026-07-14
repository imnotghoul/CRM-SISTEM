"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LockKeyhole, Palette, UserRound, Users } from "lucide-react";
import { cn } from "@/lib/utils";
const items = [["Профиль", "/dashboard/settings/profile", UserRound], ["Организация", "/dashboard/settings/organization", Building2], ["Участники", "/dashboard/settings/members", Users], ["Внешний вид", "/dashboard/settings/appearance", Palette], ["Безопасность", "/dashboard/settings/security", LockKeyhole]] as const;
export function SettingsNav() { const path = usePathname(); return <nav className="flex gap-1 overflow-x-auto border-b bg-[var(--surface)] p-2 xl:block xl:rounded-xl xl:border xl:p-2">{items.map(([label, href, Icon]) => <Link key={href} href={href} className={cn("flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface-muted)]", path === href && "bg-[var(--primary-soft)] text-[var(--primary)]")}><Icon className="size-4" />{label}</Link>)}</nav>; }
