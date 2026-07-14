import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() { return <main className="grid min-h-screen place-items-center p-6 text-center"><div><p className="text-sm font-bold text-[var(--primary)]">404</p><h1 className="mt-3 text-3xl font-bold">Страница не найдена</h1><p className="mt-2 text-[var(--muted)]">Возможно, ссылка устарела или у вас нет доступа.</p><Link href="/dashboard" className={buttonStyles({ className: "mt-6" })}><ArrowLeft className="size-4" />Вернуться в CRM</Link></div></main>; }
