import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = { title: "Регистрация" };
export default function RegisterPage() { return <AuthShell title="Создайте рабочее пространство" description="Первые данные появятся сразу после регистрации."><RegisterForm /></AuthShell>; }
