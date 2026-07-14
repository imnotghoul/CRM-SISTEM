import type { ClientStatus, DealStatus, InvoiceStatus, TaskStatus } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { dealStatusLabels, invoiceStatusLabels, taskStatusLabels } from "@/lib/constants";

const clientLabels: Record<ClientStatus, string> = { LEAD: "Лид", ACTIVE: "Активный", INACTIVE: "Неактивный", VIP: "VIP", BLOCKED: "Заблокирован" };

export function StatusBadge({ type, status }: { type: "deal"; status: DealStatus } | { type: "task"; status: TaskStatus } | { type: "invoice"; status: InvoiceStatus } | { type: "client"; status: ClientStatus }) {
  if (type === "deal") return <Badge tone={status === "WON" ? "green" : status === "LOST" ? "red" : "blue"}>{dealStatusLabels[status]}</Badge>;
  if (type === "task") return <Badge tone={status === "DONE" ? "green" : status === "CANCELLED" ? "neutral" : status === "IN_PROGRESS" ? "blue" : "amber"}>{taskStatusLabels[status]}</Badge>;
  if (type === "invoice") return <Badge tone={status === "PAID" ? "green" : status === "OVERDUE" ? "red" : status === "DRAFT" ? "neutral" : "blue"}>{invoiceStatusLabels[status]}</Badge>;
  return <Badge tone={status === "VIP" ? "purple" : status === "ACTIVE" ? "green" : status === "BLOCKED" ? "red" : status === "LEAD" ? "blue" : "neutral"}>{clientLabels[status]}</Badge>;
}
