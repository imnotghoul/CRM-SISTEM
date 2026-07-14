import { notFound, redirect } from "next/navigation";
import { updateInvoiceAction } from "@/actions/invoices";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { InvoiceForm } from "@/components/forms/invoice-form";

export default async function EditInvoicePage({ params }: { params: Promise<{ id: string }> }) { const ctx = await requireTenant(); if (ctx.role === "MANAGER") redirect("/dashboard/invoices"); const { id } = await params; const [invoice, clients, deals] = await Promise.all([prisma.invoice.findFirst({ where: { id, organizationId: ctx.organizationId } }), prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true } }), prisma.deal.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, title: true, clientId: true } })]); if (!invoice) notFound(); return <><PageHeader title={`Редактирование ${invoice.number}`} description="Измените реквизиты и срок оплаты." /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><InvoiceForm action={updateInvoiceAction.bind(null, id)} invoice={invoice} clients={clients} deals={deals} /></CardContent></Card></>; }
