import { Sidebar, MobileTabBar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ink-50 text-ink-800">
      <Sidebar />
      <div className="md:ps-[260px]">
        <TopBar />
        <main className="pb-24 md:pb-8">{children}</main>
      </div>
      <MobileTabBar />
    </div>
  );
}
