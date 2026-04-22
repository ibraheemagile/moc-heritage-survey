import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { Priority, SiteStatus } from "@/lib/types";
import { PRIORITY_LABELS_AR, STATUS_LABELS_AR } from "@/lib/types";

type Tone =
  | "neutral"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "green"
  | "gold";

const dotColors: Record<Tone, string> = {
  neutral: "bg-ink-400",
  success: "bg-status-success",
  warning: "bg-status-warning",
  error: "bg-status-error",
  info: "bg-status-info",
  green: "bg-status-success",
  gold: "bg-amber-500",
};

export function Badge({
  tone = "neutral",
  className,
  children,
  withDot = true,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone; withDot?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink-700 whitespace-nowrap",
        className,
      )}
      {...props}
    >
      {withDot && <span className={cn("status-dot", dotColors[tone])} />}
      {children}
    </span>
  );
}

const statusTone: Record<SiteStatus, Tone> = {
  pending: "neutral",
  in_progress: "info",
  completed: "success",
  needs_review: "warning",
};

export function StatusBadge({ status }: { status: SiteStatus }) {
  return <Badge tone={statusTone[status]}>{STATUS_LABELS_AR[status]}</Badge>;
}

const priorityTone: Record<Priority, Tone> = {
  low: "neutral",
  medium: "gold",
  high: "error",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge tone={priorityTone[priority]}>{PRIORITY_LABELS_AR[priority]}</Badge>
  );
}
