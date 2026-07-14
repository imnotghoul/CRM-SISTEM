"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { updateAppearanceAction } from "@/actions/settings";
import { Button } from "@/components/ui/button";

const themes = [
  ["light", "Светлая", "Яркий фон и тёмный текст"],
  ["dark", "Тёмная", "Комфортно при слабом освещении"],
  ["system", "Системная", "Следует настройкам устройства"],
] as const;

export function AppearanceForm({ initialTheme, compactMode }: { initialTheme: string; compactMode: boolean }) {
  const { setTheme } = useTheme();
  const [theme, setValue] = useState(initialTheme);
  return <form action={updateAppearanceAction} className="space-y-6"><div className="grid gap-3 sm:grid-cols-3">{themes.map(([value, label, description]) => <label key={value} className={`cursor-pointer rounded-xl border p-4 ${theme === value ? "border-[var(--primary)] ring-2 ring-[var(--primary-soft)]" : ""}`}><input type="radio" name="theme" value={value} checked={theme === value} onChange={() => { setValue(value); setTheme(value); }} className="sr-only" /><span className="font-semibold">{label}</span><span className="mt-1 block text-xs text-[var(--muted)]">{description}</span><span className={`mt-4 block h-16 rounded-lg border ${value === "dark" ? "bg-[#101827]" : value === "light" ? "bg-white" : "bg-gradient-to-r from-white to-[#101827]"}`} /></label>)}</div><label className="flex items-center justify-between gap-4 rounded-xl border p-4"><span><span className="block font-semibold">Компактные таблицы</span><span className="text-sm text-[var(--muted)]">Уменьшает вертикальные отступы в списках.</span></span><input type="checkbox" name="compactMode" defaultChecked={compactMode} className="size-5" /></label><Button>Сохранить</Button></form>;
}
