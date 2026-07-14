import { Priority, TaskStatus, TaskType } from "@prisma/client";
import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().trim().min(2, "Укажите название").max(160),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  type: z.nativeEnum(TaskType),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(Priority),
  dueAt: z.string().optional().or(z.literal("")),
  assigneeId: z.string().cuid().optional().or(z.literal("")),
  clientId: z.string().cuid().optional().or(z.literal("")),
  dealId: z.string().cuid().optional().or(z.literal("")),
});
