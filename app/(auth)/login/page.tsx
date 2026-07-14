import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = { title: "Вход" };
export default function LoginPage() { return <AuthShell title="С возвращением" description="Войдите, чтобы продолжить работу с клиентами."><Suspense><LoginForm /></Suspense></AuthShell>; }
