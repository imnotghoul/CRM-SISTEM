import type { OrganizationRole } from "@prisma/client";

export type Permission = "clients:manage" | "deals:manage" | "tasks:manage" | "finance:view" | "invoices:manage" | "members:manage" | "organization:delete";
const permissions: Record<OrganizationRole, ReadonlySet<Permission>> = {
  OWNER: new Set(["clients:manage", "deals:manage", "tasks:manage", "finance:view", "invoices:manage", "members:manage", "organization:delete"]),
  ADMIN: new Set(["clients:manage", "deals:manage", "tasks:manage", "finance:view", "invoices:manage", "members:manage"]),
  MANAGER: new Set(["clients:manage", "deals:manage", "tasks:manage", "finance:view"]),
};
export function hasPermission(role: OrganizationRole, permission: Permission) { return permissions[role].has(permission); }
