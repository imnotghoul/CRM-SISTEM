"use client";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
export function SessionCard() { return <div className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"><div><p className="font-semibold">Текущая сессия</p><p className="text-sm text-[var(--muted)]">Защищена HTTP-only cookie · срок до 14 дней</p></div><Button variant="secondary" onClick={() => signOut({ callbackUrl: "/login" })}>Выйти</Button></div>; }
