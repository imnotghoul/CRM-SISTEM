"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { clientSchema } from "@/schemas/client";
import { requireTenant } from "@/server/context";
import { formValues, logActivity } from "@/server/action-utils";
import { assertOrganizationReferences } from "@/server/tenant-guards";
import { z } from "zod";

function clientData(formData: FormData) {
  const parsed = clientSchema.parse(formValues(formData));
  return {
    firstName: parsed.firstName,
    lastName: parsed.lastName || null,
    company: parsed.company || null,
    email: parsed.email ? parsed.email.toLowerCase() : null,
    phone: parsed.phone || null,
    position: parsed.position || null,
    city: parsed.city || null,
    country: parsed.country || null,
    address: parsed.address || null,
    source: parsed.source,
    status: parsed.status,
    managerId: parsed.managerId || null,
    note: parsed.note || null,
    lastContactAt: parsed.lastContactAt ? new Date(parsed.lastContactAt) : null,
  };
}

export async function createClientAction(formData: FormData) {
  const context = await requireTenant();
  const data = clientData(formData);
  await assertOrganizationReferences(context.organizationId, { userId: data.managerId });
  const client = await prisma.client.create({ data: { ...data, organizationId: context.organizationId } });
  if (client.managerId && client.managerId !== context.userId) await prisma.notification.create({ data: { type: "INFO", title: "Вам назначен клиент", message: `${client.firstName} ${client.lastName ?? ""}`.trim(), href: `/dashboard/clients/${client.id}`, organizationId: context.organizationId, userId: client.managerId } });
  await logActivity(context, { action: "CREATED", entityType: "client", entityId: client.id, title: `Создан клиент ${client.firstName} ${client.lastName ?? ""}`.trim() });
  revalidatePath("/dashboard/clients");
  redirect(`/dashboard/clients/${client.id}?created=1`);
}

export async function updateClientAction(id: string, formData: FormData) {
  const context = await requireTenant();
  const existing = await prisma.client.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true } });
  if (!existing) throw new Error("Клиент не найден");
  const data = clientData(formData);
  await assertOrganizationReferences(context.organizationId, { userId: data.managerId });
  const client = await prisma.client.update({ where: { id }, data });
  await logActivity(context, { action: "UPDATED", entityType: "client", entityId: id, title: `Обновлён клиент ${client.firstName}` });
  revalidatePath("/dashboard/clients");
  redirect(`/dashboard/clients/${id}?updated=1`);
}

export async function deleteClientAction(id: string) {
  const context = await requireTenant();
  const client = await prisma.client.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, firstName: true } });
  if (!client) throw new Error("Клиент не найден");
  await prisma.client.delete({ where: { id } });
  await logActivity(context, { action: "DELETED", entityType: "client", entityId: id, title: `Удалён клиент ${client.firstName}` });
  revalidatePath("/dashboard/clients");
}

export async function bulkDeleteClientsAction(ids: string[]) {
  const context = await requireTenant();
  const parsedIds = z.array(z.string().cuid()).max(100).safeParse(ids);
  if (!parsedIds.success || parsedIds.data.length === 0) return;
  const result = await prisma.client.deleteMany({ where: { id: { in: parsedIds.data }, organizationId: context.organizationId } });
  await logActivity(context, { action: "DELETED", entityType: "client", title: `Удалено клиентов: ${result.count}`, details: { count: result.count } });
  revalidatePath("/dashboard/clients");
}
