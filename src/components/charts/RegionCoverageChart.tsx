"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HeritageSite, Region } from "@/lib/types";
import { pct } from "@/lib/utils";

export function RegionCoverageChart({
  regions,
  sites,
}: {
  regions: Region[];
  sites: HeritageSite[];
}) {
  const data = regions.map((r) => {
    const regionSites = sites.filter((s) => s.regionId === r.id);
    const completed = regionSites.filter((x) => x.status === "completed").length;
    return {
      name: r.nameAr.replace("منطقة ", "").replace("المنطقة ", ""),
      value: pct(completed, regionSites.length),
      total: regionSites.length,
      completed,
    };
  });

  return (
    <div className="h-72">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 10, right: 4, left: 4, bottom: 44 }}>
          <CartesianGrid strokeDasharray="0" stroke="#F4F2ED" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#6B7480" }}
            axisLine={{ stroke: "#E8E6E0" }}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            interval={0}
            height={60}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: "#6B7480" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip
            cursor={{ fill: "#F4F2ED" }}
            contentStyle={{
              fontSize: 12,
              borderRadius: 6,
              background: "#FFFFFF",
              border: "1px solid #E8E6E0",
              padding: "8px 10px",
            }}
            labelStyle={{ color: "#0F2E3D", fontWeight: 600 }}
            formatter={(v: number, _n, ctx) => [
              `${v}% (${ctx.payload.completed} من ${ctx.payload.total})`,
              "الإنجاز",
            ]}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={38}>
            {data.map((d, i) => {
              const color =
                d.value >= 66
                  ? "#2E8B57"
                  : d.value >= 33
                    ? "#C98A2E"
                    : "#E05A2C";
              return <Cell key={i} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
