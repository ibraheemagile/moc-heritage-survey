"use client";

import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
  width?: string;
  align?: "start" | "end" | "center";
}

export function DataTable<T>({
  data,
  columns,
  rowKey,
  emptyLabel = "لا توجد بيانات",
  dense = false,
}: {
  data: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  emptyLabel?: string;
  dense?: boolean;
}) {
  if (data.length === 0) {
    return (
      <div className="text-center py-10 text-ink-500 text-sm">{emptyLabel}</div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[13.5px] tabular-nums">
        <thead>
          <tr className="text-start text-ink-500 border-b border-ink-200 bg-ink-100/60">
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  "font-medium text-[11.5px] uppercase tracking-wider",
                  dense ? "py-2.5 px-3" : "py-3 px-4",
                  c.align === "end"
                    ? "text-end"
                    : c.align === "center"
                      ? "text-center"
                      : "text-start",
                  c.className,
                )}
                style={c.width ? { width: c.width } : undefined}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={rowKey(row)}
              className={cn(
                "border-b border-ink-200/70 last:border-0 hover:bg-ink-100/50 transition-colors",
                i % 2 === 1 && "bg-ink-50",
              )}
            >
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={cn(
                    dense ? "py-2.5 px-3" : "py-3 px-4",
                    c.align === "end"
                      ? "text-end"
                      : c.align === "center"
                        ? "text-center"
                        : "text-start",
                    c.className,
                  )}
                >
                  {c.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
