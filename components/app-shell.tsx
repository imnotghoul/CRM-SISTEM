"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Activity, Bell, BriefcaseBusiness, CalendarDays, CheckSquare2, CircleDollarSign, LayoutDashboard, Menu, Settings, Users, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Topbar } from "@/components/topbar";

const navigation = [
  { label: "Обзор", href: "/dashboard", icon: LayoutDashboard },
  { label: "Клиенты", href: "/dashboard/clients", icon: Users },
  { label: "Сделки", href: "/dashboard/deals", icon: BriefcaseBusiness },
  { label: "Задачи", href: "/dashboard/tasks", icon: CheckSquare2 },
  { label: "Календарь", href: "/dashboard/calendar", icon: CalendarDays },
  { label: "Финансы", href: "/dashboard/finance", icon: CircleDollarSign },
  { label: "Активность", href: "/dashboard/activity", icon: Activity },
  { label: "Уведомления", href: "/dashboard/notifications", icon: Bell },
  { label: "Настройки", href: "/dashboard/settings/profile", icon: Settings },
];

export function AppShell({ children, user, unreadCount }: { children: React.ReactNode; user: { name: string; email: string; role: string }; unreadCount: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="app-grid">
      <div className="mobile-overlay" data-open={open} onClick={() => setOpen(false)} />
      <aside className="sidebar flex flex-col p-4" data-open={open}>
        <div className="mb-7 flex h-11 items-center justify-between px-2">
          <Link href="/dashboard" className="flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-lg bg-[#315bea] text-sm font-black">CF</span><span className="text-[17px] font-bold tracking-tight">ClientFlow</span></Link>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Закрыть меню"><X className="size-5" /></button>
        </div>
        <nav className="space-y-1">
          {navigation.map((item) => {
            const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href.replace("/profile", ""));
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex h-11 items-center gap-3 rounded-[10px] px-3 text-sm font-medium text-[var(--sidebar-muted)] transition hover:bg-white/7 hover:text-white", active && "bg-white/10 text-white")}><item.icon className="size-[18px]" /><span className="flex-1">{item.label}</span>{item.label === "Уведомления" && unreadCount > 0 && <span className="rounded-full bg-[#315bea] px-2 py-0.5 text-[10px] font-bold text-white">{unreadCount}</span>}</Link>;
          })}
        </nav>
        <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3"><p className="truncate text-sm font-semibold">{user.name}</p><p className="mt-0.5 truncate text-xs text-[var(--sidebar-muted)]">{user.role}</p></div>
      </aside>
      <main className="app-main">
        <Topbar user={user} unreadCount={unreadCount} onMenu={() => setOpen(true)} menuButton={<Menu className="size-5" />} />
        <div className="page-wrap">{children}</div>
      </main>
    </div>
  );
}
