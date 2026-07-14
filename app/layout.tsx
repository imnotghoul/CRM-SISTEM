import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ClientFlow CRM", template: "%s — ClientFlow" },
  description: "CRM для малого бизнеса: клиенты, сделки, задачи и финансы в одном месте.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
