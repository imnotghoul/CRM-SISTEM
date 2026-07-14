"use client";
import { useActionState } from "react";
import { changePasswordAction } from "@/actions/settings";
import { Button } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/form-controls";
export function PasswordForm() { const [state, action, pending] = useActionState(changePasswordAction, {}); return <form action={action} className="max-w-xl space-y-5">{state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950">{state.error}</p>}{state.success && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950">{state.success}</p>}<Field><Label>Текущий пароль</Label><Input name="currentPassword" type="password" required /></Field><Field><Label>Новый пароль</Label><Input name="newPassword" type="password" required /><p className="mt-1 text-xs text-[var(--muted)]">Не менее 10 символов, заглавная буква и цифра.</p></Field><Field><Label>Повторите пароль</Label><Input name="confirmPassword" type="password" required /></Field><Button disabled={pending}>{pending ? "Сохраняем…" : "Изменить пароль"}</Button></form>; }
