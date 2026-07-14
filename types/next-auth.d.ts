import type { DefaultSession } from "next-auth";
import type { OrganizationRole } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      organizationId: string;
      role: OrganizationRole;
    } & DefaultSession["user"];
  }

  interface User {
    organizationId: string;
    role: OrganizationRole;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId: string;
    organizationId: string;
    role: OrganizationRole;
  }
}
