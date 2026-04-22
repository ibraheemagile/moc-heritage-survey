"use client";

import { useEffect, useRef } from "react";
import { gantt } from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
import type { HeritageSite, Region, Team } from "@/lib/types";

interface SitesGanttProps {
  sites: HeritageSite[];
  teams: Team[];
  regions: Region[];
  onDateChange?: (siteId: string, newStart: Date) => void;
}

const STATUS_PROGRESS: Record<HeritageSite["status"], number> = {
  pending: 0,
  in_progress: 0.5,
  needs_review: 0.75,
  completed: 1,
};

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function toGanttDate(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function SitesGantt({
  sites,
  teams,
  regions,
  onDateChange,
}: SitesGanttProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const initializedRef = useRef(false);
  const onDateChangeRef = useRef(onDateChange);
  onDateChangeRef.current = onDateChange;

  // Initialize gantt once
  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    gantt.config.date_format = "%Y-%m-%d %H:%i";
    gantt.config.columns = [
      { name: "text", label: "الفريق / المهمة", tree: true, width: 280, resize: true },
    ];
    // Monthly scale (month header + week sub-header)
    gantt.config.scales = [
      { unit: "month", step: 1, format: "%F %Y" },
      { unit: "week", step: 1, format: "الأسبوع %W" },
    ];
    gantt.config.min_column_width = 70;

    gantt.init(containerRef.current);

    gantt.attachEvent("onAfterTaskDrag", (id: string | number) => {
      const task = gantt.getTask(id);
      const cb = onDateChangeRef.current;
      if (task && task.type !== "project" && cb) {
        cb(String(id), new Date(task.start_date as Date));
      }
      return true;
    });

    return () => {
      gantt.clearAll();
    };
  }, []);

  // Push data whenever props change
  useEffect(() => {
    if (!initializedRef.current) return;

    const data: Array<Record<string, unknown>> = [];

    const sitesByTeam = new Map<string, HeritageSite[]>();
    sites.forEach((s) => {
      if (!s.assignedTeamId || !s.plannedVisitDate) return;
      const arr = sitesByTeam.get(s.assignedTeamId) ?? [];
      arr.push(s);
      sitesByTeam.set(s.assignedTeamId, arr);
    });

    teams.forEach((team) => {
      const teamSites = sitesByTeam.get(team.id);
      if (!teamSites || teamSites.length === 0) return;
      const region = regions.find((r) => r.id === team.regionId);

      data.push({
        id: `team-${team.id}`,
        text: `${team.code} — ${region?.nameAr ?? ""} — ${team.leaderName}`,
        type: "project",
        open: false,
      });

      teamSites
        .sort(
          (a, b) =>
            new Date(a.plannedVisitDate!).getTime() -
            new Date(b.plannedVisitDate!).getTime(),
        )
        .forEach((s) => {
          const start = new Date(s.plannedVisitDate!);
          start.setHours(8, 0, 0, 0);
          data.push({
            id: s.id,
            text: s.titleAr,
            start_date: toGanttDate(start),
            duration: 1,
            progress: STATUS_PROGRESS[s.status],
            parent: `team-${team.id}`,
          });
        });
    });

    gantt.clearAll();
    gantt.parse({ data, links: [] });
  }, [sites, teams, regions]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      style={{
        width: "100%",
        height: 540,
        background: "#FFFFFF",
        color: "#0F2E3D",
      }}
    />
  );
}
