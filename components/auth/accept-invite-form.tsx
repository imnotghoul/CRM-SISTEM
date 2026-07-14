"use client";
import { useActionState } from "react";
import { acceptInviteAction } from "@/actions/settings";
import { Button } from "@/components/ui/button";
import { Field, Input, Label } from "@/components/ui/form-controls";
export function AcceptInviteForm({ token }: { token: string }) { const [state, action, pending] = useActionState(acceptInviteAction.bind(null, token), {}); return <form action={action} className="space-y-4">{state.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950">{state.error}</p>}<Field><Label>Ваше имя</Label><Input name="name" required /></Field><Field><Label>Пароль</Label><Input name="password" type="password" required /></Field><Field><Label>Повторите пароль</Label><Input name="confirmPassword" type="password" required /></Field><Button className="w-full" disabled={pending}>{pending ? "Присоединяем…" : "Присоединиться"}</Button></form>; }
