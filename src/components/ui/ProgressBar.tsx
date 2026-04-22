import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
  tone = "gold",
  showLabel = false,
  size = "md",
}: {
  value: number;
  className?: string;
  tone?: "gold" | "green" | "orange" | "neutral";
  showLabel?: boolean;
  size?: "sm" | "md";
}) {
  const safe = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "w-full bg-ink-200 rounded-full overflow-hidden",
          size === "sm" ? "h-1" : "h-1.5",
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all",
            tone === "gold"
              ? "bg-amber-500"
              : tone === "green"
                ? "bg-status-success"
                : tone === "orange"
                  ? "bg-orange-500"
                  : "bg-ink-500",
          )}
          style={{ width: `${safe}%` }}
        />
      </div>
      {showLabel && (
        <div className="text-[11px] text-ink-500 mt-1 text-left tabular-nums">
          {safe}%
        </div>
      )}
    </div>
  );
}
