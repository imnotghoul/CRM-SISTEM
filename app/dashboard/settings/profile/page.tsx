import { updateProfileAction } from "@/actions/settings";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Field, Input, Label } from "@/components/ui/form-controls";
export default async function ProfileSettingsPage() { const ctx = await requireTenant(); const user = await prisma.user.findUniqueOrThrow({ where: { id: ctx.userId } }); return <Card><CardHeader><div><h2 className="font-bold">Личные данные</h2><p className="text-sm text-[var(--muted)]">Информация видна вашим коллегам.</p></div></CardHeader><CardContent><div className="mb-7 flex items-center gap-4"><Avatar name={user.name} size="lg" /><div><p className="font-semibold">Аватар с инициалами</p><p className="text-sm text-[var(--muted)]">Загрузка изображений не требует внешнего хранилища в этой версии.</p></div></div><form action={updateProfileAction} className="max-w-xl space-y-5"><Field><Label>Имя</Label><Input name="name" required defaultValue={user.name} /></Field><Field><Label>Email</Label><Input value={user.email} disabled /><p className="mt-1 text-xs text-[var(--muted)]">Для смены email потребуется повторное подтверждение.</p></Field><Button>Сохранить</Button></form></CardContent></Card>; }
