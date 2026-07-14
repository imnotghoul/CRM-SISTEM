import { ClientSource, ClientStatus } from "@prisma/client";
import { z } from "zod";

const optionalText = z.string().trim().max(500).optional().or(z.literal(""));

export const clientSchema = z.object({
  firstName: z.string().trim().min(1, "Укажите имя").max(80),
  lastName: z.string().trim().max(80).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Некорректный email").max(254).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  position: z.string().trim().max(80).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  address: z.string().trim().max(180).optional().or(z.literal("")),
  source: z.nativeEnum(ClientSource),
  status: z.nativeEnum(ClientStatus),
  managerId: z.string().cuid().optional().or(z.literal("")),
  note: optionalText,
  lastContactAt: z.string().optional().or(z.literal("")),
});

export type ClientInput = z.infer<typeof clientSchema>;
