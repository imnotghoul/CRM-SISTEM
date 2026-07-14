"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { InvoiceStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { invoiceSchema, paymentSchema } from "@/schemas/invoice";
import { requireRole, requireTenant } from "@/server/context";
import { formValues, logActivity } from "@/server/action-utils";
import { assertOrganizationReferences } from "@/server/tenant-guards";
import { z } from "zod";

async function nextInvoiceNumber(organizationId: string) {
  const year = new Date().getFullYear();
  const count = await prisma.invoice.count({ where: { organizationId, createdAt: { gte: new Date(year, 0, 1) } } });
  return `CF-${year}-${String(count + 1).padStart(4, "0")}`;
}

export async function createInvoiceAction(formData: FormData) {
  const context = await requireTenant();
  requireRole(context, ["OWNER", "ADMIN"]);
  const parsed = invoiceSchema.parse(formValues(formData));
  await assertOrganizationReferences(context.organizationId, { clientId: parsed.clientId, dealId: parsed.dealId || null });
  const invoice = await prisma.invoice.create({ data: { ...parsed, description: parsed.description || null, dealId: parsed.dealId || null, issuedAt: new Date(parsed.issuedAt), dueAt: new Date(parsed.dueAt), number: await nextInvoiceNumber(context.organizationId), organizationId: context.organizationId } });
  await logActivity(context, { action: "CREATED", entityType: "invoice", entityId: invoice.id, title: `Выставлен счёт ${invoice.number}` });
  revalidatePath("/dashboard/invoices");
  redirect(`/dashboard/invoices/${invoice.id}?created=1`);
}

export async function updateInvoiceAction(id: string, formData: FormData) {
  const context = await requireTenant();
  requireRole(context, ["OWNER", "ADMIN"]);
  const current = await prisma.invoice.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, number: true } });
  if (!current) throw new Error("Счёт не найден");
  const parsed = invoiceSchema.parse(formValues(formData));
  await assertOrganizationReferences(context.organizationId, { clientId: parsed.clientId, dealId: parsed.dealId || null });
  await prisma.invoice.update({ where: { id }, data: { ...parsed, description: parsed.description || null, dealId: parsed.dealId || null, issuedAt: new Date(parsed.issuedAt), dueAt: new Date(parsed.dueAt), paidAt: parsed.status === "PAID" ? new Date() : undefined } });
  await logActivity(context, { action: "UPDATED", entityType: "invoice", entityId: id, title: `Обновлён счёт ${current.number}` });
  revalidatePath("/dashboard/invoices");
  redirect(`/dashboard/invoices/${id}?updated=1`);
}

export async function registerPaymentAction(formData: FormData) {
  const context = await requireTenant();
  requireRole(context, ["OWNER", "ADMIN"]);
  const parsed = paymentSchema.parse(formValues(formData));
  const invoice = await prisma.invoice.findFirst({ where: { id: parsed.invoiceId, organizationId: context.organizationId }, include: { payments: true } });
  if (!invoice) throw new Error("Счёт не найден");
  const paidBefore = invoice.payments.reduce((sum, payment) => sum + Number(payment.amount), 0);
  const totalPaid = paidBefore + parsed.amount;
  await prisma.$transaction([
    prisma.payment.create({ data: { amount: parsed.amount, method: parsed.method, note: parsed.note || null, currency: invoice.currency, organizationId: context.organizationId, invoiceId: invoice.id, clientId: invoice.clientId, recordedById: context.userId } }),
    prisma.invoice.update({ where: { id: invoice.id }, data: { status: totalPaid >= Number(invoice.amount) ? "PAID" : "PARTIALLY_PAID", paidAt: totalPaid >= Number(invoice.amount) ? new Date() : null } }),
  ]);
  await logActivity(context, { action: "PAYMENT_RECEIVED", entityType: "invoice", entityId: invoice.id, title: `Получена оплата по счёту ${invoice.number}`, details: { amount: parsed.amount, currency: invoice.currency } });
  revalidatePath(`/dashboard/invoices/${invoice.id}`);
  revalidatePath("/dashboard/finance");
}

export async function refreshOverdueInvoices(organizationId: string) {
  await prisma.invoice.updateMany({ where: { organizationId, dueAt: { lt: new Date() }, status: { in: ["SENT", "PARTIALLY_PAID"] } }, data: { status: "OVERDUE" } });
}

export async function updateInvoiceStatusAction(id: string, status: InvoiceStatus) {
  const context = await requireTenant();
  requireRole(context, ["OWNER", "ADMIN"]);
  status = z.enum(["DRAFT", "SENT", "PAID", "PARTIALLY_PAID", "OVERDUE", "CANCELLED"]).parse(status);
  const invoice = await prisma.invoice.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, number: true } });
  if (!invoice) throw new Error("Счёт не найден");
  await prisma.invoice.update({ where: { id }, data: { status, paidAt: status === "PAID" ? new Date() : undefined } });
  await logActivity(context, { action: "STATUS_CHANGED", entityType: "invoice", entityId: id, title: `Статус счёта ${invoice.number} изменён`, details: { status } });
  revalidatePath(`/dashboard/invoices/${id}`);
  revalidatePath("/dashboard/invoices");
}

export async function deleteInvoiceAction(id: string) {
  const context = await requireTenant();
  requireRole(context, ["OWNER", "ADMIN"]);
  const invoice = await prisma.invoice.findFirst({ where: { id, organizationId: context.organizationId }, select: { id: true, number: true } });
  if (!invoice) throw new Error("Счёт не найден");
  await prisma.invoice.delete({ where: { id } });
  await logActivity(context, { action: "DELETED", entityType: "invoice", entityId: id, title: `Удалён счёт ${invoice.number}` });
  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices?deleted=1");
}
