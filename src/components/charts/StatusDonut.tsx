"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { HeritageSite } from "@/lib/types";
import { STATUS_LABELS_AR } from "@/lib/types";

const COLORS: Record<string, string> = {
  completed: "#2E8B57",
  in_progress: "#2563EB",
  needs_review: "#D19C3B",
  pending: "#9AA2AA",
};

export function StatusDonut({ sites }: { sites: HeritageSite[] }) {
  const counts = sites.reduce<Record<string, number>>((acc, s) => {
    acc[s.status] = (acc[s.status] ?? 0) + 1;
    return acc;
  }, {});
  const data = Object.entries(counts).map(([k, v]) => ({
    name: STATUS_LABELS_AR[k as keyof typeof STATUS_LABELS_AR],
    key: k,
    value: v,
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
              innerRadius={58}
              outerRadius={86}
              paddingAngle={1.5}
              stroke="#FFFFFF"
              strokeWidth={3}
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
          <div className="numeric-display text-[32px] font-bold leading-none tabular-nums text-ink-900">
            {total}
          </div>
          <div className="text-[10.5px] uppercase tracking-widest text-amber-500 mt-1 font-semibold">
            موقع
          </div>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5">
        {data.map((d) => (
          <li
            key={d.key}
            className="flex items-center justify-between text-[13px]"
          >
            <span className="flex items-center gap-2 text-ink-700">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: COLORS[d.key] }}
              />
              {d.name}
            </span>
            <span className="font-semibold tabular-nums text-ink-900">
              {d.value.toLocaleString("ar-SA")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
