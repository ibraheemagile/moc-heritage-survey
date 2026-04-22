"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  HeritageSite,
  Region,
  RoleId,
  ServicesChecklist,
  SiteStatus,
  Team,
  VisitRecord,
} from "@/lib/types";
import regionsSeed from "@/data/seed/regions.json";
import teamsSeed from "@/data/seed/teams.json";
import sitesSeed from "@/data/seed/sites.json";

interface PlatformState {
  hydrated: boolean;
  currentRole: RoleId;
  currentTeamId: string | null;
  regions: Region[];
  teams: Team[];
  sites: HeritageSite[];
  visits: VisitRecord[];
  setRole: (role: RoleId) => void;
  setCurrentTeam: (teamId: string | null) => void;
  updateSite: (id: string, patch: Partial<HeritageSite>) => void;
  bulkUpdateSites: (updates: Array<{ id: string; patch: Partial<HeritageSite> }>) => void;
  addOrUpdateVisit: (visit: VisitRecord) => void;
  autoAssignUnassigned: () => void;
  resetData: () => void;
  markHydrated: () => void;
}

const initialData = () => ({
  regions: regionsSeed as Region[],
  teams: teamsSeed as Team[],
  sites: sitesSeed as HeritageSite[],
  visits: [] as VisitRecord[],
});

export const usePlatformStore = create<PlatformState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      currentRole: "collector",
      currentTeamId: null,
      ...initialData(),

      setRole: (role) => set({ currentRole: role }),
      setCurrentTeam: (teamId) => set({ currentTeamId: teamId }),

      updateSite: (id, patch) =>
        set((s) => ({
          sites: s.sites.map((x) => (x.id === id ? { ...x, ...patch } : x)),
        })),

      bulkUpdateSites: (updates) =>
        set((s) => {
          const map = new Map(updates.map((u) => [u.id, u.patch]));
          return {
            sites: s.sites.map((x) =>
              map.has(x.id) ? { ...x, ...map.get(x.id)! } : x,
            ),
          };
        }),

      addOrUpdateVisit: (visit) =>
        set((s) => {
          const idx = s.visits.findIndex((v) => v.id === visit.id);
          const visits =
            idx >= 0
              ? s.visits.map((v, i) => (i === idx ? visit : v))
              : [...s.visits, visit];
          const nextStatus: SiteStatus = visit.submitted
            ? "completed"
            : "in_progress";
          const sites = s.sites.map((site) =>
            site.id === visit.siteId
              ? {
                  ...site,
                  status: nextStatus,
                  completedAt: visit.submitted ? visit.visitedAt : null,
                }
              : site,
          );
          return { visits, sites };
        }),

      autoAssignUnassigned: () =>
        set((s) => {
          const teamsByRegion = new Map<string, Team[]>();
          s.teams.forEach((t) => {
            const arr = teamsByRegion.get(t.regionId) ?? [];
            arr.push(t);
            teamsByRegion.set(t.regionId, arr);
          });
          const counters = new Map<string, number>();
          const sites = s.sites.map((site) => {
            if (site.assignedTeamId) return site;
            const regionTeams = teamsByRegion.get(site.regionId) ?? [];
            if (regionTeams.length === 0) return site;
            const c = counters.get(site.regionId) ?? 0;
            const team = regionTeams[c % regionTeams.length];
            counters.set(site.regionId, c + 1);
            return { ...site, assignedTeamId: team.id };
          });
          return { sites };
        }),

      resetData: () => set({ ...initialData(), currentTeamId: null }),
      markHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "moc-heritage-survey-v2",
      version: 2,
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);

export function selectAssignedSites(teamId: string | null) {
  return (s: PlatformState) =>
    teamId ? s.sites.filter((x) => x.assignedTeamId === teamId) : [];
}

export function selectVisitForSite(siteId: string) {
  return (s: PlatformState) => s.visits.find((v) => v.siteId === siteId);
}

export const defaultServices: ServicesChecklist = {
  parking: false,
  restrooms: false,
  signage: false,
  guide: false,
  cafeteria: false,
  giftShop: false,
  accessibility: false,
  lighting: false,
  security: false,
  firstAid: false,
};
