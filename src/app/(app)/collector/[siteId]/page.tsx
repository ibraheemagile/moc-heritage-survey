"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { HydrationGate } from "@/components/common/HydrationGate";
import { PageHeader } from "@/components/common/PageHeader";
import { defaultServices, usePlatformStore } from "@/store/usePlatformStore";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { StatusBadge, PriorityBadge, Badge } from "@/components/ui/Badge";
import { PhotoUploader } from "@/components/site/PhotoUploader";
import { ServicesChecklistUI } from "@/components/site/ServicesChecklistUI";
import { Icon } from "@/components/ui/Icon";
import { formatDateAr, uid } from "@/lib/utils";
import type { VisitRecord, PhotoEntry, ServicesChecklist } from "@/lib/types";

const FALLBACK_IMG =
  "https://heritage.moc.gov.sa/-/media/Project/Ministries/Commission/heritage/souq.jpg";

export default function CollectorSitePage() {
  return (
    <HydrationGate>
      <Inner />
    </HydrationGate>
  );
}

function Inner() {
  const { siteId } = useParams<{ siteId: string }>();
  const router = useRouter();

  const sites = usePlatformStore((s) => s.sites);
  const teams = usePlatformStore((s) => s.teams);
  const regions = usePlatformStore((s) => s.regions);
  const visits = usePlatformStore((s) => s.visits);
  const addOrUpdateVisit = usePlatformStore((s) => s.addOrUpdateVisit);
  const currentTeamId = usePlatformStore((s) => s.currentTeamId);

  const site = sites.find((s) => s.id === siteId);
  const team = teams.find((t) => t.id === (site?.assignedTeamId ?? currentTeamId));
  const region = site ? regions.find((r) => r.id === site.regionId) : null;
  const existing = useMemo(
    () => visits.find((v) => v.siteId === siteId),
    [visits, siteId],
  );

  const [photos, setPhotos] = useState<PhotoEntry[]>(existing?.photos ?? []);
  const [services, setServices] = useState<ServicesChecklist>(
    existing?.services ?? defaultServices,
  );
  const [entrancesCount, setEntrancesCount] = useState<number>(
    existing?.entrances.count ?? 1,
  );
  const [entrancesNotes, setEntrancesNotes] = useState(
    existing?.entrances.notes ?? "",
  );
  const [accessibilityNotes, setAccessibilityNotes] = useState(
    existing?.accessibilityNotes ?? "",
  );
  const [generalNotes, setGeneralNotes] = useState(
    existing?.generalNotes ?? "",
  );
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(
    existing?.gps ?? null,
  );
  const [capturingGps, setCapturingGps] = useState(false);
  const [banner, setBanner] = useState<{ kind: "info" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (existing) {
      setPhotos(existing.photos);
      setServices(existing.services);
      setEntrancesCount(existing.entrances.count);
      setEntrancesNotes(existing.entrances.notes);
      setAccessibilityNotes(existing.accessibilityNotes);
      setGeneralNotes(existing.generalNotes);
      setGps(existing.gps);
    }
  }, [existing?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!site) {
    return (
      <div className="max-w-[720px] mx-auto px-4 py-20 text-center">
        <div className="text-ink-500 mb-3">الموقع غير موجود.</div>
        <Link
          href="/collector"
          className="text-amber-600 font-medium inline-flex items-center gap-1"
        >
          <Icon name="chevron-right" size={14} />
          العودة إلى قائمة المواقع
        </Link>
      </div>
    );
  }

  const captureGps = () => {
    setCapturingGps(true);
    if (!navigator.geolocation) {
      setGps({ lat: site.coords.lat, lng: site.coords.lng });
      setCapturingGps(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGps({
          lat: +pos.coords.latitude.toFixed(5),
          lng: +pos.coords.longitude.toFixed(5),
        });
        setCapturingGps(false);
      },
      () => {
        setGps({ lat: site.coords.lat, lng: site.coords.lng });
        setCapturingGps(false);
      },
      { enableHighAccuracy: true, timeout: 5000 },
    );
  };

  const save = (submitted: boolean) => {
    if (!team) {
      setBanner({ kind: "error", text: "لا يمكن الحفظ: الموقع غير مسند لفريق." });
      return;
    }
    if (submitted && photos.length === 0) {
      setBanner({
        kind: "error",
        text: "الإرسال يتطلب إضافة صورة واحدة على الأقل.",
      });
      return;
    }
    const record: VisitRecord = {
      id: existing?.id ?? uid("v"),
      siteId: site.id,
      teamId: team.id,
      visitedAt: new Date().toISOString(),
      photos,
      services,
      entrances: { count: entrancesCount, notes: entrancesNotes },
      accessibilityNotes,
      generalNotes,
      gps,
      submitted,
    };
    addOrUpdateVisit(record);
    setBanner({
      kind: "info",
      text: submitted
        ? "تم إرسال الزيارة للمراجعة وتحديث حالة الموقع إلى مكتمل."
        : "تم حفظ المسودة محلياً.",
    });
    if (submitted) {
      setTimeout(() => router.push("/collector"), 900);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow={region?.nameAr}
        title={site.titleAr}
        subtitle={site.category}
        action={
          <Link
            href="/collector"
            className="text-[13px] text-ink-600 hover:text-ink-900 transition-colors inline-flex items-center gap-1.5"
          >
            <Icon name="chevron-right" size={14} />
            العودة للقائمة
          </Link>
        }
      />

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 grid lg:grid-cols-[340px_1fr] gap-6">
        {/* Context column */}
        <aside className="space-y-4">
          <div className="bg-white border border-ink-200 rounded-md shadow-card overflow-hidden">
            <div className="relative h-48 bg-ink-100">
              <Image
                src={site.imageUrl || FALLBACK_IMG}
                alt={site.titleAr}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 340px, 100vw"
                unoptimized
              />
            </div>
            <div className="p-5 space-y-4">
              <div className="flex flex-wrap gap-3">
                <StatusBadge status={site.status} />
                <PriorityBadge priority={site.priority} />
              </div>
              <dl className="text-[13px] space-y-2.5">
                <Row label="الفئة" value={site.category} />
                <Row
                  label="المنطقة"
                  value={region?.nameAr ?? "—"}
                />
                <Row
                  label="الإحداثيات"
                  value={
                    <span className="tabular-nums font-mono text-[12px]">
                      {site.coords.lat}, {site.coords.lng}
                    </span>
                  }
                />
                <Row
                  label="موعد الزيارة"
                  value={formatDateAr(site.plannedVisitDate)}
                />
              </dl>
            </div>
          </div>

          {team && (
            <div className="bg-white border border-ink-200 rounded-md shadow-card p-5">
              <div className="text-[10.5px] uppercase tracking-widest text-saudi-gold font-semibold mb-2">
                الفريق المكلف
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-amber-500 text-white font-mono font-bold text-[12px] flex items-center justify-center shrink-0">
                  {team.code}
                </div>
                <div>
                  <div className="font-arabic font-bold text-[14px] text-ink-900 leading-tight">
                    {team.leaderName}
                  </div>
                  <div className="text-[12px] text-ink-500">
                    {team.assistantName}
                  </div>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Form column */}
        <div className="space-y-5">
          {banner && (
            <div
              className={`border rounded-md px-4 py-3 text-[13.5px] flex items-start gap-2 ${
                banner.kind === "error"
                  ? "bg-orange-50 border-orange-500/40 text-orange-600"
                  : "bg-amber-50 border-amber-500/40 text-amber-700"
              }`}
            >
              <Icon
                name={banner.kind === "error" ? "alert" : "info"}
                size={16}
                className="mt-0.5 shrink-0"
              />
              {banner.text}
            </div>
          )}

          <Card>
            <CardHeader
              eyebrow="01"
              title="صور الموقع"
              subtitle="صور حديثة للمدخل، الواجهة، الخدمات، والمحيط"
            />
            <CardBody>
              <PhotoUploader photos={photos} onChange={setPhotos} />
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              eyebrow="02"
              title="الخدمات المتوفرة"
              subtitle="حدد جميع الخدمات الموجودة فعلياً في الموقع"
            />
            <CardBody>
              <ServicesChecklistUI value={services} onChange={setServices} />
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              eyebrow="03"
              title="المداخل"
              subtitle="عدد ووصف المداخل الرئيسية"
            />
            <CardBody>
              <div className="grid md:grid-cols-[140px_1fr] gap-4">
                <Field label="عدد المداخل" required>
                  <Input
                    type="number"
                    min={0}
                    max={20}
                    value={entrancesCount}
                    onChange={(e) =>
                      setEntrancesCount(Math.max(0, Number(e.target.value)))
                    }
                  />
                </Field>
                <Field label="ملاحظات المداخل">
                  <Input
                    placeholder="المدخل الرئيسي الشرقي مفتوح، الغربي مغلق..."
                    value={entrancesNotes}
                    onChange={(e) => setEntrancesNotes(e.target.value)}
                  />
                </Field>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              eyebrow="04"
              title="الموقع الجغرافي"
              subtitle="التقاط الإحداثيات من الجهاز"
            />
            <CardBody>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={captureGps}
                  loading={capturingGps}
                >
                  <Icon name="map-pin" size={15} />
                  التقاط الموقع الحالي
                </Button>
                {gps ? (
                  <div className="text-[13px] bg-amber-50 border border-amber-500/40 text-amber-700 rounded px-3 py-2 tabular-nums font-mono">
                    {gps.lat}, {gps.lng}
                  </div>
                ) : (
                  <div className="text-[12.5px] text-ink-500">
                    لم يتم التقاط GPS بعد — سيُستخدم موقع الموقع التقديري.
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader eyebrow="05" title="ملاحظات عامة" />
            <CardBody>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="الوصول وذوو الإعاقة">
                  <Textarea
                    placeholder="مسارات الوصول، منحدرات، حالة الطرق..."
                    value={accessibilityNotes}
                    onChange={(e) => setAccessibilityNotes(e.target.value)}
                  />
                </Field>
                <Field label="ملاحظات عامة">
                  <Textarea
                    placeholder="الحالة العامة، توصيات، تنبيهات..."
                    value={generalNotes}
                    onChange={(e) => setGeneralNotes(e.target.value)}
                  />
                </Field>
              </div>
            </CardBody>
          </Card>

          <div className="flex flex-wrap gap-2.5 justify-end pt-2 pb-4">
            <Button variant="secondary" onClick={() => save(false)}>
              حفظ كمسودة
            </Button>
            <Button variant="primary" onClick={() => save(true)}>
              إرسال للمراجعة
              <Icon name="arrow-left" size={14} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-ink-500 shrink-0">{label}</dt>
      <dd className="text-ink-900 font-medium text-end">{value}</dd>
    </div>
  );
}
