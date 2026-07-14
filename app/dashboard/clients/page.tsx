import Link from "next/link";
import { Prisma, type ClientStatus } from "@prisma/client";
import { Download, Plus, Search, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form-controls";
import { EmptyState } from "@/components/ui/empty-state";
import { ClientList } from "@/components/clients/client-list";

export const metadata = { title: "Клиенты" };
type Props = { searchParams: Promise<{ q?: string; status?: string; page?: string; sort?: string }> };
export default async function ClientsPage({ searchParams }: Props) {
  const ctx = await requireTenant(); const params = await searchParams; const page = Math.max(1, Number(params.page) || 1); const take = 10;
  const query = params.q?.trim().slice(0, 80) ?? ""; const status = ["LEAD", "ACTIVE", "INACTIVE", "VIP", "BLOCKED"].includes(params.status ?? "") ? params.status as ClientStatus : undefined;
  const text = query ? { contains: query, mode: Prisma.QueryMode.insensitive } : undefined;
  const where: Prisma.ClientWhereInput = { organizationId: ctx.organizationId, ...(status ? { status } : {}), ...(text ? { OR: [{ firstName: text }, { lastName: text }, { company: text }, { email: text }, { phone: text }] } : {}) };
  const [clients, total] = await Promise.all([prisma.client.findMany({ where, include: { manager: { select: { name: true } } }, orderBy: params.sort === "name" ? { firstName: "asc" } : { createdAt: "desc" }, skip: (page - 1) * take, take }), prisma.client.count({ where })]);
  const pages = Math.ceil(total / take);
  return <><PageHeader title="Клиенты" description={`${total} контактов в вашей организации`} actions={<><a href="/api/clients/export" className={buttonStyles({ variant: "secondary" })}><Download className="size-4" />CSV</a><Link href="/dashboard/clients/new" className={buttonStyles()}><Plus className="size-4" />Добавить клиента</Link></>} /><Card><form className="flex flex-col gap-3 border-b p-4 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-3.5 size-4 text-[var(--muted)]" /><Input name="q" defaultValue={query} className="pl-9" placeholder="Имя, компания, email или телефон" /></div><Select name="status" defaultValue={status ?? ""} className="sm:w-44"><option value="">Все статусы</option><option value="LEAD">Лиды</option><option value="ACTIVE">Активные</option><option value="INACTIVE">Неактивные</option><option value="VIP">VIP</option><option value="BLOCKED">Заблокированные</option></Select><Select name="sort" defaultValue={params.sort ?? "new"} className="sm:w-44"><option value="new">Сначала новые</option><option value="name">По имени</option></Select><button className={buttonStyles({ variant: "secondary" })}>Применить</button></form>{clients.length ? <ClientList clients={clients} /> : <EmptyState icon={Users} title="Клиентов не найдено" description={query || status ? "Измените параметры поиска или очистите фильтры." : "Добавьте первого клиента, чтобы начать вести историю отношений."} action={<Link href="/dashboard/clients/new" className={buttonStyles()}>Добавить клиента</Link>} />}{pages > 1 && <div className="flex items-center justify-between border-t p-4 text-sm"><span className="text-[var(--muted)]">Страница {page} из {pages}</span><div className="flex gap-2">{page > 1 && <Link className={buttonStyles({ variant: "secondary", size: "sm" })} href={{ query: { ...params, page: page - 1 } }}>Назад</Link>}{page < pages && <Link className={buttonStyles({ variant: "secondary", size: "sm" })} href={{ query: { ...params, page: page + 1 } }}>Далее</Link>}</div></div>}</Card></>;
}
