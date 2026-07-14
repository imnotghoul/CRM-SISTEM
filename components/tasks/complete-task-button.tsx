"use client";

import { useTransition } from "react";
import { Check } from "lucide-react";
import { completeTaskAction } from "@/actions/tasks";
import { Button } from "@/components/ui/button";

export function CompleteTaskButton({ id }: { id: string }) { const [pending, start] = useTransition(); return <Button variant="secondary" size="sm" disabled={pending} onClick={() => start(async () => completeTaskAction(id))}><Check className="size-4" />{pending ? "Сохраняем" : "Завершить"}</Button>; }
