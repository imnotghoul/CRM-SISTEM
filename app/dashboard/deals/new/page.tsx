import { createDealAction } from "@/actions/deals";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { DealForm } from "@/components/forms/deal-form";

export const metadata = { title: "Новая сделка" };
export default async function NewDealPage({ searchParams }: { searchParams: Promise<{ clientId?: string }> }) { const ctx = await requireTenant(); const params = await searchParams; const [clients, managers] = await Promise.all([prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true }, orderBy: { firstName: "asc" } }), prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true } })]); return <><PageHeader title="Новая сделка" description="Добавьте сумму, вероятность и плановую дату закрытия." /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><DealForm action={createDealAction} clients={clients} managers={managers} clientId={params.clientId} /></CardContent></Card></>; }
