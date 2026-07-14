"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { formValues, logActivity } from "@/server/action-utils";
import { assertOrganizationReferences } from "@/server/tenant-guards";

const eventSchema = z.object({ title: z.string().trim().min(2).max(160), description: z.string().trim().max(1000).optional().or(z.literal("")), type: z.enum(["MEETING", "CALL", "APPOINTMENT", "OTHER"]), startsAt: z.string().min(1), endsAt: z.string().min(1), participantId: z.string().cuid().optional().or(z.literal("")), clientId: z.string().cuid().optional().or(z.literal("")), dealId: z.string().cuid().optional().or(z.literal("")) }).refine((v) => new Date(v.endsAt) > new Date(v.startsAt), { message: "Окончание должно быть позже начала", path: ["endsAt"] });

export async function createCalendarEventAction(formData: FormData) { const ctx = await requireTenant(); const data = eventSchema.parse(formValues(formData)); await assertOrganizationReferences(ctx.organizationId, { userId: data.participantId || null, clientId: data.clientId || null, dealId: data.dealId || null }); const event = await prisma.calendarEvent.create({ data: { ...data, description: data.description || null, participantId: data.participantId || null, clientId: data.clientId || null, dealId: data.dealId || null, startsAt: new Date(data.startsAt), endsAt: new Date(data.endsAt), organizationId: ctx.organizationId } }); await logActivity(ctx, { action: "CREATED", entityType: "calendar_event", entityId: event.id, title: `Создано событие «${event.title}»` }); revalidatePath("/dashboard/calendar"); }
