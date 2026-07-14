import { createInvoiceAction } from "@/actions/invoices";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { InvoiceForm } from "@/components/forms/invoice-form";

export default async function NewInvoicePage() { const ctx = await requireTenant(); const [clients, deals] = await Promise.all([prisma.client.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, firstName: true, lastName: true, company: true } }), prisma.deal.findMany({ where: { organizationId: ctx.organizationId }, select: { id: true, title: true, clientId: true } })]); return <><PageHeader title="Новый счёт" description="Номер будет создан автоматически после сохранения." /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><InvoiceForm action={createInvoiceAction} clients={clients} deals={deals} /></CardContent></Card></>; }
