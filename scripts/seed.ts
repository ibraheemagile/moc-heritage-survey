/**
 * Seed generator for the MOC Heritage Survey demo.
 *
 * Reads data/heritage_locations.json (126 real titles + images) and
 * expands the dataset to 650 heritage sites deterministically distributed
 * across the 13 Saudi administrative regions, plus 26 teams (2 per region).
 *
 * Outputs to src/data/seed/{regions,teams,sites}.json
 */

import fs from "node:fs";
import path from "node:path";
import seedrandom from "seedrandom";

type SiteStatus = "pending" | "in_progress" | "completed" | "needs_review";
type Priority = "low" | "medium" | "high";

interface Region {
  id: string;
  nameAr: string;
  nameEn: string;
  capital: string;
  centerLat: number;
  centerLng: number;
  targetSitesCount: number;
}

interface Team {
  id: string;
  code: string;
  regionId: string;
  leaderName: string;
  assistantName: string;
  phone: string;
  active: boolean;
}

interface HeritageSite {
  id: string;
  titleAr: string;
  imageUrl: string;
  category: string;
  regionId: string;
  coords: { lat: number; lng: number };
  assignedTeamId: string | null;
  status: SiteStatus;
  priority: Priority;
  plannedVisitDate: string | null;
  completedAt: string | null;
}

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "src", "data", "seed");
const INPUT = path.join(ROOT, "data", "heritage_locations.json");

const rng = seedrandom("moc-heritage-2026");
const rand = (min: number, max: number) => min + rng() * (max - min);
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1));
const pick = <T>(arr: T[]) => arr[Math.floor(rng() * arr.length)];

const REGIONS: Region[] = [
  { id: "R01", nameAr: "منطقة الرياض", nameEn: "Riyadh", capital: "الرياض", centerLat: 24.7136, centerLng: 46.6753, targetSitesCount: 110 },
  { id: "R02", nameAr: "منطقة مكة المكرمة", nameEn: "Makkah", capital: "مكة المكرمة", centerLat: 21.4225, centerLng: 39.8262, targetSitesCount: 85 },
  { id: "R03", nameAr: "منطقة المدينة المنورة", nameEn: "Madinah", capital: "المدينة المنورة", centerLat: 24.4672, centerLng: 39.6110, targetSitesCount: 60 },
  { id: "R04", nameAr: "المنطقة الشرقية", nameEn: "Eastern", capital: "الدمام", centerLat: 26.4207, centerLng: 50.0888, targetSitesCount: 70 },
  { id: "R05", nameAr: "منطقة القصيم", nameEn: "Qassim", capital: "بريدة", centerLat: 26.3267, centerLng: 43.9750, targetSitesCount: 55 },
  { id: "R06", nameAr: "منطقة عسير", nameEn: "Asir", capital: "أبها", centerLat: 18.2164, centerLng: 42.5053, targetSitesCount: 55 },
  { id: "R07", nameAr: "منطقة حائل", nameEn: "Hail", capital: "حائل", centerLat: 27.5219, centerLng: 41.7012, targetSitesCount: 40 },
  { id: "R08", nameAr: "منطقة تبوك", nameEn: "Tabuk", capital: "تبوك", centerLat: 28.3838, centerLng: 36.5550, targetSitesCount: 45 },
  { id: "R09", nameAr: "منطقة الباحة", nameEn: "Al-Baha", capital: "الباحة", centerLat: 20.0129, centerLng: 41.4677, targetSitesCount: 30 },
  { id: "R10", nameAr: "منطقة الحدود الشمالية", nameEn: "Northern Borders", capital: "عرعر", centerLat: 30.9753, centerLng: 41.0381, targetSitesCount: 25 },
  { id: "R11", nameAr: "منطقة الجوف", nameEn: "Al-Jouf", capital: "سكاكا", centerLat: 29.9697, centerLng: 40.2064, targetSitesCount: 25 },
  { id: "R12", nameAr: "منطقة جازان", nameEn: "Jazan", capital: "جازان", centerLat: 16.8892, centerLng: 42.5706, targetSitesCount: 30 },
  { id: "R13", nameAr: "منطقة نجران", nameEn: "Najran", capital: "نجران", centerLat: 17.5656, centerLng: 44.2289, targetSitesCount: 20 },
];

const TOTAL_TARGET = REGIONS.reduce((s, r) => s + r.targetSitesCount, 0); // 650

const LEADER_NAMES = [
  "عبدالله الحربي", "محمد القحطاني", "سعود الشهري", "فيصل الدوسري",
  "خالد العتيبي", "ناصر المطيري", "تركي الزهراني", "بندر العنزي",
  "ياسر الغامدي", "عبدالعزيز الشمري", "صالح الرشيدي", "ماجد البلوي",
  "عبدالرحمن السبيعي", "مشعل القرني", "سلطان الحارثي", "عمر العسيري",
  "هشام الخالدي", "أحمد الجهني", "نايف القثامي", "راكان البقمي",
  "زياد الشهراني", "مهند الصاعدي", "وليد السهلي", "فهد المالكي",
  "ثامر الحازمي", "عبدالمجيد المحمدي",
];

const ASSISTANT_NAMES = [
  "عمر السليمان", "رائد العلياني", "خالد الثقفي", "معاذ السبيعي",
  "إبراهيم الجعيد", "يزيد الأحمدي", "عبدالإله الصاعدي", "ممدوح الفهيد",
  "فواز الرويلي", "بدر الشهراني", "سعيد القحطاني", "أسامة بازيد",
  "منصور القرشي", "طلال الزهراني", "عادل الدوسري", "ريان الفهد",
  "مازن العسيري", "سيف المطرفي", "شاكر الحربي", "لؤي الشريف",
  "معتز العمري", "حاتم الجابر", "مروان الحجيلي", "عبدالكريم الثبيتي",
  "حسام العتيبي", "ضاحي المرشدي",
];

const CATEGORIES = [
  "قصر تاريخي",
  "قلعة",
  "بيت تراثي",
  "مسجد تاريخي",
  "برج مراقبة",
  "قرية تراثية",
  "سوق تراثي",
  "منطقة أثرية",
  "نقوش صخرية",
  "موقع أثري مفتوح",
];

const STATUS_WEIGHTS: Array<[SiteStatus, number]> = [
  ["pending", 0.55],
  ["in_progress", 0.18],
  ["completed", 0.20],
  ["needs_review", 0.07],
];

function weightedStatus(): SiteStatus {
  const r = rng();
  let acc = 0;
  for (const [s, w] of STATUS_WEIGHTS) {
    acc += w;
    if (r <= acc) return s;
  }
  return "pending";
}

function weightedPriority(): Priority {
  const r = rng();
  if (r < 0.2) return "high";
  if (r < 0.6) return "medium";
  return "low";
}

function isoDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString();
}

function coordNear(centerLat: number, centerLng: number) {
  return {
    lat: +(centerLat + rand(-1.2, 1.2)).toFixed(5),
    lng: +(centerLng + rand(-1.2, 1.2)).toFixed(5),
  };
}

interface InputItem {
  id: string;
  title: string;
  image_url: string;
}

const FALLBACK_IMAGE =
  "https://heritage.moc.gov.sa/-/media/Project/Ministries/Commission/heritage/souq.jpg";

function main() {
  const raw = JSON.parse(fs.readFileSync(INPUT, "utf8"));
  const sourceItems: InputItem[] = raw.items as InputItem[];

  // Teams: 2 per region
  const teams: Team[] = [];
  REGIONS.forEach((region, rIdx) => {
    for (let i = 0; i < 2; i++) {
      const teamIndex = rIdx * 2 + i;
      teams.push({
        id: `T${String(teamIndex + 1).padStart(2, "0")}`,
        code: `${region.nameEn.replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase()}-${i + 1}`,
        regionId: region.id,
        leaderName: LEADER_NAMES[teamIndex % LEADER_NAMES.length],
        assistantName: ASSISTANT_NAMES[teamIndex % ASSISTANT_NAMES.length],
        phone: `05${randInt(0, 9)}${randInt(1000000, 9999999)}`,
        active: true,
      });
    }
  });

  // Sites: expand up to TOTAL_TARGET, cycling through source items for titles/images
  const sites: HeritageSite[] = [];
  let globalIndex = 0;
  REGIONS.forEach((region) => {
    const regionTeams = teams.filter((t) => t.regionId === region.id);
    for (let i = 0; i < region.targetSitesCount; i++) {
      const src = sourceItems[globalIndex % sourceItems.length];
      const status = weightedStatus();
      const assigned =
        rng() < 0.85 ? pick(regionTeams).id : null; // most sites pre-assigned
      const plannedIn = randInt(-3, 45); // -3 (overdue) to +45 days
      const completedAt =
        status === "completed" ? isoDate(-randInt(1, 30)) : null;

      sites.push({
        id: `S${String(globalIndex + 1).padStart(4, "0")}`,
        titleAr:
          i < sourceItems.length
            ? src.title
            : `${src.title} (${region.capital})`,
        imageUrl:
          src.image_url && src.image_url.startsWith("http")
            ? src.image_url
            : FALLBACK_IMAGE,
        category: pick(CATEGORIES),
        regionId: region.id,
        coords: coordNear(region.centerLat, region.centerLng),
        assignedTeamId: assigned,
        status,
        priority: weightedPriority(),
        plannedVisitDate: assigned ? isoDate(plannedIn) : null,
        completedAt,
      });
      globalIndex++;
    }
  });

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(
    path.join(OUT, "regions.json"),
    JSON.stringify(REGIONS, null, 2),
    "utf8",
  );
  fs.writeFileSync(
    path.join(OUT, "teams.json"),
    JSON.stringify(teams, null, 2),
    "utf8",
  );
  fs.writeFileSync(
    path.join(OUT, "sites.json"),
    JSON.stringify(sites, null, 2),
    "utf8",
  );

  console.log(
    `[seed] regions=${REGIONS.length} teams=${teams.length} sites=${sites.length} (target ${TOTAL_TARGET})`,
  );
}

main();
