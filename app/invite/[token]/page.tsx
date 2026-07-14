import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AuthShell } from "@/components/auth/auth-shell";
import { AcceptInviteForm } from "@/components/auth/accept-invite-form";
export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) { const { token } = await params; const invite = await prisma.organizationInvite.findUnique({ where: { token }, include: { organization: { select: { name: true } } } }); if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) notFound(); return <AuthShell title={`Вас пригласили в ${invite.organization.name}`} description={`Аккаунт будет создан для ${invite.email}`}><AcceptInviteForm token={token} /></AuthShell>; }
