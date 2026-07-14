"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";

export async function markNotificationReadAction(id: string) {
  const context = await requireTenant();
  await prisma.notification.updateMany({ where: { id, userId: context.userId, organizationId: context.organizationId }, data: { readAt: new Date() } });
  revalidatePath("/dashboard/notifications");
}

export async function markAllNotificationsReadAction() {
  const context = await requireTenant();
  await prisma.notification.updateMany({ where: { userId: context.userId, organizationId: context.organizationId, readAt: null }, data: { readAt: new Date() } });
  revalidatePath("/dashboard/notifications");
}

export async function deleteNotificationAction(id: string) {
  const context = await requireTenant();
  await prisma.notification.deleteMany({ where: { id, userId: context.userId, organizationId: context.organizationId } });
  revalidatePath("/dashboard/notifications");
}
