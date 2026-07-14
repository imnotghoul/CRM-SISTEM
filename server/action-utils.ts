import type { ActivityAction, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { TenantContext } from "@/server/context";

export type FormState = { error?: string; success?: string; fieldErrors?: Record<string, string[]> };

export function formValues(formData: FormData): Record<string, FormDataEntryValue> {
  return Object.fromEntries(formData.entries());
}

export async function logActivity(
  context: TenantContext,
  input: { action: ActivityAction; entityType: string; entityId?: string; title: string; details?: Prisma.InputJsonValue },
) {
  await prisma.activityLog.create({
    data: {
      ...input,
      organizationId: context.organizationId,
      userId: context.userId,
    },
  });
}

export function messageFromError(error: unknown) {
  if (error instanceof Error && error.message.length < 180) return error.message;
  return "Не удалось выполнить операцию. Попробуйте ещё раз.";
}
