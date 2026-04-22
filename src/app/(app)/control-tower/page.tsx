"use client";

import { useMemo } from "react";
import { HydrationGate } from "@/components/common/HydrationGate";
import { PageHeader } from "@/components/common/PageHeader";
import { usePlatformStore } from "@/store/usePlatformStore";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { KsaMap } from "@/components/maps/KsaMap";
import { StatusDonut } from "@/components/charts/StatusDonut";
import { RegionCoverageChart } from "@/components/charts/RegionCoverageChart";
import { Icon } from "@/components/ui/Icon";
import { daysFromNow, formatDateAr, pct } from "@/lib/utils";
import type { Team } from "@/lib/types";

export default function ControlTowerPage() {
  return (
    <HydrationGate>
      <Inner />
    </HydrationGate>
  );
}

interface TeamRow {
  team: Team;
  regionName: string;
  assigned: number;
  completed: number;
  inProgress: number;
  completion: number;
  lastActivityIso: string | null;
}

function Inner() {
  const sites = usePlatformStore((s) => s.sites);
  const teams = usePlatformStore((s) => s.teams);
  const regions = usePlatformStore((s) => s.regions);
  const visits = usePlatformStore((s) => s.visits);

  const kpis = useMemo(() => {
    const completed = sites.filter((x) => x.status === "completed").length;
    const inProgress = sites.filter((x) => x.status === "in_progress").length;
    const needsReview = sites.filter((x) => x.status === "needs_review").length;
    const overdue = sites.filter((x) => {
      if (x.status === "completed") return false;
      const d = daysFromNow(x.plannedVisitDate);
      return d !== null && d < 0;
    }).length;
    return {
      total: sites.length,
      completed,
      inProgress,
      needsReview,
      overdue,
      completion: pct(completed, sites.length),
    };
  }, [sites]);

  const teamRows = useMemo<TeamRow[]>(() => {
    return teams
      .map((t) => {
        const regionName =
          regions.find((r) => r.id === t.regionId)?.nameAr ?? "—";
        const mySites = sites.filter((s) => s.assignedTeamId === t.id);
        const completed = mySites.filter((x) => x.status === "completed").length;
        const inProgress = mySites.filter((x) => x.status === "in_progress").length;
        const lastVisit = visits
          .filter((v) => v.teamId === t.id)
          .map((v) => v.visitedAt)
          .sort()
          .pop();
        const fallbackLast = mySites
          .map((x) => x.completedAt)
          .filter(Boolean)
          .sort()
          .pop();
        return {
          team: t,
          regionName,
          assigned: mySites.length,
          completed,
          inProgress,
          completion: pct(completed, mySites.length),
          lastActivityIso: (lastVisit ?? fallbackLast) as string | null,
        };
      })
      .sort((a, b) => b.completion - a.completion);
  }, [teams, regions, sites, visits]);

  const recentActivity = useMemo(() => {
    const entries: Array<{
      id: string;
      siteTitle: string;
      teamCode: string;
      region: string;
      when: string;
      status: string;
    }> = [];

    visits.forEach((v) => {
      const site = sites.find((s) => s.id === v.siteId);
      const team = teams.find((t) => t.id === v.teamId);
      const region = regions.find((r) => r.id === site?.regionId);
      if (site && team) {
        entries.push({
          id: v.id,
          siteTitle: site.titleAr,
          teamCode: team.code,
          region: region?.nameAr ?? "—",
          when: v.visitedAt,
          status: v.submitted ? "submitted" : "draft",
        });
      }
    });

    sites
      .filter((s) => s.status === "completed" && s.completedAt)
      .forEach((s) => {
        if (entries.find((e) => e.siteTitle === s.titleAr)) return;
        const team = teams.find((t) => t.id === s.assignedTeamId);
        const region = regions.find((r) => r.id === s.regionId);
        entries.push({
          id: `syn-${s.id}`,
          siteTitle: s.titleAr,
          teamCode: team?.code ?? "—",
          region: region?.nameAr ?? "—",
          when: s.completedAt!,
          status: "completed",
        });
      });

    return entries.sort((a, b) => b.when.localeCompare(a.when)).slice(0, 8);
  }, [visits, sites, teams, regions]);

  const teamColumns: Column<TeamRow>[] = [
    {
      key: "team",
      header: "الفريق",
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <span className="h-7 w-8 rounded bg-ink-100 text-ink-700 text-[10.5px] font-mono font-bold flex items-center justify-center">
            {r.team.code}
          </span>
          <div>
            <div className="font-medium text-ink-900 text-[13px]">
              {r.team.leaderName}
            </div>
            <div className="text-[11px] text-ink-500">{r.regionName}</div>
          </div>
        </div>
      ),
    },
    {
      key: "assigned",
      header: "مكتمل / مسند",
      align: "end",
      render: (r) => (
        <span className="tabular-nums">
          <strong className="text-ink-900">{r.completed}</strong>
          <span className="text-ink-400"> / {r.assigned}</span>
        </span>
      ),
    },
    {
      key: "progress",
      header: "الإنجاز",
      width: "240px",
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <ProgressBar value={r.completion} className="flex-1" size="sm" />
          <span className="text-[12px] text-ink-900 w-9 text-end tabular-nums font-medium">
            {r.completion}%
          </span>
        </div>
      ),
    },
    {
      key: "last",
      header: "آخر نشاط",
      render: (r) =>
        r.lastActivityIso ? (
          <span className="text-[12px] tabular-nums">
            {formatDateAr(r.lastActivityIso)}
          </span>
        ) : (
          <span className="text-[12px] text-ink-400">—</span>
        ),
    },
    {
      key: "badge",
      header: "التقييم",
      render: (r) =>
        r.completion >= 66 ? (
          <Badge tone="success">متقدم</Badge>
        ) : r.completion >= 33 ? (
          <Badge tone="gold">متوسط</Badge>
        ) : (
          <Badge tone="error">متأخر</Badge>
        ),
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="02 — القيادة"
        title="برج التحكم"
        subtitle="لوحة تنفيذية لمتابعة مسح المواقع الأثرية عبر 13 منطقة إدارية و26 فريقاً ميدانياً."
        action={
          <div className="flex items-center gap-2 text-[12px] text-ink-500">
            <span className="h-1.5 w-1.5 rounded-full bg-status-success animate-pulse" />
            مباشر
          </div>
        }
      />

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard
            accent="primary"
            label="إجمالي المواقع"
            value={kpis.total.toLocaleString("ar-SA")}
            hint="عبر 13 منطقة"
          />
          <StatCard
            label="مكتمل"
            value={kpis.completed.toLocaleString("ar-SA")}
            hint={`${kpis.completion}% من الإجمالي`}
            trend={{
              direction: kpis.completion >= 50 ? "up" : "down",
              text: `${kpis.completion}%`,
            }}
          />
          <StatCard
            label="قيد التنفيذ"
            value={kpis.inProgress.toLocaleString("ar-SA")}
          />
          <StatCard
            label="بحاجة لمراجعة"
            value={kpis.needsReview.toLocaleString("ar-SA")}
          />
          <StatCard
            accent="muted"
            label="متأخرة"
            value={kpis.overdue.toLocaleString("ar-SA")}
            hint="عن الموعد المخطط"
          />
        </div>

        {/* Map + Donut */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-6">
          <Card>
            <CardHeader
              eyebrow="خريطة"
              title="التغطية الجغرافية"
              subtitle="الحدود الإدارية لمناطق المملكة الـ13 • مرّر الفأرة على منطقة لعرض التفاصيل"
            />
            <CardBody className="!p-4">
              <KsaMap regions={regions} sites={sites} />
            </CardBody>
          </Card>
          <Card>
            <CardHeader
              eyebrow="توزيع"
              title="حالات المواقع"
              subtitle="مقسّمة حسب الحالة الحالية"
            />
            <CardBody>
              <StatusDonut sites={sites} />
            </CardBody>
          </Card>
        </div>

        {/* Region bar chart */}
        <Card>
          <CardHeader
            eyebrow="قياس"
            title="الإنجاز حسب المنطقة الإدارية"
            subtitle="نسبة المواقع المكتملة في كل منطقة"
          />
          <CardBody>
            <RegionCoverageChart regions={regions} sites={sites} />
          </CardBody>
        </Card>

        {/* Teams + Activity */}
        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          <Card>
            <CardHeader
              eyebrow="أداء"
              title="الفرق الميدانية"
              subtitle="ترتيب تنازلي حسب نسبة الإنجاز"
            />
            <DataTable
              data={teamRows}
              columns={teamColumns}
              rowKey={(r) => r.team.id}
              dense
            />
          </Card>
          <Card>
            <CardHeader
              eyebrow="نشاط"
              title="آخر الإنجازات"
              subtitle="الزيارات والمواقع المكتملة حديثاً"
            />
            <CardBody>
              {recentActivity.length === 0 ? (
                <div className="text-[13px] text-ink-500 py-6 text-center">
                  لم يتم تسجيل زيارات بعد.
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {recentActivity.map((e, i) => (
                    <li
                      key={e.id}
                      className={`flex items-start gap-3 ${
                        i < recentActivity.length - 1
                          ? "pb-3.5 border-b border-ink-100"
                          : ""
                      }`}
                    >
                      <div className="h-7 w-9 rounded bg-ink-100 text-ink-700 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                        {e.teamCode}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-medium text-ink-900 line-clamp-1">
                          {e.siteTitle}
                        </div>
                        <div className="text-[11.5px] text-ink-500 flex items-center gap-1.5">
                          <Icon name="map-pin" size={11} />
                          {e.region}
                        </div>
                        <div className="text-[10.5px] text-ink-400 mt-1 tabular-nums flex items-center gap-1">
                          <Icon name="clock" size={10} />
                          {formatDateAr(e.when, true)}
                        </div>
                      </div>
                      {e.status === "completed" ? (
                        <StatusBadge status="completed" />
                      ) : e.status === "submitted" ? (
                        <StatusBadge status="needs_review" />
                      ) : (
                        <Badge tone="info">مسودة</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}
