"use server";

import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { normalizeEmail, slugify } from "@/lib/utils";
import { registerSchema } from "@/schemas/auth";
import type { FormState } from "@/server/action-utils";
import { formValues, messageFromError } from "@/server/action-utils";

export async function registerAction(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(formValues(formData));
  if (!parsed.success) return { error: "Проверьте заполнение формы", fieldErrors: parsed.error.flatten().fieldErrors };

  const email = normalizeEmail(parsed.data.email);
  try {
    if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
      return { error: "Аккаунт с таким email уже существует" };
    }
    const passwordHash = await hash(parsed.data.password, 12);
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({ data: { name: parsed.data.name, email, passwordHash } });
      const organization = await tx.organization.create({
        data: { name: parsed.data.organizationName, slug: slugify(parsed.data.organizationName) },
      });
      await tx.organizationMember.create({ data: { userId: user.id, organizationId: organization.id, role: "OWNER" } });
      const clients = await Promise.all([
        tx.client.create({ data: { firstName: "Анна", lastName: "Соколова", company: "Точка роста", email: "anna@example.com", phone: "+7 999 120-34-56", status: "ACTIVE", source: "WEBSITE", organizationId: organization.id, managerId: user.id, lastContactAt: new Date() } }),
        tx.client.create({ data: { firstName: "Максим", lastName: "Орлов", company: "North Studio", email: "max@example.com", status: "LEAD", source: "RECOMMENDATION", organizationId: organization.id, managerId: user.id } }),
        tx.client.create({ data: { firstName: "Елена", lastName: "Романова", company: "Balance", email: "elena@example.com", status: "VIP", source: "TELEGRAM", organizationId: organization.id, managerId: user.id } }),
      ]);
      await tx.deal.createMany({ data: [
        { title: "Внедрение CRM", amount: 420000, currency: "RUB", status: "NEGOTIATION", priority: "HIGH", probability: 70, organizationId: organization.id, clientId: clients[0].id, managerId: user.id, expectedCloseAt: new Date(Date.now() + 86400000 * 12) },
        { title: "Редизайн кабинета", amount: 180000, currency: "RUB", status: "PROPOSAL", priority: "MEDIUM", probability: 45, organizationId: organization.id, clientId: clients[1].id, managerId: user.id, expectedCloseAt: new Date(Date.now() + 86400000 * 20) },
      ] });
      await tx.task.create({ data: { title: "Подготовить коммерческое предложение", type: "TASK", status: "TODO", priority: "HIGH", dueAt: new Date(Date.now() + 86400000 * 2), organizationId: organization.id, clientId: clients[1].id, assigneeId: user.id, creatorId: user.id } });
      await tx.activityLog.create({ data: { action: "CREATED", entityType: "organization", entityId: organization.id, title: "Рабочее пространство создано", organizationId: organization.id, userId: user.id } });
    });
  } catch (error) {
    return { error: messageFromError(error) };
  }
  redirect("/login?registered=1");
}
