"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useActionState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { registerAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/form-controls";
import { registerSchema } from "@/schemas/auth";
import type { FormState } from "@/server/action-utils";

type Values = z.infer<typeof registerSchema>;
const initial: FormState = {};

export function RegisterForm() {
  const [state, action] = useActionState(registerAction, initial);
  const [pending, startTransition] = useTransition();
  const form = useForm<Values>({ resolver: zodResolver(registerSchema), defaultValues: { name: "", organizationName: "", email: "", password: "", confirmPassword: "" } });
  return <form onSubmit={form.handleSubmit((_, event) => { const data = new FormData(event?.currentTarget); startTransition(() => action(data)); })} className="space-y-4" noValidate>{state.error && <div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{state.error}</div>}<div className="grid gap-4 sm:grid-cols-2"><Field><Label>Ваше имя</Label><Input autoComplete="name" {...form.register("name")} /><Error text={form.formState.errors.name?.message} /></Field><Field><Label>Компания</Label><Input {...form.register("organizationName")} /><Error text={form.formState.errors.organizationName?.message} /></Field></div><Field><Label>Email</Label><Input type="email" autoComplete="email" {...form.register("email")} /><Error text={form.formState.errors.email?.message} /></Field><div className="grid gap-4 sm:grid-cols-2"><Field><Label>Пароль</Label><Input type="password" autoComplete="new-password" {...form.register("password")} /><Error text={form.formState.errors.password?.message} /></Field><Field><Label>Повторите пароль</Label><Input type="password" autoComplete="new-password" {...form.register("confirmPassword")} /><Error text={form.formState.errors.confirmPassword?.message} /></Field></div><p className="text-xs leading-relaxed text-[var(--muted)]">Создавая аккаунт, вы принимаете условия обработки данных. Пароль хранится только в виде bcrypt-хеша.</p><Button className="w-full" disabled={pending}>{pending ? "Создаём пространство…" : "Создать аккаунт"}</Button><p className="text-center text-sm text-[var(--muted)]">Уже зарегистрированы? <Link href="/login" className="font-semibold text-[var(--primary)]">Войти</Link></p></form>;
}
function Error({ text }: { text?: string }) { return text ? <p className="mt-1 text-xs text-[#c43d4b]">{text}</p> : null; }
