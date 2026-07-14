"use client";

import Link from "next/link";
import { DndContext, PointerSensor, useDraggable, useDroppable, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import type { DealStatus } from "@prisma/client";
import { useState, useTransition } from "react";
import { updateDealStatusAction } from "@/actions/deals";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { dealStatusLabels } from "@/lib/constants";
import { cn, formatMoney } from "@/lib/utils";

type DealCard = { id: string; title: string; amount: number; currency: string; status: DealStatus; priority: string; probability: number; client: { firstName: string; lastName: string | null; company: string | null }; manager: { name: string } | null };
const columns: DealStatus[] = ["NEW", "CONTACTED", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "WON", "LOST"];

export function KanbanBoard({ initialDeals }: { initialDeals: DealCard[] }) {
  const [deals, setDeals] = useState(initialDeals); const [, startTransition] = useTransition(); const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  function onDragEnd(event: DragEndEvent) { const id = String(event.active.id); const over = event.over?.id ? String(event.over.id) : ""; if (!over.startsWith("column-")) return; const status = over.replace("column-", "") as DealStatus; const previous = deals; setDeals((items) => items.map((d) => d.id === id ? { ...d, status } : d)); startTransition(async () => { try { await updateDealStatusAction(id, status); } catch { setDeals(previous); } }); }
  return <DndContext sensors={sensors} onDragEnd={onDragEnd}><div className="flex gap-4 overflow-x-auto pb-5">{columns.map((status) => <KanbanColumn key={status} status={status} deals={deals.filter((d) => d.status === status)} />)}</div></DndContext>;
}
function KanbanColumn({ status, deals }: { status: DealStatus; deals: DealCard[] }) { const { setNodeRef, isOver } = useDroppable({ id: `column-${status}` }); const total = deals.reduce((sum, d) => sum + d.amount, 0); return <div ref={setNodeRef} className={cn("w-[300px] shrink-0 rounded-xl bg-[var(--surface-muted)] p-3 transition", isOver && "ring-2 ring-[var(--primary)]")}><div className="mb-3 flex items-center justify-between px-1"><div className="flex items-center gap-2"><span className="font-bold">{dealStatusLabels[status]}</span><Badge>{deals.length}</Badge></div><span className="text-xs font-semibold text-[var(--muted)]">{formatMoney(total)}</span></div><div className="min-h-28 space-y-3">{deals.map((deal) => <KanbanCard key={deal.id} deal={deal} />)}{deals.length === 0 && <div className="grid min-h-24 place-items-center rounded-lg border border-dashed text-xs text-[var(--muted)]">Перетащите сделку сюда</div>}</div></div>; }
function KanbanCard({ deal }: { deal: DealCard }) { const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: deal.id }); return <div ref={setNodeRef} style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }} className={cn("rounded-xl border bg-[var(--surface)] p-4 shadow-sm", isDragging && "z-50 opacity-70 shadow-xl")} {...listeners} {...attributes}><Link href={`/dashboard/deals/${deal.id}`} onPointerDown={(e) => e.stopPropagation()} className="font-semibold leading-snug hover:text-[var(--primary)]">{deal.title}</Link><p className="mt-3 text-lg font-bold">{formatMoney(deal.amount, deal.currency)}</p><div className="mt-3 flex items-center justify-between gap-2"><div className="flex min-w-0 items-center gap-2"><Avatar name={deal.client.company ?? deal.client.firstName} size="sm" /><span className="truncate text-xs text-[var(--muted)]">{deal.client.company ?? deal.client.firstName}</span></div><span className="text-xs font-semibold text-[var(--muted)]">{deal.probability}%</span></div></div>; }
