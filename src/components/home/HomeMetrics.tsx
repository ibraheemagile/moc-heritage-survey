"use client";

import { usePlatformStore } from "@/store/usePlatformStore";
import { pct } from "@/lib/utils";

interface Metric {
  label: string;
  value: string;
  sub: string;
}

export function HomeMetrics() {
  const sites = usePlatformStore((s) => s.sites);
  const teams = usePlatformStore((s) => s.teams);
  const regions = usePlatformStore((s) => s.regions);
  const completed = sites.filter((x) => x.status === "completed").length;

  const metrics: Metric[] = [
    {
      label: "المواقع المستهدفة",
      value: sites.length.toLocaleString("ar-SA"),
      sub: "موقع أثري موثّق وطنياً",
    },
    {
      label: "الفرق الميدانية",
      value: teams.length.toLocaleString("ar-SA"),
      sub: "قائد ومساعد لكل منطقة",
    },
    {
      label: "المناطق الإدارية",
      value: regions.length.toLocaleString("ar-SA"),
      sub: "تغطية كاملة للمملكة",
    },
    {
      label: "نسبة الإنجاز",
      value: `${pct(completed, sites.length)}%`,
      sub: `${completed.toLocaleString("ar-SA")} موقع تم توثيقه`,
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 py-10">
        {metrics.map((m, i) => (
          <div
            key={i}
            className={`px-4 lg:px-8 ${
              i < 3 ? "md:border-e md:border-ink-200" : ""
            } ${i === 1 ? "border-e border-ink-200" : ""} ${
              i === 2
                ? "border-t md:border-t-0 border-ink-200 pt-6 md:pt-0"
                : ""
            } ${
              i === 3
                ? "border-t md:border-t-0 border-ink-200 pt-6 md:pt-0"
                : ""
            }`}
          >
            <div className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold mb-3">
              {m.label}
            </div>
            <div className="numeric-display text-[44px] md:text-[52px] leading-none font-bold text-ink-900">
              {m.value}
            </div>
            <div className="text-[12.5px] text-ink-500 mt-3">{m.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
