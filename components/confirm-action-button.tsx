"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ConfirmActionButton({ action, children, message = "Это действие нельзя отменить. Продолжить?", variant = "danger" }: { action: () => Promise<void>; children: React.ReactNode; message?: string; variant?: "danger" | "secondary" }) {
  const [pending, startTransition] = useTransition();
  return <Button type="button" variant={variant} disabled={pending} onClick={() => { if (!window.confirm(message)) return; startTransition(async () => { try { await action(); toast.success("Готово"); } catch { toast.error("Не удалось выполнить действие"); } }); }}>{pending ? "Подождите…" : children}</Button>;
}
