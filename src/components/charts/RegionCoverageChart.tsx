"use client";

import { useMemo } from "react";
import type { HeritageSite, Region } from "@/lib/types";
import { pct } from "@/lib/utils";

interface Row {
  id: string;
  name: string;
  total: number;
  completed: number;
  value: number;
}

/**
 * Horizontal ranked bar chart for region completion.
 * Reads cleanly in RTL: region name on the right, bar extends to the
 * left, value label at the end. Sorted descending by completion rate.
 */
export function RegionCoverageChart({
  regions,
  sites,
}: {
  regions: Region[];
  sites: HeritageSite[];
}) {
  const rows = useMemo<Row[]>(() => {
    return regions
      .map((r) => {
        const regionSites = sites.filter((s) => s.regionId === r.id);
        const completed = regionSites.filter(
          (x) => x.status === "completed",
        ).length;
        return {
          id: r.id,
          name: r.nameAr.replace("منطقة ", "").replace("المنطقة ", ""),
          total: regionSites.length,
          completed,
          value: pct(completed, regionSites.length),
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [regions, sites]);

  const maxValue = Math.max(...rows.map((r) => r.value), 10);
  const scale = 100 / maxValue; // expand the scale so bars fill the chart

  const allCompleted = rows.reduce((s, r) => s + r.completed, 0);
  const allTotal = rows.reduce((s, r) => s + r.total, 0);
  const avg = pct(allCompleted, allTotal);

  return (
    <div>
      {/* Header strip */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div className="flex items-center gap-4 text-[12px]">
          <div>
            <span className="text-ink-500 me-1.5">متوسط الإنجاز</span>
            <span className="numeric-display font-bold text-amber-600 text-[22px] align-middle">
              {avg}%
            </span>
          </div>
          <div className="h-6 w-px bg-ink-200" />
          <div>
            <span className="text-ink-500 me-1.5">المكتمل</span>
            <span className="numeric-display font-bold text-ink-900 tabular-nums">
              {allCompleted.toLocaleString("ar-SA")}
            </span>
            <span className="text-ink-400"> / {allTotal.toLocaleString("ar-SA")}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-ink-500">
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-sm"
              style={{ background: "#6B8E4E" }}
            />
            ≥ 66%
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-sm"
              style={{ background: "#C98A2E" }}
            />
            33–65%
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-sm"
              style={{ background: "#D4A574" }}
            />
            &lt; 33%
          </span>
        </div>
      </div>

      {/* Rows */}
      <ul className="space-y-2.5">
        {rows.map((r, i) => (
          <li
            key={r.id}
            className="grid grid-cols-[120px_1fr_90px] items-center gap-3 text-[13px]"
          >
            {/* Name */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-semibold text-ink-400 tabular-nums w-5 text-start">
                {(i + 1).toLocaleString("ar-SA")}
              </span>
              <span className="truncate text-ink-800 font-medium">
                {r.name}
              </span>
            </div>

            {/* Bar track (RTL: bar grows from right → left naturally) */}
            <div className="relative h-7 bg-ink-100 rounded-sm overflow-hidden">
              {/* Avg marker */}
              <div
                className="absolute top-0 bottom-0 w-px bg-ink-400/70"
                style={{ right: `${avg * scale}%` }}
                aria-hidden
                title={`متوسط ${avg}%`}
              />
              <div
                className="h-full rounded-sm transition-all"
                style={{
                  width: `${Math.max(r.value * scale, 1.2)}%`,
                  background:
                    r.value >= 66
                      ? "#6B8E4E"
                      : r.value >= 33
                        ? "#C98A2E"
                        : "#D4A574",
                }}
              />
              {/* inline label if bar is wide enough */}
              {r.value * scale > 22 && (
                <span className="absolute top-1/2 -translate-y-1/2 start-2 text-[11px] font-semibold text-white/95 tabular-nums">
                  {r.value}%
                </span>
              )}
            </div>

            {/* Numeric */}
            <div className="text-end tabular-nums">
              <span className="font-bold text-ink-900">{r.completed}</span>
              <span className="text-ink-400"> / {r.total}</span>
            </div>
          </li>
        ))}
      </ul>

      {/* Axis hint */}
      <div className="mt-4 flex items-center justify-between text-[10.5px] text-ink-400 tabular-nums">
        <span>0%</span>
        <span>{Math.round(maxValue / 2)}%</span>
        <span>{maxValue}%</span>
      </div>
    </div>
  );
}
