"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main className="grid min-h-screen place-items-center p-6 text-center"><div><p className="text-sm font-bold text-[#c43d4b]">Ошибка</p><h1 className="mt-3 text-3xl font-bold">Что-то пошло не так</h1><p className="mt-2 text-[var(--muted)]">Мы не смогли загрузить страницу. Повторите попытку.</p><Button className="mt-6" onClick={reset}>Попробовать снова</Button></div></main>; }
