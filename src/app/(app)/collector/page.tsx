"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { HydrationGate } from "@/components/common/HydrationGate";
import { usePlatformStore } from "@/store/usePlatformStore";
import { SiteCard } from "@/components/site/SiteCard";
import { StatCard } from "@/components/ui/StatCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Select, Input, Field } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { pct } from "@/lib/utils";
import type { SiteStatus } from "@/lib/types";
import { STATUS_LABELS_AR } from "@/lib/types";

export default function CollectorPage() {
  return (
    <HydrationGate>
      <CollectorInner />
    </HydrationGate>
  );
}

function CollectorInner() {
  const teams = usePlatformStore((s) => s.teams);
  const regions = usePlatformStore((s) => s.regions);
  const sites = usePlatformStore((s) => s.sites);
  const currentTeamId = usePlatformStore((s) => s.currentTeamId);
  const setCurrentTeam = usePlatformStore((s) => s.setCurrentTeam);

  const [statusFilter, setStatusFilter] = useState<SiteStatus | "all">("all");
  const [q, setQ] = useState("");

  const team = teams.find((t) => t.id === currentTeamId) ?? null;
  const region = team ? regions.find((r) => r.id === team.regionId) : null;

  const mySites = useMemo(
    () => (team ? sites.filter((s) => s.assignedTeamId === team.id) : []),
    [sites, team],
  );

  const filtered = useMemo(() => {
    return mySites.filter((s) => {
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (q.trim() && !s.titleAr.includes(q.trim())) return false;
      return true;
    });
  }, [mySites, statusFilter, q]);

  const counts = useMemo(() => {
    const total = mySites.length;
    const completed = mySites.filter((x) => x.status === "completed").length;
    const inProgress = mySites.filter((x) => x.status === "in_progress").length;
    const pending = mySites.filter((x) => x.status === "pending").length;
    const review = mySites.filter((x) => x.status === "needs_review").length;
    return { total, completed, inProgress, pending, review };
  }, [mySites]);

  return (
    <>
      <PageHeader
        eyebrow="01 — الميدان"
        title="جامع البيانات"
        subtitle="المواقع المسندة إلى فريقك في هذه الحملة — اختر موقعاً للبدء في التوثيق الميداني."
        action={
          <div className="min-w-[280px] lg:min-w-[340px]">
            <Field label="الفريق المستخدِم">
              <Select
                value={currentTeamId ?? ""}
                onChange={(e) => setCurrentTeam(e.target.value || null)}
              >
                <option value="">— اختر الفريق —</option>
                {teams.map((t) => {
                  const r = regions.find((x) => x.id === t.regionId);
                  return (
                    <option key={t.id} value={t.id}>
                      {t.code} — {r?.nameAr} — {t.leaderName}
                    </option>
                  );
                })}
              </Select>
            </Field>
          </div>
        }
      />

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 space-y-6">
        {!team ? (
          <EmptyState
            icon={<Icon name="team" size={28} />}
            title="اختر فريقك لبدء العمل"
            description="سيتم عرض جميع المواقع المسندة إلى فريقك مع نموذج التوثيق الميداني."
          />
        ) : (
          <>
            {/* Team card */}
            <div className="bg-white border border-ink-200 rounded-md shadow-card flex flex-col md:flex-row md:items-center gap-5 p-5">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="h-12 w-12 rounded-md bg-amber-500 text-white font-mono font-bold flex items-center justify-center text-[13px] shrink-0">
                  {team.code}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-0.5">
                    فريق {region?.nameAr}
                  </div>
                  <div className="font-arabic font-bold text-[16px] text-ink-900">
                    {team.leaderName}{" "}
                    <span className="text-ink-400 font-normal">•</span>{" "}
                    <span className="text-ink-600 font-normal">
                      {team.assistantName}
                    </span>
                  </div>
                  <div className="text-[12px] text-ink-500 mt-0.5 tabular-nums">
                    {team.phone}
                  </div>
                </div>
              </div>
              <div className="md:w-72">
                <div className="flex items-center justify-between mb-2 text-[12px]">
                  <span className="text-ink-500">نسبة الإنجاز</span>
                  <span className="font-bold tabular-nums text-ink-900">
                    {pct(counts.completed, counts.total)}%
                  </span>
                </div>
                <ProgressBar value={pct(counts.completed, counts.total)} />
                <div className="text-[11px] text-ink-500 mt-1.5 tabular-nums">
                  {counts.completed} من {counts.total} موقع
                </div>
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                accent="primary"
                label="مسند إليك"
                value={counts.total}
                hint="إجمالي المواقع"
              />
              <StatCard
                label="مكتمل"
                value={counts.completed}
                hint={`${pct(counts.completed, counts.total)}% من المسند`}
              />
              <StatCard label="قيد التنفيذ" value={counts.inProgress} />
              <StatCard
                accent="muted"
                label="لم يبدأ"
                value={counts.pending}
                hint={`${counts.review} بحاجة لمراجعة`}
              />
            </div>

            {/* Filters */}
            <div className="bg-white border border-ink-200 rounded-md shadow-card p-4 flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <Field label="بحث باسم الموقع">
                  <div className="relative">
                    <Icon
                      name="search"
                      size={16}
                      className="absolute top-1/2 -translate-y-1/2 start-3 text-ink-400"
                    />
                    <Input
                      placeholder="اكتب اسم الموقع..."
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      className="ps-9"
                    />
                  </div>
                </Field>
              </div>
              <div className="w-full md:w-[220px]">
                <Field label="الحالة">
                  <Select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as SiteStatus | "all")
                    }
                  >
                    <option value="all">جميع الحالات</option>
                    {(Object.keys(STATUS_LABELS_AR) as SiteStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABELS_AR[s]}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="text-[12.5px] text-ink-500 tabular-nums pb-2.5 whitespace-nowrap">
                يعرض{" "}
                <strong className="text-ink-900">{filtered.length}</strong> من{" "}
                {counts.total} موقع
              </div>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <EmptyState
                icon={<Icon name="search" size={28} />}
                title="لا توجد نتائج"
                description="لم نجد مواقع مطابقة للبحث والفلاتر الحالية."
              />
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((site) => (
                  <SiteCard
                    key={site.id}
                    site={site}
                    region={region ?? undefined}
                    href={`/collector/${site.id}`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
