import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import type { OrganizationRole } from "@prisma/client";
import { authOptions } from "@/server/auth";

export type TenantContext = {
  userId: string;
  organizationId: string;
  role: OrganizationRole;
  userName: string;
};

export async function requireTenant(): Promise<TenantContext> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || !session.user.organizationId) redirect("/login");
  return {
    userId: session.user.id,
    organizationId: session.user.organizationId,
    role: session.user.role,
    userName: session.user.name ?? "Пользователь",
  };
}

export function requireRole(context: TenantContext, allowed: OrganizationRole[]) {
  if (!allowed.includes(context.role)) throw new Error("Недостаточно прав для выполнения операции");
}

export function canManageMembers(role: OrganizationRole) {
  return role === "OWNER" || role === "ADMIN";
}
