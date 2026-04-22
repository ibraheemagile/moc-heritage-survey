"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";

const PATH_LABELS: Record<string, string> = {
  collector: "جامع البيانات",
  "control-tower": "برج التحكم",
  plan: "خطة جمع البيانات",
};

export function TopBar() {
  const pathname = usePathname() ?? "/";
  const parts = pathname.split("/").filter(Boolean);

  const crumbs: Array<{ label: string; href?: string }> = [
    { label: "الرئيسية", href: "/" },
  ];
  parts.forEach((p, i) => {
    const label = PATH_LABELS[p] ?? p;
    const href = "/" + parts.slice(0, i + 1).join("/");
    crumbs.push({ label, href: i === parts.length - 1 ? undefined : href });
  });

  return (
    <div className="h-16 border-b border-ink-200 bg-white flex items-center justify-between ps-4 pe-6 md:ps-8">
      <nav className="flex items-center gap-1.5 text-[13px] text-ink-500 ms-12 md:ms-0">
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <Icon
                name="chevron-left"
                size={14}
                className="text-ink-300 rtl-flip"
              />
            )}
            {c.href ? (
              <Link href={c.href} className="hover:text-ink-800 transition-colors">
                {c.label}
              </Link>
            ) : (
              <span className="text-ink-800 font-medium">{c.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button
          type="button"
          className="relative h-10 w-10 rounded-md bg-ink-100 hover:bg-ink-200 text-ink-700 inline-flex items-center justify-center transition-colors"
          aria-label="الإشعارات"
        >
          <Icon name="alert" size={18} />
          <span className="absolute -top-1 -start-1 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
            11
          </span>
        </button>

        {/* User chip */}
        <div className="flex items-center gap-2.5 ps-2 pe-1 py-1 rounded-md hover:bg-ink-100 cursor-pointer transition-colors">
          <div className="text-end leading-tight">
            <div className="text-[13px] font-semibold text-ink-800">admin</div>
            <div className="text-[11px] text-ink-500">مدير النظام</div>
          </div>
          <div className="h-9 w-9 rounded-full bg-ink-200 text-ink-600 flex items-center justify-center">
            <Icon name="team" size={18} />
          </div>
          <Icon name="chevron-down" size={14} className="text-ink-400" />
        </div>
      </div>
    </div>
  );
}
