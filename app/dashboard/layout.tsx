import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { AppShell } from "@/components/app-shell";

const roleLabels = { OWNER: "Владелец", ADMIN: "Администратор", MANAGER: "Менеджер" } as const;

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const context = await requireTenant();
  const [user, unreadCount] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: context.userId }, select: { name: true, email: true } }),
    prisma.notification.count({ where: { userId: context.userId, organizationId: context.organizationId, readAt: null } }),
  ]);
  return <AppShell user={{ ...user, role: roleLabels[context.role] }} unreadCount={unreadCount}>{children}</AppShell>;
}
