import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  accent = "default",
  trend,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  accent?: "default" | "primary" | "muted";
  trend?: { direction: "up" | "down" | "flat"; text: string };
}) {
  const border =
    accent === "primary"
      ? "border-s-2 border-s-amber-500"
      : accent === "muted"
        ? "border-s-2 border-s-orange-500"
        : "";

  return (
    <div
      className={cn(
        "bg-white border border-ink-200 rounded-md shadow-card px-5 py-4",
        border,
      )}
    >
      <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
        {label}
      </div>
      <div className="numeric-display text-[32px] font-bold leading-none text-ink-900">
        {value}
      </div>
      <div className="flex items-center justify-between mt-2.5 min-h-[18px]">
        {hint && (
          <span className="text-[12px] text-ink-500 leading-tight">{hint}</span>
        )}
        {trend && (
          <span
            className={cn(
              "text-[11px] font-medium inline-flex items-center gap-0.5",
              trend.direction === "up"
                ? "text-status-success"
                : trend.direction === "down"
                  ? "text-status-error"
                  : "text-ink-500",
            )}
          >
            {trend.direction === "up"
              ? "▲"
              : trend.direction === "down"
                ? "▼"
                : "—"}
            {trend.text}
          </span>
        )}
      </div>
    </div>
  );
}
