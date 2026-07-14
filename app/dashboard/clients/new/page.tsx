import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { createClientAction } from "@/actions/clients";
import { prisma } from "@/lib/prisma";
import { requireTenant } from "@/server/context";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";
import { ClientForm } from "@/components/forms/client-form";

export const metadata = { title: "Новый клиент" };
export default async function NewClientPage() { const ctx = await requireTenant(); const managers = await prisma.user.findMany({ where: { memberships: { some: { organizationId: ctx.organizationId } } }, select: { id: true, name: true }, orderBy: { name: "asc" } }); return <><PageHeader title="Новый клиент" description="Добавьте контакт и назначьте ответственного." actions={<Link href="/dashboard/clients" className={buttonStyles({ variant: "ghost" })}><ChevronLeft className="size-4" />К списку</Link>} /><Card className="mx-auto max-w-4xl"><CardContent className="p-6 sm:p-8"><ClientForm action={createClientAction} managers={managers} /></CardContent></Card></>; }
