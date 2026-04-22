"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { HydrationGate } from "@/components/common/HydrationGate";
import { PageHeader } from "@/components/common/PageHeader";
import { usePlatformStore } from "@/store/usePlatformStore";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Button } from "@/components/ui/Button";
import { Field, Select, Input } from "@/components/ui/Input";
import { StatusBadge, PriorityBadge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { daysFromNow, pct } from "@/lib/utils";
import type { HeritageSite } from "@/lib/types";

const SitesGantt = dynamic(
  () => import("@/components/plan/SitesGantt").then((m) => m.SitesGantt),
  {
    ssr: false,
    loading: () => (
      <div className="p-10 text-center text-ink-500 text-sm">
        جارٍ تحميل المخطط الزمني…
      </div>
    ),
  },
);

export default function PlanPage() {
  return (
    <HydrationGate>
      <Inner />
    </HydrationGate>
  );
}

function Inner() {
  const sites = usePlatformStore((s) => s.sites);
  const teams = usePlatformStore((s) => s.teams);
  const regions = usePlatformStore((s) => s.regions);
  const updateSite = usePlatformStore((s) => s.updateSite);
  const autoAssign = usePlatformStore((s) => s.autoAssignUnassigned);

  const [regionFilter, setRegionFilter] = useState<string>("all");
  const [teamFilter, setTeamFilter] = useState<string>("all");
  const [q, setQ] = useState("");

  const filteredSites = useMemo(() => {
    return sites.filter((s) => {
      if (regionFilter !== "all" && s.regionId !== regionFilter) return false;
      if (teamFilter === "unassigned" && s.assignedTeamId) return false;
      if (
        teamFilter !== "all" &&
        teamFilter !== "unassigned" &&
        s.assignedTeamId !== teamFilter
      )
        return false;
      if (q.trim() && !s.titleAr.includes(q.trim())) return false;
      return true;
    });
  }, [sites, regionFilter, teamFilter, q]);

  const summary = useMemo(() => {
    const scheduled = filteredSites.filter((x) => x.plannedVisitDate).length;
    const unassigned = filteredSites.filter((x) => !x.assignedTeamId).length;
    const overdue = filteredSites.filter((x) => {
      if (x.status === "completed") return false;
      const d = daysFromNow(x.plannedVisitDate);
      return d !== null && d < 0;
    }).length;
    return {
      total: filteredSites.length,
      scheduled,
      unassigned,
      overdue,
    };
  }, [filteredSites]);

  const visibleTeams = useMemo(() => {
    let t = teams;
    if (regionFilter !== "all") t = t.filter((x) => x.regionId === regionFilter);
    if (teamFilter !== "all" && teamFilter !== "unassigned")
      t = t.filter((x) => x.id === teamFilter);
    return t;
  }, [teams, regionFilter, teamFilter]);

  const columns: Column<HeritageSite>[] = [
    {
      key: "title",
      header: "الموقع",
      render: (s) => (
        <div>
          <div className="font-medium text-ink-900 line-clamp-1">{s.titleAr}</div>
          <div className="text-[11px] text-ink-500">{s.category}</div>
        </div>
      ),
    },
    {
      key: "region",
      header: "المنطقة",
      render: (s) => (
        <span className="text-[12.5px]">
          {regions.find((r) => r.id === s.regionId)?.nameAr ?? "—"}
        </span>
      ),
    },
    {
      key: "team",
      header: "الفريق",
      render: (s) => {
        const regionTeams = teams.filter((t) => t.regionId === s.regionId);
        return (
          <Select
            value={s.assignedTeamId ?? ""}
            onChange={(e) =>
              updateSite(s.id, { assignedTeamId: e.target.value || null })
            }
            className="!h-8 !text-[12px] min-w-[160px]"
          >
            <option value="">— غير مسند —</option>
            {regionTeams.map((t) => (
              <option key={t.id} value={t.id}>
                {t.code} • {t.leaderName}
              </option>
            ))}
          </Select>
        );
      },
    },
    {
      key: "date",
      header: "تاريخ الزيارة",
      render: (s) => (
        <Input
          type="date"
          value={
            s.plannedVisitDate
              ? new Date(s.plannedVisitDate).toISOString().slice(0, 10)
              : ""
          }
          onChange={(e) =>
            updateSite(s.id, {
              plannedVisitDate: e.target.value
                ? new Date(e.target.value).toISOString()
                : null,
            })
          }
          className="!h-8 !text-[12px] min-w-[140px]"
        />
      ),
    },
    {
      key: "priority",
      header: "الأولوية",
      render: (s) => <PriorityBadge priority={s.priority} />,
    },
    {
      key: "status",
      header: "الحالة",
      render: (s) => <StatusBadge status={s.status} />,
    },
    {
      key: "action",
      header: "",
      render: (s) => (
        <Link
          href={`/collector/${s.id}`}
          className="text-[12px] text-amber-600 hover:text-amber-500 inline-flex items-center gap-1"
        >
          فتح
          <Icon name="chevron-left" size={12} />
        </Link>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="03 — التخطيط"
        title="خطة جمع البيانات"
        subtitle="خطط وأسنِد جداول الزيارات الميدانية للأسابيع القادمة."
        action={
          <Button variant="primary" onClick={() => autoAssign()}>
            <Icon name="target" size={15} />
            توزيع تلقائي
          </Button>
        }
      />

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            accent="primary"
            label="مواقع معروضة"
            value={summary.total.toLocaleString("ar-SA")}
          />
          <StatCard
            label="مجدول بموعد"
            value={summary.scheduled.toLocaleString("ar-SA")}
            hint={`${pct(summary.scheduled, summary.total)}% من المعروض`}
          />
          <StatCard
            label="غير مسند"
            value={summary.unassigned.toLocaleString("ar-SA")}
            hint="ينتظر تعيين فريق"
            accent={summary.unassigned > 0 ? "muted" : "default"}
          />
          <StatCard
            label="متأخر عن الموعد"
            value={summary.overdue.toLocaleString("ar-SA")}
          />
        </div>

        {/* Filters */}
        <Card>
          <CardBody className="!py-4">
            <div className="grid md:grid-cols-4 gap-4 items-end">
              <Field label="بحث">
                <div className="relative">
                  <Icon
                    name="search"
                    size={15}
                    className="absolute top-1/2 -translate-y-1/2 start-3 text-ink-400"
                  />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="اسم الموقع..."
                    className="ps-9"
                  />
                </div>
              </Field>
              <Field label="المنطقة">
                <Select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                >
                  <option value="all">جميع المناطق</option>
                  {regions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.nameAr}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="الفريق">
                <Select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                >
                  <option value="all">جميع الفرق</option>
                  <option value="unassigned">غير المسندة فقط</option>
                  {teams
                    .filter(
                      (t) => regionFilter === "all" || t.regionId === regionFilter,
                    )
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.code} — {t.leaderName}
                      </option>
                    ))}
                </Select>
              </Field>
              <div className="text-[12.5px] text-ink-500 pb-2.5 tabular-nums">
                عرض{" "}
                <strong className="text-ink-900">{filteredSites.length}</strong>{" "}
                موقع
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Gantt */}
        <Card>
          <CardHeader
            eyebrow="مخطط جانت"
            title="الجدول الزمني للزيارات"
            subtitle="كل شريط يمثّل زيارة موقع • اسحب الأشرطة لإعادة الجدولة"
          />
          <SitesGantt
            sites={filteredSites.filter(
              (s) =>
                visibleTeams.some((t) => t.id === s.assignedTeamId) &&
                s.plannedVisitDate,
            )}
            teams={visibleTeams}
            regions={regions}
            onDateChange={(siteId, newStart) =>
              updateSite(siteId, { plannedVisitDate: newStart.toISOString() })
            }
          />
        </Card>

        {/* Assignment table */}
        <Card>
          <CardHeader
            eyebrow="إسناد"
            title="جدول المواقع"
            subtitle="عدّل الفريق المسند وتاريخ الزيارة مباشرة — يُحفظ تلقائياً"
          />
          <DataTable
            data={filteredSites.slice(0, 200)}
            columns={columns}
            rowKey={(s) => s.id}
            dense
            emptyLabel="لا توجد مواقع مطابقة للفلاتر."
          />
          {filteredSites.length > 200 && (
            <div className="text-[11.5px] text-ink-500 py-3 text-center border-t border-ink-100">
              يعرض أول 200 موقع — استخدم الفلاتر لتضييق النتائج.
            </div>
          )}
        </Card>
      </div>
    </>
  );
}

