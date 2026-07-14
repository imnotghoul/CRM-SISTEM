import { prisma } from "@/lib/prisma";

export async function assertOrganizationReferences(organizationId: string, references: { userId?: string | null; clientId?: string | null; dealId?: string | null }) {
  const [member, client, deal] = await Promise.all([
    references.userId ? prisma.organizationMember.findUnique({ where: { organizationId_userId: { organizationId, userId: references.userId } }, select: { id: true } }) : Promise.resolve({ id: "unused" }),
    references.clientId ? prisma.client.findFirst({ where: { id: references.clientId, organizationId }, select: { id: true } }) : Promise.resolve({ id: "unused" }),
    references.dealId ? prisma.deal.findFirst({ where: { id: references.dealId, organizationId }, select: { id: true, clientId: true } }) : Promise.resolve({ id: "unused", clientId: null as string | null }),
  ]);
  if (references.userId && !member) throw new Error("Участник не найден в организации");
  if (references.clientId && !client) throw new Error("Клиент не найден в организации");
  if (references.dealId && !deal) throw new Error("Сделка не найдена в организации");
  if (references.clientId && references.dealId && deal && "clientId" in deal && deal.clientId !== references.clientId) throw new Error("Сделка не принадлежит выбранному клиенту");
}
