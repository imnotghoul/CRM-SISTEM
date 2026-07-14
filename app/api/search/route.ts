import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";

export async function GET(request: Request) {
  const context = await requireTenant();
  const query = new URL(request.url).searchParams.get("q")?.trim().slice(0, 80) ?? "";
  if (query.length < 2) return NextResponse.json({ clients: [], deals: [], tasks: [], invoices: [] });
  const contains = { contains: query, mode: "insensitive" as const };
  const [clients, deals, tasks, invoices] = await Promise.all([
    prisma.client.findMany({ where: { organizationId: context.organizationId, OR: [{ firstName: contains }, { lastName: contains }, { company: contains }, { email: contains }] }, select: { id: true, firstName: true, lastName: true, company: true }, take: 5 }),
    prisma.deal.findMany({ where: { organizationId: context.organizationId, title: contains }, select: { id: true, title: true, status: true }, take: 5 }),
    prisma.task.findMany({ where: { organizationId: context.organizationId, title: contains }, select: { id: true, title: true, status: true }, take: 5 }),
    prisma.invoice.findMany({ where: { organizationId: context.organizationId, OR: [{ number: contains }, { client: { OR: [{ firstName: contains }, { company: contains }] } }] }, select: { id: true, number: true, status: true }, take: 5 }),
  ]);
  return NextResponse.json({ clients, deals, tasks, invoices });
}
