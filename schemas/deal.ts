import { Currency, DealStatus, Priority } from "@prisma/client";
import { z } from "zod";

export const dealSchema = z.object({
  title: z.string().trim().min(2, "Укажите название").max(140),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  clientId: z.string().cuid("Выберите клиента"),
  managerId: z.string().cuid().optional().or(z.literal("")),
  amount: z.coerce.number().nonnegative("Сумма не может быть отрицательной").max(999999999999),
  currency: z.nativeEnum(Currency),
  status: z.nativeEnum(DealStatus),
  priority: z.nativeEnum(Priority),
  probability: z.coerce.number().int().min(0).max(100),
  expectedCloseAt: z.string().optional().or(z.literal("")),
});
