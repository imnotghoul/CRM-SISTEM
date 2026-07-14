"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/schemas/task";
import { requireTenant } from "@/server/context";
import { formValues, logActivity } from "@/server/action-utils";
import { assertOrganizationReferences } from "@/server/tenant-guards";

function taskData(formData: FormData) {
  const parsed = taskSchema.parse(formValues(formData));
  return { ...parsed, description: parsed.description || null, dueAt: parsed.dueAt ? new Date(parsed.dueAt) : null, assigneeId: parsed.assigneeId || null, clientId: parsed.clientId || null, dealId: parsed.dealId || null, completedAt: parsed.status === "DONE" ? new Date() : null };
}

export async function createTaskAction(formData: FormData) {
  const context = await requireTenant();
  const data = taskData(formData);
  await assertOrganizationReferences(context.organizationId, { userId: data.assigneeId, clientId: data.clientId, dealId: data.dealId });
  const task = await prisma.task.create({ data: { ...data, organizationId: context.organizationId, creatorId: context.userId } });
  if (task.assigneeId && task.assigneeId !== context.userId) await prisma.notification.create({ data: { type: "TASK_DUE", title: "Вам назначена задача", message: task.title, href: `/dashboard/tasks/${task.id}`, organizationId: context.organizationId, userId: task.assigneeId } });
  await logActivity(context, { action: "CREATED", entityType: "task", entityId: task.id, title: `Создана задача «${task.title}»` });
  revalidatePath("/dashboard/tasks");
  redirect(`/dashboard/tasks/${task.id}?created=1`);
}

export async function updateTaskAction(id: string, formData: FormData) {
  const context = await requireTenant();
  const existing = await prisma.task.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true } });
  if (!existing) throw new Error("Задача не найдена");
  const data = taskData(formData);
  await assertOrganizationReferences(context.organizationId, { userId: data.assigneeId, clientId: data.clientId, dealId: data.dealId });
  const task = await prisma.task.update({ where: { id }, data });
  await logActivity(context, { action: "UPDATED", entityType: "task", entityId: id, title: `Обновлена задача «${task.title}»` });
  revalidatePath("/dashboard/tasks");
  redirect(`/dashboard/tasks/${id}?updated=1`);
}

export async function completeTaskAction(id: string) {
  const context = await requireTenant();
  const task = await prisma.task.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, title: true } });
  if (!task) throw new Error("Задача не найдена");
  await prisma.task.update({ where: { id }, data: { status: "DONE", completedAt: new Date() } });
  await logActivity(context, { action: "STATUS_CHANGED", entityType: "task", entityId: id, title: `Завершена задача «${task.title}»` });
  revalidatePath("/dashboard/tasks");
}

export async function deleteTaskAction(id: string) {
  const context = await requireTenant();
  const task = await prisma.task.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, title: true } });
  if (!task) throw new Error("Задача не найдена");
  await prisma.task.delete({ where: { id } });
  await logActivity(context, { action: "DELETED", entityType: "task", entityId: id, title: `Удалена задача «${task.title}»` });
  revalidatePath("/dashboard/tasks");
  redirect("/dashboard/tasks?deleted=1");
}
