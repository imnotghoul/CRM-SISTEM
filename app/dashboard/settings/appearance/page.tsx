import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AppearanceForm } from "@/components/settings/appearance-form";
export default async function AppearancePage() { const ctx = await requireTenant(); const user = await prisma.user.findUniqueOrThrow({ where: { id: ctx.userId }, select: { theme: true, compactMode: true } }); return <Card><CardHeader><div><h2 className="font-bold">Внешний вид</h2><p className="text-sm text-[var(--muted)]">Тема сохраняется для вашего аккаунта.</p></div></CardHeader><CardContent><AppearanceForm initialTheme={user.theme} compactMode={user.compactMode} /></CardContent></Card>; }
