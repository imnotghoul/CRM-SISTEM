"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Bell, ChevronDown, LogOut, Moon, Search, Settings, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { GlobalSearch } from "@/components/global-search";

export function Topbar({ user, unreadCount, onMenu, menuButton }: { user: { name: string; email: string; role: string }; unreadCount: number; onMenu: () => void; menuButton: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center gap-3 border-b bg-[var(--surface)] px-4 sm:px-6 lg:px-8">
      <button onClick={onMenu} className="focus-ring grid size-10 place-items-center rounded-lg hover:bg-[var(--surface-muted)] lg:hidden" aria-label="Открыть меню">{menuButton}</button>
      <button onClick={() => setSearchOpen(true)} className="focus-ring flex h-10 min-w-0 max-w-xl flex-1 items-center gap-2 rounded-[10px] border bg-[var(--background)] px-3 text-left text-sm text-[var(--muted)]"><Search className="size-4 shrink-0" /><span className="truncate">Поиск клиентов, сделок, задач...</span><kbd className="ml-auto hidden rounded border bg-[var(--surface)] px-1.5 py-0.5 text-[10px] sm:block">Ctrl K</kbd></button>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="focus-ring grid size-10 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-muted)]" aria-label="Сменить тему">{resolvedTheme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}</button>
        <Link href="/dashboard/notifications" className="focus-ring relative grid size-10 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-muted)]"><Bell className="size-[18px]" />{unreadCount > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-[#c43d4b] ring-2 ring-[var(--surface)]" />}</Link>
        <div className="relative">
          <button onClick={() => setProfileOpen(!profileOpen)} className="focus-ring flex items-center gap-2 rounded-[10px] p-1.5 hover:bg-[var(--surface-muted)]"><Avatar name={user.name} size="sm" /><span className="hidden max-w-28 truncate text-sm font-semibold md:block">{user.name}</span><ChevronDown className="hidden size-4 text-[var(--muted)] md:block" /></button>
          {profileOpen && <div className="absolute right-0 top-12 w-60 overflow-hidden rounded-xl border bg-[var(--surface)] p-2 shadow-xl"><div className="border-b px-3 py-2.5"><p className="truncate text-sm font-semibold">{user.name}</p><p className="truncate text-xs text-[var(--muted)]">{user.email}</p></div><Link href="/dashboard/settings/profile" className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface-muted)]"><Settings className="size-4" />Настройки</Link><button onClick={() => signOut({ callbackUrl: "/login" })} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#c43d4b] hover:bg-red-50 dark:hover:bg-red-950"><LogOut className="size-4" />Выйти</button></div>}
        </div>
      </div>
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
