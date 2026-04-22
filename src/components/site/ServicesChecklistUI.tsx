"use client";

import type { ServicesChecklist } from "@/lib/types";
import { SERVICE_LABELS_AR } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function ServicesChecklistUI({
  value,
  onChange,
}: {
  value: ServicesChecklist;
  onChange: (v: ServicesChecklist) => void;
}) {
  const keys = Object.keys(SERVICE_LABELS_AR) as Array<keyof ServicesChecklist>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {keys.map((k) => {
        const checked = value[k];
        return (
          <label
            key={k}
            className={cn(
              "flex items-center gap-2.5 py-2.5 px-3 rounded-md border cursor-pointer transition-colors text-[13.5px]",
              checked
                ? "bg-amber-50 border-amber-500/50 text-amber-700"
                : "bg-white border-ink-200 hover:border-ink-300 text-ink-700",
            )}
          >
            <div
              className={cn(
                "h-[18px] w-[18px] rounded-sm border flex items-center justify-center shrink-0 transition-colors",
                checked
                  ? "bg-amber-500 border-amber-500 text-white"
                  : "bg-white border-ink-300",
              )}
            >
              {checked && <Icon name="check" size={12} />}
            </div>
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => onChange({ ...value, [k]: e.target.checked })}
              className="sr-only"
            />
            <span className="font-medium">{SERVICE_LABELS_AR[k]}</span>
          </label>
        );
      })}
    </div>
  );
}
