import { notFound } from "next/navigation";
import { updateClientAction } from "@/actions/clients";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ClientForm } from "@/components/forms/client-form";

export default async function EditClientPage({ params }: { params: Promise<{ id: string }> }) { const ctx = await requireTenant(); const { id } = await params; const [client, managers] = await Promise.all([prisma.client.findFirst({ where: { id, organizationId: ctx.organizationId } }), prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true } })]); if (!client) notFound(); return <><PageHeader title={`Редактирование: ${client.firstName}`} description="Изменения появятся в журнале активности." /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><ClientForm action={updateClientAction.bind(null, id)} client={client} managers={managers} /></CardContent></Card></>; }
