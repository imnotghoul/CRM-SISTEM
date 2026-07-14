import { notFound } from "next/navigation";
import { updateDealAction } from "@/actions/deals";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { DealForm } from "@/components/forms/deal-form";

export default async function EditDealPage({ params }: { params: Promise<{ id: string }> }) { const ctx = await requireTenant(); const { id } = await params; const [deal, clients, managers] = await Promise.all([prisma.deal.findFirst({ where: { id, organizationId: ctx.organizationId } }), prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true } }), prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true } })]); if (!deal) notFound(); return <><PageHeader title="Редактирование сделки" description={deal.title} /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><DealForm action={updateDealAction.bind(null, id)} deal={deal} clients={clients} managers={managers} /></CardContent></Card></>; }
