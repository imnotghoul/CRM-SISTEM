import { addDays, startOfDay } from "date-fns";
import { prisma } from "@/lib/prisma";

export async function syncDueNotifications(organizationId: string, userId: string) {
  const now = new Date();
  const tomorrow = addDays(now, 1);
  const [tasks, invoices, recent] = await Promise.all([
    prisma.task.findMany({ where: { organizationId, assigneeId: userId, status: { in: ["TODO", "IN_PROGRESS"] }, dueAt: { lte: tomorrow } }, select: { id: true, title: true, dueAt: true }, take: 20 }),
    prisma.invoice.findMany({ where: { organizationId, status: { in: ["SENT", "PARTIALLY_PAID", "OVERDUE"] }, dueAt: { lte: addDays(now, 3) } }, select: { id: true, number: true, dueAt: true }, take: 20 }),
    prisma.notification.findMany({ where: { organizationId, userId, createdAt: { gte: startOfDay(now) } }, select: { href: true, title: true } }),
  ]);
  const keys = new Set(recent.map((n) => `${n.title}:${n.href}`));
  const data = [
    ...tasks.map((task) => ({ type: "TASK_DUE" as const, title: task.dueAt && task.dueAt < now ? "Задача просрочена" : "Срок задачи приближается", message: task.title, href: `/dashboard/tasks/${task.id}`, organizationId, userId })),
    ...invoices.map((invoice) => ({ type: "INVOICE_OVERDUE" as const, title: invoice.dueAt < now ? "Счёт просрочен" : "Срок оплаты приближается", message: `Счёт ${invoice.number}`, href: `/dashboard/invoices/${invoice.id}`, organizationId, userId })),
  ].filter((item) => !keys.has(`${item.title}:${item.href}`));
  if (data.length) await prisma.notification.createMany({ data });
}
