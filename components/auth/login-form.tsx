"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/form-controls";
import { loginSchema } from "@/schemas/auth";
import { safeInternalPath } from "@/lib/utils";

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [serverError, setServerError] = useState("");
  const form = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });
  async function submit(values: LoginValues) {
    setServerError("");
    const result = await signIn("credentials", { ...values, redirect: false });
    if (result?.error) { setServerError("Неверный email или пароль"); return; }
    router.push(safeInternalPath(search.get("callbackUrl")));
    router.refresh();
  }
  return <form onSubmit={form.handleSubmit(submit)} className="space-y-5" noValidate>{search.get("registered") && <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">Аккаунт создан. Теперь войдите.</div>}{serverError && <div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{serverError}</div>}<Field><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" placeholder="name@company.ru" {...form.register("email")} />{form.formState.errors.email && <p className="mt-1 text-xs text-[#c43d4b]">{form.formState.errors.email.message}</p>}</Field><Field><div className="flex items-center justify-between"><Label htmlFor="password">Пароль</Label><Link href="/forgot-password" className="mb-1.5 text-xs font-semibold text-[var(--primary)]">Забыли пароль?</Link></div><Input id="password" type="password" autoComplete="current-password" {...form.register("password")} />{form.formState.errors.password && <p className="mt-1 text-xs text-[#c43d4b]">{form.formState.errors.password.message}</p>}</Field><Button className="w-full" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? "Входим…" : "Войти"}</Button><div className="rounded-xl border bg-[var(--background)] p-4 text-sm"><p className="font-semibold">Демо-доступ</p><p className="mt-1 text-[var(--muted)]">demo@clientflow.local · Demo12345!</p><button type="button" onClick={() => { form.setValue("email", "demo@clientflow.local"); form.setValue("password", "Demo12345!"); }} className="mt-2 font-semibold text-[var(--primary)]">Заполнить форму</button></div><p className="text-center text-sm text-[var(--muted)]">Нет аккаунта? <Link href="/register" className="font-semibold text-[var(--primary)]">Создать бесплатно</Link></p></form>;
}
