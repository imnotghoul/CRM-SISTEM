import { PageHeader } from "@/components/ui/page-header";
import { SettingsNav } from "@/components/settings/settings-nav";
export default function SettingsLayout({ children }: { children: React.ReactNode }) { return <><PageHeader title="Настройки" description="Управляйте профилем, командой и рабочим пространством." /><div className="grid gap-5 xl:grid-cols-[230px_1fr]"><SettingsNav /><div className="min-w-0">{children}</div></div></>; }
