import { hash } from "bcryptjs";
import { PrismaClient, type ClientSource, type ClientStatus, type DealStatus, type InvoiceStatus, type Priority, type TaskStatus, type TaskType } from "@prisma/client";

const prisma = new PrismaClient();
const DAY = 86_400_000;
const now = new Date();
const firstNames = ["Анна", "Максим", "Елена", "Дмитрий", "Ольга", "Илья", "Мария", "Алексей", "София", "Павел", "Виктория", "Артём", "Наталья", "Роман", "Алина", "Сергей", "Дарья", "Никита", "Юлия", "Михаил"];
const lastNames = ["Соколова", "Орлов", "Романова", "Козлов", "Волкова", "Лебедев", "Морозова", "Петров", "Никитина", "Фёдоров", "Зайцева", "Смирнов", "Кузнецова", "Попов", "Васильева", "Новиков", "Павлова", "Семёнов", "Голубева", "Виноградов"];
const companies = ["Точка роста", "North Studio", "Balance", "Альфа Про", "Контур", "Маяк", "Level", "ТехЛайн", "Практика", "Сфера", "Горизонт", "Пульс", "Basis", "Новый день", "Forma", "Орион", "Axiom", "Старт", "Меридиан", "Фокус"];
const dealTitles = ["Внедрение CRM", "Редизайн личного кабинета", "Корпоративный сайт", "Автоматизация продаж", "Интеграция телефонии", "Аналитическая панель", "Техническая поддержка", "Мобильное приложение", "Настройка процессов", "Дизайн-система", "Интернет-магазин", "Аудит продукта", "Чат-бот поддержки", "Миграция данных", "SEO-оптимизация", "Разработка API", "Программа лояльности", "Система отчётности", "Обучение команды", "Портал партнёров", "Обновление бренда", "Автоматизация счетов", "Поддержка инфраструктуры", "Исследование аудитории", "Интеграция с 1С"];
const taskTitles = ["Подготовить коммерческое предложение", "Позвонить клиенту", "Согласовать смету", "Провести демонстрацию", "Отправить договор", "Уточнить требования", "Назначить встречу", "Проверить оплату", "Обновить презентацию", "Собрать обратную связь"];
const clientStatuses: ClientStatus[] = ["LEAD", "ACTIVE", "ACTIVE", "VIP", "INACTIVE"];
const sources: ClientSource[] = ["WEBSITE", "TELEGRAM", "RECOMMENDATION", "ADVERTISEMENT", "SOCIAL_MEDIA", "OTHER"];
const dealStatuses: DealStatus[] = ["NEW", "CONTACTED", "QUALIFICATION", "PROPOSAL", "NEGOTIATION", "WON", "LOST"];
const priorities: Priority[] = ["LOW", "MEDIUM", "MEDIUM", "HIGH", "URGENT"];
const taskStatuses: TaskStatus[] = ["TODO", "IN_PROGRESS", "TODO", "DONE", "CANCELLED"];
const taskTypes: TaskType[] = ["TASK", "CALL", "MEETING", "FOLLOW_UP"];

async function main() {
  const previousOrg = await prisma.organization.findUnique({ where: { slug: "clientflow-demo" } });
  if (previousOrg) await prisma.organization.delete({ where: { id: previousOrg.id } });
  await prisma.user.deleteMany({ where: { email: { in: ["demo@clientflow.local", "manager@clientflow.local", "admin@clientflow.local"] } } });

  const passwordHash = await hash("Demo12345!", 12);
  const [owner, admin, manager] = await Promise.all([
    prisma.user.create({ data: { name: "Александр Волков", email: "demo@clientflow.local", passwordHash } }),
    prisma.user.create({ data: { name: "Марина Алексеева", email: "admin@clientflow.local", passwordHash } }),
    prisma.user.create({ data: { name: "Игорь Смирнов", email: "manager@clientflow.local", passwordHash } }),
  ]);
  const organization = await prisma.organization.create({ data: { name: "ClientFlow Demo", slug: "clientflow-demo", industry: "Digital services", description: "Демонстрационная CRM для команды продаж", email: "hello@clientflow.local", phone: "+7 495 120-24-48", address: "Москва, ул. Деловая, 12" } });
  await prisma.organizationMember.createMany({ data: [
    { organizationId: organization.id, userId: owner.id, role: "OWNER" },
    { organizationId: organization.id, userId: admin.id, role: "ADMIN" },
    { organizationId: organization.id, userId: manager.id, role: "MANAGER" },
  ] });
  const managers = [owner, admin, manager];
  const clients = [];
  for (let i = 0; i < 20; i++) clients.push(await prisma.client.create({ data: { firstName: firstNames[i]!, lastName: lastNames[i]!, company: companies[i]!, email: `client${i + 1}@example.com`, phone: `+7 999 120-${String(3400 + i).slice(0, 2)}-${String(3400 + i).slice(2)}`, position: i % 3 === 0 ? "Руководитель" : i % 3 === 1 ? "Продакт-менеджер" : "Основатель", city: i % 4 === 0 ? "Санкт-Петербург" : "Москва", country: "Россия", source: sources[i % sources.length]!, status: clientStatuses[i % clientStatuses.length]!, note: i % 4 === 0 ? "Заинтересован в долгосрочном сотрудничестве." : null, lastContactAt: new Date(now.getTime() - (i % 8) * DAY), organizationId: organization.id, managerId: managers[i % managers.length]!.id, createdAt: new Date(now.getTime() - i * 3 * DAY) } }));
  const deals = [];
  for (let i = 0; i < 25; i++) { const status = dealStatuses[i % dealStatuses.length]!; deals.push(await prisma.deal.create({ data: { title: dealTitles[i]!, description: "Проект с согласованными этапами, бюджетом и контрольными точками.", amount: 85_000 + i * 27_500, currency: "RUB", status, priority: priorities[i % priorities.length]!, probability: status === "WON" ? 100 : status === "LOST" ? 0 : 15 + (i % 6) * 15, expectedCloseAt: new Date(now.getTime() + (i - 7) * 4 * DAY), closedAt: status === "WON" || status === "LOST" ? new Date(now.getTime() - (i % 8) * DAY) : null, position: i, organizationId: organization.id, clientId: clients[i % clients.length]!.id, managerId: managers[i % managers.length]!.id, createdAt: new Date(now.getTime() - (30 - i) * 4 * DAY) } })); }
  for (let i = 0; i < 30; i++) { const status = taskStatuses[i % taskStatuses.length]!; await prisma.task.create({ data: { title: `${taskTitles[i % taskTitles.length]}${i >= 10 ? ` #${i + 1}` : ""}`, description: i % 3 === 0 ? "Зафиксировать результат и следующий шаг в карточке клиента." : null, type: taskTypes[i % taskTypes.length]!, status, priority: priorities[(i + 1) % priorities.length]!, dueAt: new Date(now.getTime() + (i - 8) * DAY), completedAt: status === "DONE" ? new Date(now.getTime() - DAY) : null, organizationId: organization.id, clientId: clients[i % clients.length]!.id, dealId: deals[i % deals.length]!.id, assigneeId: managers[i % managers.length]!.id, creatorId: owner.id } }); }
  const invoices = [];
  for (let i = 0; i < 15; i++) { const status: InvoiceStatus = i < 6 ? "PAID" : i < 10 ? "SENT" : i < 13 ? "OVERDUE" : "DRAFT"; invoices.push(await prisma.invoice.create({ data: { number: `CF-${now.getFullYear()}-${String(i + 1).padStart(4, "0")}`, description: `Оплата услуг по проекту «${deals[i]!.title}»`, amount: 60_000 + i * 19_500, currency: "RUB", status, issuedAt: new Date(now.getTime() - (25 - i) * 3 * DAY), dueAt: new Date(now.getTime() + (i - 10) * 4 * DAY), paidAt: status === "PAID" ? new Date(now.getTime() - (12 - i) * DAY) : null, organizationId: organization.id, clientId: clients[i]!.id, dealId: deals[i]!.id } })); }
  for (let i = 0; i < 6; i++) await prisma.payment.create({ data: { amount: invoices[i]!.amount, currency: "RUB", method: i % 2 === 0 ? "BANK_TRANSFER" : "CARD", paidAt: invoices[i]!.paidAt!, organizationId: organization.id, invoiceId: invoices[i]!.id, clientId: invoices[i]!.clientId, recordedById: admin.id } });
  for (let i = 0; i < 8; i++) await prisma.calendarEvent.create({ data: { title: i % 2 === 0 ? `Встреча с ${companies[i]}` : `Демонстрация проекта ${i + 1}`, description: "Обсудить текущий статус и следующие шаги.", type: i % 2 === 0 ? "MEETING" : "CALL", startsAt: new Date(now.getTime() + (i - 2) * 2 * DAY + 10 * 3600000), endsAt: new Date(now.getTime() + (i - 2) * 2 * DAY + 11 * 3600000), organizationId: organization.id, participantId: managers[i % managers.length]!.id, clientId: clients[i]!.id, dealId: deals[i]!.id } });
  const activityTitles = ["Создан новый клиент", "Обновлена карточка клиента", "Создана сделка", "Изменён статус сделки", "Завершена задача", "Выставлен счёт", "Зарегистрирована оплата", "Обновлены настройки организации"];
  for (let i = 0; i < 28; i++) await prisma.activityLog.create({ data: { action: i % 7 === 0 ? "PAYMENT_RECEIVED" : i % 4 === 0 ? "STATUS_CHANGED" : i % 3 === 0 ? "UPDATED" : "CREATED", entityType: i % 3 === 0 ? "client" : i % 3 === 1 ? "deal" : "invoice", title: activityTitles[i % activityTitles.length]!, details: { seeded: true, index: i }, organizationId: organization.id, userId: managers[i % managers.length]!.id, createdAt: new Date(now.getTime() - i * 7 * 3600000) } });
  const notifications = [
    ["Задача скоро истекает", "Подготовьте коммерческое предложение до завтра", "TASK_DUE", "/dashboard/tasks"],
    ["Счёт просрочен", "Счёт CF-2026-0012 требует внимания", "INVOICE_OVERDUE", "/dashboard/invoices"],
    ["Новая сделка назначена", "Вам назначена сделка по внедрению CRM", "DEAL_UPDATE", "/dashboard/deals"],
    ["Получена оплата", "Платёж успешно зарегистрирован", "PAYMENT", "/dashboard/finance"],
  ] as const;
  for (const [title, message, type, href] of notifications) await prisma.notification.create({ data: { title, message, type, href, organizationId: organization.id, userId: owner.id } });
  console.log("Seed completed: demo@clientflow.local / Demo12345!");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
