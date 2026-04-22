"use client";

import { useEffect, useMemo, useState } from "react";
import type { HeritageSite, Region } from "@/lib/types";
import { pct } from "@/lib/utils";

type Ring = [number, number][];
type Polygon = Ring[];
type MultiPolygon = Polygon[];

interface Feature {
  type: "Feature";
  properties: { id: string | null; name: string };
  geometry:
    | { type: "Polygon"; coordinates: Polygon }
    | { type: "MultiPolygon"; coordinates: MultiPolygon };
}

interface FeatureCollection {
  type: "FeatureCollection";
  features: Feature[];
}

const W = 800;
const H = 520;
const PAD = 20;

function createProjection(features: Feature[]) {
  let minLng = Infinity,
    maxLng = -Infinity,
    minLat = Infinity,
    maxLat = -Infinity;

  const walk = (rings: Polygon) => {
    rings.forEach((ring) =>
      ring.forEach(([lng, lat]) => {
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }),
    );
  };

  features.forEach((f) => {
    if (f.geometry.type === "Polygon") walk(f.geometry.coordinates);
    else f.geometry.coordinates.forEach(walk);
  });

  const innerW = W - PAD * 2;
  const innerH = H - PAD * 2;
  const scaleX = innerW / (maxLng - minLng);
  const scaleY = innerH / (maxLat - minLat);
  const scale = Math.min(scaleX, scaleY);
  const offsetX = PAD + (innerW - (maxLng - minLng) * scale) / 2;
  const offsetY = PAD + (innerH - (maxLat - minLat) * scale) / 2;

  return {
    project: (lng: number, lat: number): [number, number] => [
      offsetX + (lng - minLng) * scale,
      offsetY + (maxLat - lat) * scale,
    ],
  };
}

function ringToPath(
  ring: Ring,
  project: (lng: number, lat: number) => [number, number],
): string {
  return ring
    .map(([lng, lat], i) => {
      const [x, y] = project(lng, lat);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function featureToPath(
  f: Feature,
  project: (lng: number, lat: number) => [number, number],
): string {
  if (f.geometry.type === "Polygon") {
    return f.geometry.coordinates
      .map((ring) => ringToPath(ring, project) + "Z")
      .join(" ");
  }
  return f.geometry.coordinates
    .map((poly) =>
      poly.map((ring) => ringToPath(ring, project) + "Z").join(" "),
    )
    .join(" ");
}

function centroid(
  f: Feature,
  project: (lng: number, lat: number) => [number, number],
): [number, number] {
  const ring =
    f.geometry.type === "Polygon"
      ? f.geometry.coordinates[0]
      : f.geometry.coordinates[0][0];
  let sx = 0,
    sy = 0;
  ring.forEach(([lng, lat]) => {
    const [x, y] = project(lng, lat);
    sx += x;
    sy += y;
  });
  return [sx / ring.length, sy / ring.length];
}

interface RegionRow {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  needsReview: number;
}

function fillFor(completion: number, highlight: boolean): string {
  if (completion >= 66) return highlight ? "#1E6B3E" : "#A7D4B8";
  if (completion >= 33) return highlight ? "#C98A2E" : "#F1E0B5";
  if (completion > 0) return highlight ? "#B8441E" : "#F6CFB9";
  return highlight ? "#6B7480" : "#E8E6E0";
}

export function KsaMap({
  regions,
  sites,
}: {
  regions: Region[];
  sites: HeritageSite[];
}) {
  const [data, setData] = useState<FeatureCollection | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/ksa-regions.geojson")
      .then((r) => r.json())
      .then((g: FeatureCollection) => {
        if (alive) setData(g);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const rowsByRegion = useMemo(() => {
    const m = new Map<string, RegionRow>();
    regions.forEach((r) =>
      m.set(r.id, {
        total: 0,
        completed: 0,
        inProgress: 0,
        pending: 0,
        needsReview: 0,
      }),
    );
    sites.forEach((s) => {
      const row = m.get(s.regionId);
      if (!row) return;
      row.total++;
      if (s.status === "completed") row.completed++;
      else if (s.status === "in_progress") row.inProgress++;
      else if (s.status === "needs_review") row.needsReview++;
      else row.pending++;
    });
    return m;
  }, [regions, sites]);

  const proj = useMemo(
    () => (data ? createProjection(data.features) : null),
    [data],
  );

  if (!data || !proj) {
    return (
      <div className="relative h-[520px] bg-ink-100 rounded-md flex items-center justify-center">
        <div className="skeleton absolute inset-4 rounded-md" />
        <div className="relative text-[12px] text-ink-500">
          جارٍ تحميل الخريطة…
        </div>
      </div>
    );
  }

  const hovered = data.features.find((f) => f.properties.id === hover);
  const hoveredRegion = hovered
    ? regions.find((r) => r.id === hovered.properties.id)
    : null;
  const hoveredRow = hovered ? rowsByRegion.get(hovered.properties.id!) : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto rounded-md bg-white"
      >
        <defs>
          <pattern
            id="gridDotsMap"
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#E8E6E0" />
          </pattern>
        </defs>
        <rect x="0" y="0" width={W} height={H} fill="url(#gridDotsMap)" />

        {data.features.map((f) => {
          const id = f.properties.id;
          if (!id) return null;
          const row = rowsByRegion.get(id);
          const completion = row ? pct(row.completed, row.total) : 0;
          const active = hover === id;
          const fill = fillFor(completion, false);
          const d = featureToPath(f, proj.project);
          return (
            <path
              key={id}
              d={d}
              fill={active ? fillFor(completion, true) : fill}
              stroke={active ? "#0F2E3D" : "#D1CFC8"}
              strokeWidth={active ? 1.5 : 0.7}
              style={{
                cursor: "pointer",
                transition: "fill 140ms ease, stroke 140ms ease",
              }}
              onMouseEnter={() => setHover(id)}
              onMouseLeave={() => setHover(null)}
            />
          );
        })}

        {data.features.map((f) => {
          const id = f.properties.id;
          if (!id) return null;
          const region = regions.find((r) => r.id === id);
          if (!region) return null;
          const row = rowsByRegion.get(id);
          const completion = row ? pct(row.completed, row.total) : 0;
          const [cx, cy] = centroid(f, proj.project);
          const shortName = region.nameAr
            .replace("منطقة ", "")
            .replace("المنطقة ", "");
          return (
            <g
              key={`lbl-${id}`}
              pointerEvents="none"
              style={{ userSelect: "none" }}
            >
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0F2E3D"
              >
                {shortName}
              </text>
              <text
                x={cx}
                y={cy + 10}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#6B7480"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {completion}%
              </text>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-3 start-3 bg-white/95 backdrop-blur rounded-md px-3 py-2 border border-ink-200 flex items-center gap-3 text-[11px] text-ink-600 shadow-card">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-status-success" />≥ 66%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
          33–65%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-orange-500" />
          1–32%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-ink-300" />
          0%
        </span>
      </div>

      {hovered && hoveredRegion && hoveredRow && (
        <div className="absolute top-3 end-3 bg-white rounded-md border border-ink-200 p-4 w-64 shadow-cardHover">
          <div className="font-arabic font-bold text-[14px] text-ink-900 mb-0.5">
            {hoveredRegion.nameAr}
          </div>
          <div className="text-[11px] text-amber-600 mb-3 font-semibold">
            {hoveredRegion.capital}
          </div>
          <div className="space-y-1 text-[13px] tabular-nums">
            <Row label="إجمالي" value={hoveredRow.total} />
            <Row
              label="مكتمل"
              value={hoveredRow.completed}
              tone="text-status-success"
            />
            <Row
              label="قيد التنفيذ"
              value={hoveredRow.inProgress}
              tone="text-status-info"
            />
            <Row label="لم يبدأ" value={hoveredRow.pending} tone="text-ink-500" />
            <Row
              label="بحاجة مراجعة"
              value={hoveredRow.needsReview}
              tone="text-status-warning"
            />
          </div>
          <div className="mt-3 pt-3 border-t border-ink-200">
            <div className="text-[11px] text-ink-500 mb-1">نسبة الإنجاز</div>
            <div className="numeric-display text-[22px] font-bold leading-none text-amber-600">
              {pct(hoveredRow.completed, hoveredRow.total)}%
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  tone = "",
}: {
  label: string;
  value: number;
  tone?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-500">{label}</span>
      <span className={`font-semibold ${tone || "text-ink-900"}`}>{value}</span>
    </div>
  );
}
