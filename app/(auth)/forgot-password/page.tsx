import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { buttonStyles } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/form-controls";

export const metadata = { title: "Восстановление пароля" };
export default function ForgotPasswordPage() { const configured = Boolean(process.env.SMTP_HOST); return <AuthShell title="Восстановление доступа" description="Мы отправим безопасную ссылку на адрес аккаунта."><div className="space-y-5">{!configured && <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200"><div className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0" /><p>Отправка писем не настроена в этой демонстрации. Подключите SMTP-провайдер по инструкции в README.</p></div></div>}<Field><Label>Email</Label><Input type="email" disabled={!configured} placeholder="name@company.ru" /></Field><button disabled={!configured} className={buttonStyles({ className: "w-full" })}>Получить ссылку</button><Link href="/login" className="flex items-center justify-center gap-2 text-sm font-semibold text-[var(--muted)]"><ArrowLeft className="size-4" />Вернуться ко входу</Link></div></AuthShell>; }
