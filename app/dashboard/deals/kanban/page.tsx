import Link from "next/link";
import { List, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { PageHeader } from "@/components/ui/page-header";
import { buttonStyles } from "@/components/ui/button";
import { KanbanBoard } from "@/components/deals/kanban-board";

export const metadata = { title: "Воронка сделок" };
export default async function KanbanPage() { const ctx = await requireTenant(); const deals = await prisma.deal.findMany({ where: { organizationId: ctx.organizationId }, include: { client: { select: { firstName: true, lastName: true, company: true } }, manager: { select: { name: true } } }, orderBy: [{ status: "asc" }, { position: "asc" }, { createdAt: "desc" }] }); return <><PageHeader title="Воронка продаж" description="Перетаскивайте карточки между этапами — статус сохранится автоматически." actions={<><Link href="/dashboard/deals" className={buttonStyles({ variant: "secondary" })}><List className="size-4" />Список</Link><Link href="/dashboard/deals/new" className={buttonStyles()}><Plus className="size-4" />Новая сделка</Link></>} /><KanbanBoard initialDeals={deals.map((d) => ({ ...d, amount: Number(d.amount), currency: d.currency }))} /></>; }
