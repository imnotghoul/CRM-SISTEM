import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { deleteNotificationAction, markAllNotificationsReadAction, markNotificationReadAction } from "@/actions/notifications";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { syncDueNotifications } from "@/server/notifications";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata = { title: "Уведомления" };

export default async function NotificationsPage() {
  const context = await requireTenant();
  await syncDueNotifications(context.organizationId, context.userId);
  const notifications = await prisma.notification.findMany({
    where: { organizationId: context.organizationId, userId: context.userId },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return <>
    <PageHeader title="Уведомления" description="Сроки, назначения и важные изменения." actions={notifications.some((notification) => !notification.readAt) ? <form action={markAllNotificationsReadAction}><Button variant="secondary"><CheckCheck className="size-4" />Прочитать все</Button></form> : undefined} />
    <Card>{notifications.length ? <div className="divide-y">{notifications.map((notification) => <div key={notification.id} className={`flex gap-4 p-4 sm:px-5 ${!notification.readAt ? "bg-[var(--primary-soft)]/40" : ""}`}><div className={`mt-1 size-2 shrink-0 rounded-full ${notification.readAt ? "bg-[var(--border)]" : "bg-[var(--primary)]"}`} /><div className="min-w-0 flex-1"><p className="font-semibold">{notification.title}</p><p className="mt-1 text-sm text-[var(--muted)]">{notification.message}</p><p className="mt-2 text-xs text-[var(--muted)]">{formatDate(notification.createdAt, true)}</p></div><div className="flex items-start gap-1">{!notification.readAt && <form action={markNotificationReadAction.bind(null, notification.id)}><button className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface)]" title="Отметить прочитанным"><CheckCheck className="size-4" /></button></form>}<form action={deleteNotificationAction.bind(null, notification.id)}><button className="rounded-lg p-2 text-[#c43d4b] hover:bg-[var(--surface)]" title="Удалить"><Trash2 className="size-4" /></button></form></div></div>)}</div> : <EmptyState icon={Bell} title="Уведомлений нет" description="Здесь появятся напоминания о задачах, счетах и новых назначениях." />}</Card>
  </>;
}
