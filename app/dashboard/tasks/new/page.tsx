import { createTaskAction } from "@/actions/tasks";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { TaskForm } from "@/components/forms/task-form";

export default async function NewTaskPage() { const ctx = await requireTenant(); const [clients, deals, users] = await Promise.all([prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true } }), prisma.deal.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, title: true } }), prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true } })]); return <><PageHeader title="Новая задача" description="Укажите срок, приоритет и связанные данные." /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><TaskForm action={createTaskAction} clients={clients} deals={deals} users={users} /></CardContent></Card></>; }
