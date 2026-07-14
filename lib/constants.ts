import type { DealStatus, InvoiceStatus, Priority, TaskStatus } from "@prisma/client";

export const dealStatusLabels: Record<DealStatus, string> = {
  NEW: "Новая",
  CONTACTED: "Контакт",
  QUALIFICATION: "Квалификация",
  PROPOSAL: "Предложение",
  NEGOTIATION: "Переговоры",
  WON: "Выиграна",
  LOST: "Проиграна",
};

export const taskStatusLabels: Record<TaskStatus, string> = {
  TODO: "К выполнению",
  IN_PROGRESS: "В работе",
  DONE: "Готово",
  CANCELLED: "Отменено",
};

export const invoiceStatusLabels: Record<InvoiceStatus, string> = {
  DRAFT: "Черновик",
  SENT: "Отправлен",
  PAID: "Оплачен",
  PARTIALLY_PAID: "Частично оплачен",
  OVERDUE: "Просрочен",
  CANCELLED: "Отменён",
};

export const priorityLabels: Record<Priority, string> = {
  LOW: "Низкий",
  MEDIUM: "Средний",
  HIGH: "Высокий",
  URGENT: "Срочный",
};
