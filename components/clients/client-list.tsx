"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import type { ClientStatus } from "@prisma/client";
import { bulkDeleteClientsAction } from "@/actions/clients";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/utils";

type Row = { id: string; firstName: string; lastName: string | null; company: string | null; email: string | null; phone: string | null; status: ClientStatus; manager: { name: string } | null; createdAt: Date };
export function ClientList({ clients }: { clients: Row[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, startTransition] = useTransition();
  const all = clients.length > 0 && selected.length === clients.length;
  const toggle = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  return <>{selected.length > 0 && <div className="flex items-center justify-between border-b bg-[var(--primary-soft)] px-5 py-3 text-sm"><span className="font-semibold">Выбрано: {selected.length}</span><Button size="sm" variant="danger" disabled={pending} onClick={() => { if (!window.confirm(`Удалить клиентов: ${selected.length}?`)) return; startTransition(async () => { await bulkDeleteClientsAction(selected); setSelected([]); }); }}><Trash2 className="size-4" />Удалить</Button></div>}<div className="desktop-table overflow-x-auto"><table className="w-full min-w-[900px] border-collapse text-left text-sm"><thead><tr className="border-b bg-[var(--surface-muted)] text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"><th className="w-12 px-5 py-3"><input type="checkbox" checked={all} onChange={() => setSelected(all ? [] : clients.map((client) => client.id))} aria-label="Выбрать всех" /></th><th className="px-3 py-3">Клиент</th><th className="px-3 py-3">Контакты</th><th className="px-3 py-3">Статус</th><th className="px-3 py-3">Ответственный</th><th className="px-3 py-3">Добавлен</th></tr></thead><tbody className="divide-y">{clients.map((client) => <tr key={client.id} className="hover:bg-[var(--surface-muted)]"><td className="px-5 py-3"><input type="checkbox" checked={selected.includes(client.id)} onChange={() => toggle(client.id)} aria-label={`Выбрать ${client.firstName}`} /></td><td className="px-3 py-3"><Link href={`/dashboard/clients/${client.id}`} className="flex items-center gap-3"><Avatar name={`${client.firstName} ${client.lastName ?? ""}`} size="sm" /><span><span className="block font-semibold">{client.firstName} {client.lastName}</span><span className="text-xs text-[var(--muted)]">{client.company ?? "Без компании"}</span></span></Link></td><td className="px-3 py-3"><p>{client.email ?? "—"}</p><p className="text-xs text-[var(--muted)]">{client.phone ?? "Телефон не указан"}</p></td><td className="px-3 py-3"><StatusBadge type="client" status={client.status} /></td><td className="px-3 py-3">{client.manager?.name ?? "Не назначен"}</td><td className="px-3 py-3 text-[var(--muted)]">{formatDate(client.createdAt)}</td></tr>)}</tbody></table></div><div className="mobile-cards divide-y">{clients.map((client) => <Link key={client.id} href={`/dashboard/clients/${client.id}`} className="p-4"><div className="flex items-start gap-3"><Avatar name={`${client.firstName} ${client.lastName ?? ""}`} /><div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="font-semibold">{client.firstName} {client.lastName}</p><StatusBadge type="client" status={client.status} /></div><p className="mt-1 text-sm text-[var(--muted)]">{client.company ?? client.email ?? "Без компании"}</p><p className="mt-3 text-xs text-[var(--muted)]">{client.manager?.name ?? "Не назначен"} · {formatDate(client.createdAt)}</p></div></div></Link>)}</div></>;
}
