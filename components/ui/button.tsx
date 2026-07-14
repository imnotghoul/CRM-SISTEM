import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";

export const buttonStyles = ({ variant = "primary", size = "md", className = "" }: { variant?: Variant; size?: "sm" | "md" | "icon"; className?: string } = {}) => cn(
  "focus-ring inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition disabled:pointer-events-none disabled:opacity-50",
  variant === "primary" && "bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]",
  variant === "secondary" && "border bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]",
  variant === "ghost" && "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",
  variant === "danger" && "bg-[#c43d4b] text-white hover:bg-[#a92e3c]",
  size === "sm" && "h-9 px-3 text-sm",
  size === "md" && "h-11 px-4 text-sm",
  size === "icon" && "size-10",
  className,
);

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" | "icon" }>(
  ({ className, variant, size, ...props }, ref) => <button ref={ref} className={buttonStyles({ variant, size, className })} {...props} />,
);
Button.displayName = "Button";
