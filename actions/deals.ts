"use server";

import type { DealStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { dealSchema } from "@/schemas/deal";
import { requireTenant } from "@/server/context";
import { formValues, logActivity } from "@/server/action-utils";
import { assertOrganizationReferences } from "@/server/tenant-guards";
import { z } from "zod";

function dealData(formData: FormData) {
  const parsed = dealSchema.parse(formValues(formData));
  return { ...parsed, managerId: parsed.managerId || null, description: parsed.description || null, expectedCloseAt: parsed.expectedCloseAt ? new Date(parsed.expectedCloseAt) : null };
}

export async function createDealAction(formData: FormData) {
  const context = await requireTenant();
  const data = dealData(formData);
  await assertOrganizationReferences(context.organizationId, { clientId: data.clientId, userId: data.managerId });
  const deal = await prisma.deal.create({ data: { ...data, organizationId: context.organizationId } });
  if (deal.managerId && deal.managerId !== context.userId) await prisma.notification.create({ data: { type: "DEAL_UPDATE", title: "Вам назначена сделка", message: deal.title, href: `/dashboard/deals/${deal.id}`, organizationId: context.organizationId, userId: deal.managerId } });
  await logActivity(context, { action: "CREATED", entityType: "deal", entityId: deal.id, title: `Создана сделка «${deal.title}»` });
  revalidatePath("/dashboard/deals");
  redirect(`/dashboard/deals/${deal.id}?created=1`);
}

export async function updateDealAction(id: string, formData: FormData) {
  const context = await requireTenant();
  const current = await prisma.deal.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, status: true } });
  if (!current) throw new Error("Сделка не найдена");
  const data = dealData(formData);
  await assertOrganizationReferences(context.organizationId, { clientId: data.clientId, userId: data.managerId });
  const deal = await prisma.deal.update({ where: { id }, data });
  await logActivity(context, { action: current.status === deal.status ? "UPDATED" : "STATUS_CHANGED", entityType: "deal", entityId: id, title: `Обновлена сделка «${deal.title}»`, details: { from: current.status, to: deal.status } });
  revalidatePath("/dashboard/deals");
  redirect(`/dashboard/deals/${id}?updated=1`);
}

export async function updateDealStatusAction(id: string, status: DealStatus, position = 0) {
  const context = await requireTenant();
  status = z.enum(["NEW", "CONTACTED", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "WON", "LOST"]).parse(status);
  position = z.number().int().min(0).max(10000).parse(position);
  const current = await prisma.deal.findFirst({ where: { id, organizationId: context.organizationId }, select: { status: true, title: true } });
  if (!current) throw new Error("Сделка не найдена");
  await prisma.deal.update({ where: { id }, data: { status, position, ...(status === "WON" || status === "LOST" ? { closedAt: new Date() } : { closedAt: null }) } });
  await logActivity(context, { action: "STATUS_CHANGED", entityType: "deal", entityId: id, title: `Статус сделки «${current.title}» изменён`, details: { from: current.status, to: status } });
  revalidatePath("/dashboard/deals/kanban");
}

export async function deleteDealAction(id: string) {
  const context = await requireTenant();
  const deal = await prisma.deal.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, title: true } });
  if (!deal) throw new Error("Сделка не найдена");
  await prisma.deal.delete({ where: { id } });
  await logActivity(context, { action: "DELETED", entityType: "deal", entityId: id, title: `Удалена сделка «${deal.title}»` });
  revalidatePath("/dashboard/deals");
  redirect("/dashboard/deals?deleted=1");
}
