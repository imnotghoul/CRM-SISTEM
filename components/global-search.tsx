"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/form-controls";

type Results = { clients: { id: string; firstName: string; lastName: string | null; company: string | null }[]; deals: { id: string; title: string; status: string }[]; tasks: { id: string; title: string; status: string }[]; invoices: { id: string; number: string; status: string }[] };
const empty: Results = { clients: [], deals: [], tasks: [], invoices: [] };

export function GlobalSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Results>(empty);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);
  useEffect(() => {
    if (query.trim().length < 2) { setResults(empty); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try { const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal }); if (response.ok) setResults(await response.json() as Results); } finally { setLoading(false); }
    }, 350);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [query]);
  if (!open) return null;
  const total = Object.values(results).reduce((sum, group) => sum + group.length, 0);
  const section = (title: string, items: { id: string; label: string; meta: string; href: string }[]) => items.length > 0 && <div><p className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">{title}</p>{items.map((item) => <Link key={item.id} href={item.href} onClick={onClose} className="flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--surface-muted)]"><span className="truncate font-medium">{item.label}</span><span className="shrink-0 text-xs text-[var(--muted)]">{item.meta}</span></Link>)}</div>;
  return <div className="fixed inset-0 z-50 bg-slate-950/50 p-4 pt-[10vh]" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border bg-[var(--surface)] shadow-2xl"><div className="flex items-center gap-3 border-b p-4"><Search className="size-5 text-[var(--muted)]" /><Input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Введите не менее двух символов" className="h-10 border-0 px-0 shadow-none outline-none" /><button onClick={onClose}><X className="size-5 text-[var(--muted)]" /></button></div><div className="max-h-[55vh] overflow-y-auto p-2">{loading && <p className="p-8 text-center text-sm text-[var(--muted)]">Ищем…</p>}{!loading && query.length >= 2 && total === 0 && <p className="p-8 text-center text-sm text-[var(--muted)]">Ничего не найдено</p>}{section("Клиенты", results.clients.map((item) => ({ id: item.id, label: `${item.firstName} ${item.lastName ?? ""}`, meta: item.company ?? "Клиент", href: `/dashboard/clients/${item.id}` })))}{section("Сделки", results.deals.map((item) => ({ id: item.id, label: item.title, meta: item.status, href: `/dashboard/deals/${item.id}` })))}{section("Задачи", results.tasks.map((item) => ({ id: item.id, label: item.title, meta: item.status, href: `/dashboard/tasks/${item.id}` })))}{section("Счета", results.invoices.map((item) => ({ id: item.id, label: item.number, meta: item.status, href: `/dashboard/invoices/${item.id}` })))}</div></div></div>;
}
