import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "../schemas/auth";
import { clientSchema } from "../schemas/client";
import { dealSchema } from "../schemas/deal";
import { invoiceSchema } from "../schemas/invoice";

describe("валидация форм", () => {
  it("принимает корректные данные авторизации", () => { expect(loginSchema.safeParse({ email: "demo@clientflow.local", password: "Demo12345!" }).success).toBe(true); });
  it("отклоняет слабый пароль регистрации", () => { expect(registerSchema.safeParse({ name: "Иван", organizationName: "Тест", email: "a@b.ru", password: "password", confirmPassword: "password" }).success).toBe(false); });
  it("валидирует создание клиента", () => { expect(clientSchema.safeParse({ firstName: "Анна", lastName: "", company: "", email: "anna@example.com", phone: "", position: "", city: "", country: "", address: "", source: "WEBSITE", status: "LEAD", managerId: "", note: "", lastContactAt: "" }).success).toBe(true); });
  it("не допускает вероятность сделки выше 100", () => { expect(dealSchema.safeParse({ title: "Сделка", clientId: "ckz1234567890123456789012", amount: 1000, currency: "RUB", status: "NEW", priority: "MEDIUM", probability: 101, description: "", managerId: "", expectedCloseAt: "" }).success).toBe(false); });
  it("требует положительную сумму счёта", () => { expect(invoiceSchema.safeParse({ clientId: "ckz1234567890123456789012", dealId: "", amount: -1, currency: "RUB", status: "DRAFT", issuedAt: "2026-01-01", dueAt: "2026-01-15", description: "" }).success).toBe(false); });
});
