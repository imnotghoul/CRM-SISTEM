import { Currency, InvoiceStatus } from "@prisma/client";
import { z } from "zod";

export const invoiceSchema = z.object({
  clientId: z.string().cuid("Выберите клиента"),
  dealId: z.string().cuid().optional().or(z.literal("")),
  amount: z.coerce.number().positive("Сумма должна быть больше нуля").max(999999999999),
  currency: z.nativeEnum(Currency),
  status: z.nativeEnum(InvoiceStatus),
  issuedAt: z.string().min(1, "Укажите дату выставления"),
  dueAt: z.string().min(1, "Укажите срок оплаты"),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const paymentSchema = z.object({
  invoiceId: z.string().cuid(),
  amount: z.coerce.number().positive().max(999999999999),
  method: z.enum(["BANK_TRANSFER", "CARD", "CASH", "OTHER"]),
  note: z.string().trim().max(500).optional().or(z.literal("")),
});
