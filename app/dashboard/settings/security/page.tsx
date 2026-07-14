import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PasswordForm } from "@/components/settings/password-form";
import { SessionCard } from "@/components/settings/session-card";
export default function SecurityPage() { return <div className="space-y-5"><Card><CardHeader><div><h2 className="font-bold">Смена пароля</h2><p className="text-sm text-[var(--muted)]">После изменения используйте новый пароль при следующем входе.</p></div></CardHeader><CardContent><PasswordForm /></CardContent></Card><Card><CardHeader><h2 className="font-bold">Активные сессии</h2></CardHeader><CardContent><SessionCard /></CardContent></Card></div>; }
