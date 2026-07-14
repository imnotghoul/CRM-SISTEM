import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";

function csvCell(value: string | null) { return `"${(value ?? "").replaceAll('"', '""')}"`; }
export async function GET() { const ctx = await requireTenant(); const clients = await prisma.client.findMany({ where: { organizationId: ctx.organizationId }, orderBy: { createdAt: "desc" } }); const rows = [["Имя", "Фамилия", "Компания", "Email", "Телефон", "Статус"].map(csvCell).join(","), ...clients.map((c) => [c.firstName, c.lastName, c.company, c.email, c.phone, c.status].map(csvCell).join(","))]; return new Response(`\uFEFF${rows.join("\r\n")}`, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="clientflow-clients.csv"' } }); }
