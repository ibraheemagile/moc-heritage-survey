"use client";

import Image from "next/image";
import Link from "next/link";
import type { HeritageSite, Region } from "@/lib/types";
import { PriorityBadge, StatusBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { formatDateAr, daysFromNow, cn } from "@/lib/utils";

const FALLBACK =
  "https://heritage.moc.gov.sa/-/media/Project/Ministries/Commission/heritage/souq.jpg";

export function SiteCard({
  site,
  region,
  href,
}: {
  site: HeritageSite;
  region?: Region;
  href: string;
}) {
  const d = daysFromNow(site.plannedVisitDate);
  const overdue = d !== null && d < 0 && site.status !== "completed";

  return (
    <Link
      href={href}
      className="group relative block bg-white border border-ink-200 rounded-md shadow-card overflow-hidden hover:shadow-cardHover hover:border-amber-500/40 transition-all"
    >
      <div className="relative h-40 bg-ink-100 overflow-hidden">
        <Image
          src={site.imageUrl || FALLBACK}
          alt={site.titleAr}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
          unoptimized
        />
        <div className="absolute top-3 start-3">
          <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur rounded-full px-2.5 py-1 text-[11px] font-medium text-ink-800 border border-ink-200">
            <StatusBadge status={site.status} />
          </span>
        </div>
        {overdue && (
          <div className="absolute top-3 end-3">
            <span className="inline-flex items-center gap-1 bg-orange-500 text-white text-[10.5px] font-semibold px-2 py-1 rounded">
              <Icon name="alert" size={11} />
              متأخر {Math.abs(d)} يوم
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-[11px] text-ink-500 mb-1.5">
          <span>{site.category}</span>
          {region && (
            <>
              <span className="text-ink-300">•</span>
              <span>{region.nameAr}</span>
            </>
          )}
        </div>
        <h4 className="font-arabic font-bold text-[15px] leading-[1.4] line-clamp-2 mb-3 text-ink-900 group-hover:text-amber-600 transition-colors min-h-[42px]">
          {site.titleAr}
        </h4>
        <div className="flex items-center justify-between pt-2 border-t border-ink-100">
          <PriorityBadge priority={site.priority} />
          <span
            className={cn(
              "text-[11.5px] flex items-center gap-1 tabular-nums",
              overdue ? "text-orange-500 font-medium" : "text-ink-500",
            )}
          >
            <Icon name="calendar" size={12} />
            {site.plannedVisitDate
              ? formatDateAr(site.plannedVisitDate)
              : "غير مجدول"}
          </span>
        </div>
      </div>
    </Link>
  );
}
