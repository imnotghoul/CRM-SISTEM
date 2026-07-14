import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { deleteTaskAction, updateTaskAction } from "@/actions/tasks";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { ConfirmActionButton } from "@/components/confirm-action-button";
import { TaskForm } from "@/components/forms/task-form";

export default async function TaskPage({ params }: { params: Promise<{ id: string }> }) { const ctx = await requireTenant(); const { id } = await params; const [task, clients, deals, users] = await Promise.all([prisma.task.findFirst({ where: { id, organizationId: ctx.organizationId } }), prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true } }), prisma.deal.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, title: true } }), prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true } })]); if (!task) notFound(); return <><PageHeader title={task.title} description="Карточка задачи" actions={<ConfirmActionButton action={deleteTaskAction.bind(null, id)}><Trash2 className="size-4" />Удалить</ConfirmActionButton>} /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><TaskForm action={updateTaskAction.bind(null, id)} task={task} clients={clients} deals={deals} users={users} /></CardContent></Card></>; }
