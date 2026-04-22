import fs from "node:fs";

const SRC = "src/data/ksa-regions.geojson.raw";
const OUT = "public/ksa-regions.geojson";

// Map English name -> our region id (must match seed/regions.json)
const NAME_TO_ID = {
  Riyadh: "R01",
  Makkah: "R02",
  Madinah: "R03",
  "Eastern Region": "R04",
  Qassim: "R05",
  Asir: "R06",
  Hail: "R07",
  Tabuk: "R08",
  Bahah: "R09",
  "Northern Region": "R10",
  Jawf: "R11",
  Jizan: "R12",
  Najran: "R13",
};

const raw = JSON.parse(fs.readFileSync(SRC, "utf8"));

const DECIMALS = 3; // ~110m precision — great for country-level maps
const roundCoord = (n) => +n.toFixed(DECIMALS);

// Keep every Nth vertex along a ring to reduce density further
const KEEP_EVERY = 2;

function simplifyRing(ring) {
  const rounded = [];
  let prev = null;
  for (let i = 0; i < ring.length; i++) {
    const pt = ring[i];
    const p = [roundCoord(pt[0]), roundCoord(pt[1])];
    if (prev && p[0] === prev[0] && p[1] === prev[1]) continue;
    rounded.push(p);
    prev = p;
  }
  // Keep every Nth vertex (but always keep last)
  const keep = rounded.filter((_, i) => i % KEEP_EVERY === 0);
  if (keep[keep.length - 1] !== rounded[rounded.length - 1]) {
    keep.push(rounded[rounded.length - 1]);
  }
  if (keep.length < 4) return null;
  if (keep[0][0] !== keep[keep.length - 1][0] || keep[0][1] !== keep[keep.length - 1][1]) {
    keep.push(keep[0]);
  }
  return keep;
}

function simplifyPolygon(rings) {
  const out = rings.map(simplifyRing).filter(Boolean);
  return out.length > 0 ? out : null;
}

function simplifyGeometry(geom) {
  if (geom.type === "Polygon") {
    const rings = simplifyPolygon(geom.coordinates);
    return rings ? { type: "Polygon", coordinates: rings } : null;
  }
  if (geom.type === "MultiPolygon") {
    const polys = geom.coordinates.map(simplifyPolygon).filter(Boolean);
    return polys.length > 0 ? { type: "MultiPolygon", coordinates: polys } : null;
  }
  return geom;
}

const features = raw.features.map((f) => {
  const name = f.properties?.name?.trim();
  const id = NAME_TO_ID[name] ?? NAME_TO_ID[name + " "] ?? null;
  if (!id) {
    console.warn("[warn] no id for region:", JSON.stringify(name));
  }
  const geometry = simplifyGeometry(f.geometry);
  return {
    type: "Feature",
    properties: { id, name },
    geometry,
  };
});

const result = { type: "FeatureCollection", features };
fs.writeFileSync(OUT, JSON.stringify(result));

const before = fs.statSync(SRC).size;
const after = fs.statSync(OUT).size;
console.log(
  `[simplify] ${features.length} features • ${(before / 1024 / 1024).toFixed(2)} MB → ${(after / 1024).toFixed(1)} KB`,
);
console.log(
  "features:",
  features.map((f) => `${f.properties.id}=${f.properties.name}`).join(", "),
);
