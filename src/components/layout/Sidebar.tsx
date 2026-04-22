"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { MinistryWordmark } from "./MinistryMark";

const NAV_SECTIONS = [
  {
    label: "الرئيسية",
    items: [
      { href: "/", label: "نظرة عامة عن النظام", icon: "home" as const },
    ],
  },
  {
    label: "شاشات العمل",
    items: [
      { href: "/collector", label: "جامع البيانات", icon: "collector" as const },
      { href: "/control-tower", label: "برج التحكم", icon: "control" as const },
      { href: "/plan", label: "خطة جمع البيانات", icon: "plan" as const },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed top-0 bottom-0 start-0 z-40 w-[260px] bg-white border-e-2 border-amber-500/80 flex-col">
      {/* Logo on sand pill */}
      <div className="px-4 pt-4 pb-3">
        <div className="bg-sand-500 rounded-md flex items-center justify-center py-3">
          <MinistryWordmark height={44} bare />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-3">
        {NAV_SECTIONS.map((section, idx) => (
          <div key={idx} className={cn(idx > 0 && "mt-5")}>
            <div className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-500">
              {section.label}
            </div>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-md text-[13.5px] font-medium transition-colors",
                        active
                          ? "bg-amber-400 text-white shadow-card"
                          : "text-ink-700 hover:bg-ink-100",
                      )}
                    >
                      <Icon
                        name={item.icon}
                        size={17}
                        className={active ? "text-white" : "text-amber-500"}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-3 pb-4 pt-3 border-t border-ink-200">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13.5px] font-medium text-ink-700 hover:bg-ink-100 transition-colors"
        >
          <Icon name="arrow-right" size={17} className="text-ink-400 rtl-flip" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "الرئيسية", icon: "home" as const },
    { href: "/collector", label: "الميدان", icon: "collector" as const },
    { href: "/control-tower", label: "التحكم", icon: "control" as const },
    { href: "/plan", label: "الخطة", icon: "plan" as const },
  ];
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-ink-200 grid grid-cols-4 shadow-card">
      {items.map((it) => {
        const active =
          it.href === "/" ? pathname === "/" : pathname?.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium",
              active ? "text-amber-500" : "text-ink-500",
            )}
          >
            <Icon name={it.icon} size={18} />
            <span>{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
