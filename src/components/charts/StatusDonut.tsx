"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { HeritageSite } from "@/lib/types";
import { STATUS_LABELS_AR } from "@/lib/types";

/**
 * Heritage-warm status palette — pulled from the ministry logo's stripe:
 * olive-green (completed), burnt-orange (review), amber (progress), sand (pending).
 * Every color sits in the same tonal family so the donut reads as a
 * unified visual, not a rainbow of status colors.
 */
const COLORS: Record<string, string> = {
  completed: "#6B8E4E", // olive
  in_progress: "#C98A2E", // amber
  needs_review: "#E05A2C", // burnt orange
  pending: "#BDB2A0", // warm stone
};

export function StatusDonut({ sites }: { sites: HeritageSite[] }) {
  const counts = sites.reduce<Record<string, number>>((acc, s) => {
    acc[s.status] = (acc[s.status] ?? 0) + 1;
    return acc;
  }, {});
  const data = (["completed", "in_progress", "needs_review", "pending"] as const)
    .filter((k) => counts[k])
    .map((k) => ({
      name: STATUS_LABELS_AR[k],
      key: k,
      value: counts[k],
    }));
  const total = sites.length;

  return (
    <div>
      <div className="h-56 relative">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={62}
              outerRadius={92}
              paddingAngle={1}
              stroke="#FFFFFF"
              strokeWidth={3}
              startAngle={90}
              endAngle={-270}
            >
              {data.map((d) => (
                <Cell key={d.key} fill={COLORS[d.key] ?? "#C98A2E"} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: 6,
                background: "#FFFFFF",
                border: "1px solid #E8E6E0",
                padding: "6px 10px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="numeric-display text-[34px] font-bold leading-none tabular-nums text-ink-900">
            {total.toLocaleString("ar-SA")}
          </div>
          <div className="text-[10.5px] uppercase tracking-widest text-amber-500 mt-1 font-semibold">
            موقع أثري
          </div>
        </div>
      </div>
      <ul className="mt-4 space-y-2">
        {data.map((d) => {
          const p = total > 0 ? Math.round((d.value / total) * 100) : 0;
          return (
            <li
              key={d.key}
              className="flex items-center justify-between text-[13px]"
            >
              <span className="flex items-center gap-2.5 text-ink-700">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: COLORS[d.key] }}
                />
                {d.name}
              </span>
              <span className="flex items-center gap-2 tabular-nums">
                <span className="text-[11px] text-ink-400">{p}%</span>
                <span className="font-bold text-ink-900">
                  {d.value.toLocaleString("ar-SA")}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
