export type RoleId = "collector" | "control-tower" | "planner";

export type SiteStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "needs_review";

export type Priority = "low" | "medium" | "high";

export interface Region {
  id: string;
  nameAr: string;
  nameEn: string;
  capital: string;
  centerLat: number;
  centerLng: number;
  targetSitesCount: number;
}

export interface Team {
  id: string;
  code: string;
  regionId: string;
  leaderName: string;
  assistantName: string;
  phone: string;
  active: boolean;
}

export interface HeritageSite {
  id: string;
  titleAr: string;
  imageUrl: string;
  category: string;
  regionId: string;
  coords: { lat: number; lng: number };
  assignedTeamId: string | null;
  status: SiteStatus;
  priority: Priority;
  plannedVisitDate: string | null; /* ISO date */
  completedAt: string | null;
}

export interface PhotoEntry {
  id: string;
  dataUrl: string;
  label: string;
  capturedAt: string;
}

export interface ServicesChecklist {
  parking: boolean;
  restrooms: boolean;
  signage: boolean;
  guide: boolean;
  cafeteria: boolean;
  giftShop: boolean;
  accessibility: boolean;
  lighting: boolean;
  security: boolean;
  firstAid: boolean;
}

export interface VisitRecord {
  id: string;
  siteId: string;
  teamId: string;
  visitedAt: string;
  photos: PhotoEntry[];
  services: ServicesChecklist;
  entrances: { count: number; notes: string };
  accessibilityNotes: string;
  generalNotes: string;
  gps: { lat: number; lng: number } | null;
  submitted: boolean;
}

export const SERVICE_LABELS_AR: Record<keyof ServicesChecklist, string> = {
  parking: "مواقف سيارات",
  restrooms: "دورات مياه",
  signage: "لوحات إرشادية",
  guide: "مرشد سياحي",
  cafeteria: "مقهى / مطعم",
  giftShop: "متجر هدايا",
  accessibility: "مهيأ لذوي الإعاقة",
  lighting: "إضاءة ليلية",
  security: "أمن وحراسة",
  firstAid: "إسعافات أولية",
};

export const STATUS_LABELS_AR: Record<SiteStatus, string> = {
  pending: "لم يبدأ",
  in_progress: "قيد التنفيذ",
  completed: "مكتمل",
  needs_review: "بحاجة للمراجعة",
};

export const PRIORITY_LABELS_AR: Record<Priority, string> = {
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
};

export const ROLE_LABELS_AR: Record<RoleId, string> = {
  collector: "جامع البيانات",
  "control-tower": "برج التحكم",
  planner: "مخطط جمع البيانات",
};
