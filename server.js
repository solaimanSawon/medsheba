const express = require("express");
const path = require("path");
const crypto = require("crypto");
const { CLASSES, buildMedicines, slug } = require("./data");
const { createStore } = require("./db");
const { buildJobs, buildVideos, buildArticles, HEALTH_DAYS } = require("./content");
const health = require("./health");
const extras = require("./extras");

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

// PostgreSQL when DATABASE_URL is set (Neon on Vercel), otherwise in-memory
// seed data for local development and tests. Admin changes persist in DB mode.
function seedCollections() {
  return { jobs: buildJobs(), articles: buildArticles(), videos: buildVideos() };
}
const store = createStore({ seedMedicines: buildMedicines(), seedCollections: seedCollections() });

const ADMIN = { email: "admin@medsheba.app", passwordHash: hash("Admin@123"), name: "MedSheba Admin", role: "Admin" };
const SECRET = process.env.JWT_SECRET || "medsheba-demo-secret-change-in-production";

function hash(pw) {
  return crypto.createHash("sha256").update("medsheba:" + pw).digest("hex");
}
function sign(payload) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 8 })).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  return body + "." + sig;
}
function verify(token) {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    return payload.exp > Date.now() ? payload : null;
  } catch { return null; }
}
function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || "";
  const user = verify(auth.replace(/^Bearer\s+/i, ""));
  if (!user || user.role !== "Admin") return res.status(403).json({ error: "Admin login required" });
  req.user = user;
  next();
}
const norm = (s) => String(s || "").toLowerCase().trim();
function publicMed(m) { return { ...m }; }
function matches(m, q) {
  if (!q) return true;
  const hay = [m.brand, m.generic, m.manufacturer, m.drugClass, m.form, m.strength, m.indication].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}
function groupBy(medicines, key) {
  const map = new Map();
  for (const m of medicines) {
    const k = m[key];
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(m);
  }
  return map;
}
// Wrap async handlers: database failures become a clear 500, never a crash.
const wrap = (fn) => (req, res) => fn(req, res).catch((err) => {
  console.error("MedSheba API error:", err && err.message);
  if (!res.headersSent) res.status(500).json({ error: "Database unavailable, please try again shortly" });
});

async function healthHandler(req, res) {
  const h = await store.health();
  res.status(h.ok ? 200 : 503).json({ ok: h.ok, app: "MedSheba", db: h.mode, medicines: h.medicines || 0, catalog: h.catalog || 0, totalMedicines: (h.medicines || 0) + (h.catalog || 0), ...(h.ok ? {} : { error: h.error }) });
}
app.get("/health", wrap(healthHandler));
app.get("/api/health", wrap(healthHandler));

app.get("/api/stats", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const cat = await store.catalogStats().catch(() => ({ catalog: 0, genericNames: [], manufacturerNames: [], forms: [] }));
  const genericSet = new Set(medicines.map((m) => m.generic.toLowerCase()));
  for (const g of cat.genericNames || []) genericSet.add(g);
  const manufacturerSet = new Set(medicines.map((m) => m.manufacturer));
  for (const m of cat.manufacturerNames || []) manufacturerSet.add(m);
  res.json({
    medicines: medicines.length + (cat.catalog || 0),
    curated: medicines.length,
    catalog: cat.catalog || 0,
    generics: genericSet.size,
    manufacturers: Math.max(manufacturerSet.size, cat.catalogManufacturers || 0),
    classes: CLASSES.length,
    forms: [...new Set([...medicines.map((m) => m.form), ...(cat.forms || [])])].sort(),
    db: store.mode,
    catalogSource: "BDMedData (CC0)",
  });
}));

app.get("/api/search/suggest", wrap(async (req, res) => {
  const q = norm(req.query.q);
  if (q.length < 2) return res.json({ suggestions: [] });
  const [medicines, catalogSuggestions] = await Promise.all([
    store.listMedicines(),
    store.suggestCatalog(q, 8).catch(() => []),
  ]);
  const seen = new Set();
  const out = [];
  for (const m of medicines) {
    for (const [type, label, sub] of [
      ["Brand", m.brand, m.generic + " " + m.strength],
      ["Generic", m.generic, m.drugClass],
      ["Manufacturer", m.manufacturer, "Manufacturer"],
    ]) {
      const key = type + ":" + label;
      if (label.toLowerCase().includes(q) && !seen.has(key)) {
        seen.add(key);
        // Prefix matches rank first (typing "na" should surface Napa, not Fluconazole).
        const rank = label.toLowerCase().startsWith(q) ? 0 : 2;
        out.push({ type, label, sub, medicineId: type === "Brand" ? m.id : null, _rank: rank });
      }
    }
  }
  out.sort((a, b) => a._rank - b._rank);
  const prefix = out.filter((x) => x._rank === 0).map(({ _rank, ...rest }) => rest);
  const contains = out.filter((x) => x._rank > 0).map(({ _rank, ...rest }) => rest);
  const merged = [...prefix];
  const keys = new Set(merged.map((x) => x.type + ":" + x.label.toLowerCase()));
  for (const cs of catalogSuggestions) {
    const key = cs.type + ":" + cs.label.toLowerCase();
    if (!keys.has(key)) { keys.add(key); merged.push(cs); }
  }
  for (const c of contains) {
    const key = c.type + ":" + c.label.toLowerCase();
    if (!keys.has(key)) { keys.add(key); merged.push(c); }
  }
  res.set("Cache-Control", "public, max-age=60, s-maxage=60, stale-while-revalidate=300");
  res.json({ suggestions: merged.slice(0, 10) });
}));

app.get("/api/medicines", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const { search = "", form = "", manufacturer = "", drugClass = "", generic = "", sort = "name" } = req.query;
  const page = Math.max(1, parseInt(req.query.page || "1", 10));
  const limit = Math.min(60, Math.max(1, parseInt(req.query.limit || "24", 10)));
  let list = medicines.filter((m) =>
    matches(m, search) &&
    (!form || m.form === form) &&
    (!manufacturer || m.manufacturer === manufacturer) &&
    (!drugClass || m.drugClass === drugClass) &&
    (!generic || m.generic === generic)
  );
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "popular") list.sort((a, b) => Number(b.popular) - Number(a.popular) || a.brand.localeCompare(b.brand));
  else if (sort === "newest") list.sort((a, b) => String(b.launchedAt || "").localeCompare(String(a.launchedAt || "")) || a.brand.localeCompare(b.brand));
  else list.sort((a, b) => a.brand.localeCompare(b.brand));
  // Merge BDMedData catalog brands after curated (rich-detail) results.
  // Catalog is searched in SQL with LIMIT, never loaded fully into memory.
  let catalogTotal = 0;
  let catalogPage = [];
  const includeCatalog = sort !== "popular" && sort !== "newest";
  if (includeCatalog) {
    const curatedTotal = list.length;
    const offset = Math.max(0, (page - 1) * limit - curatedTotal);
    const need = Math.max(0, page * limit - curatedTotal) - offset;
    const cat = await store.searchCatalog({
      search, form, manufacturer, generic, drugClass,
      sort: sort === "price-asc" || sort === "price-desc" ? sort : "name",
      limit: Math.max(1, need), offset,
    }).catch(() => ({ total: 0, medicines: [] }));
    catalogTotal = cat.total;
    catalogPage = need > 0 ? cat.medicines : [];
  }
  if (search) res.set("Cache-Control", "public, max-age=60, s-maxage=60, stale-while-revalidate=300");
  const curatedSlice = list.slice((page - 1) * limit, page * limit).map(publicMed);
  const total = list.length + catalogTotal;
  res.json({
    total, curatedTotal: list.length, catalogTotal, page, limit,
    pages: Math.max(1, Math.ceil(total / limit)),
    medicines: [...curatedSlice, ...catalogPage].slice(0, limit),
  });
}));

app.get("/api/new-brands", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const limit = Math.min(30, Math.max(1, parseInt(req.query.limit || "8", 10)));
  const list = medicines
    .filter((m) => m.launchedAt)
    .sort((a, b) => String(b.launchedAt).localeCompare(String(a.launchedAt)) || a.brand.localeCompare(b.brand))
    .slice(0, limit);
  res.json({ total: list.length, medicines: list.map(publicMed) });
}));

app.get("/api/medicines/:id", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const m = medicines.find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: "Medicine not found" });
  const alternatives = medicines.filter((x) => x.generic === m.generic).sort((a, b) => a.price - b.price).map(publicMed);
  const sameClass = medicines.filter((x) => x.drugClass === m.drugClass && x.generic !== m.generic).slice(0, 8).map(publicMed);
  res.json({ medicine: publicMed(m), alternatives, sameClass, cheapestId: alternatives[0] ? alternatives[0].id : null });
}));

app.get("/api/medicines/:id/alternates", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const m = medicines.find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: "Medicine not found" });
  const alternates = medicines
    .filter((x) => x.generic === m.generic)
    .map((x) => ({ ...publicMed(x), sameStrengthForm: x.strength === m.strength && x.form === m.form }))
    .sort((a, b) => Number(b.sameStrengthForm) - Number(a.sameStrengthForm) || a.unitPrice - b.unitPrice);
  res.json({
    medicine: publicMed(m), generic: m.generic, strength: m.strength, form: m.form,
    total: alternates.length,
    cheapestId: alternates.length ? [...alternates].sort((a, b) => a.unitPrice - b.unitPrice)[0].id : null,
    alternates,
  });
}));

app.get("/api/generics", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const map = groupBy(medicines, "generic");
  const q = norm(req.query.search);
  const generics = [...map.entries()]
    .filter(([name]) => !q || name.toLowerCase().includes(q))
    .map(([name, list]) => ({
      name, slug: slug(name), drugClass: list[0].drugClass, brands: list.length,
      forms: [...new Set(list.map((m) => m.form))],
      priceMin: Math.min(...list.map((m) => m.price)),
      priceMax: Math.max(...list.map((m) => m.price)),
      indication: list[0].indication,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  res.json({ total: generics.length, generics });
}));

app.get("/api/generics/:name", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const name = decodeURIComponent(req.params.name);
  const list = medicines.filter((m) => norm(m.generic) === norm(name) || slug(m.generic) === norm(name)).sort((a, b) => a.price - b.price);
  if (!list.length) return res.status(404).json({ error: "Generic not found" });
  res.json({
    generic: list[0].generic, drugClass: list[0].drugClass, indication: list[0].indication,
    dosageAdult: list[0].dosageAdult, dosageChild: list[0].dosageChild, sideEffects: list[0].sideEffects,
    precautions: list[0].precautions, pregnancy: list[0].pregnancy, storage: list[0].storage,
    priceMin: list[0].price, priceMax: list[list.length - 1].price, cheapestId: list[0].id,
    medicines: list.map(publicMed),
  });
}));

app.get("/api/compare/:generic", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const name = decodeURIComponent(req.params.generic);
  const list = medicines.filter((m) => norm(m.generic) === norm(name) || slug(m.generic) === norm(name)).sort((a, b) => a.price - b.price);
  if (!list.length) return res.status(404).json({ error: "Generic not found" });
  res.json({
    generic: list[0].generic,
    cheapestId: list[0].id,
    comparison: list.map((m) => ({ ...publicMed(m), cheapest: m.id === list[0].id, savingVsHighest: list[list.length - 1].price - m.price })),
  });
}));

app.get("/api/manufacturers", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const map = groupBy(medicines, "manufacturer");
  const manufacturers = [...map.entries()].map(([name, list]) => ({
    name, slug: slug(name), medicines: list.length,
    generics: new Set(list.map((m) => m.generic)).size,
    classes: [...new Set(list.map((m) => m.drugClass))],
  })).sort((a, b) => b.medicines - a.medicines || a.name.localeCompare(b.name));
  res.json({ total: manufacturers.length, manufacturers });
}));

app.get("/api/manufacturers/:name", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const name = decodeURIComponent(req.params.name);
  const list = medicines.filter((m) => norm(m.manufacturer) === norm(name) || slug(m.manufacturer) === norm(name))
    .sort((a, b) => a.brand.localeCompare(b.brand));
  if (!list.length) return res.status(404).json({ error: "Manufacturer not found" });
  res.json({ manufacturer: list[0].manufacturer, total: list.length, medicines: list.map(publicMed) });
}));

app.get("/api/classes", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const classes = CLASSES.map(([name, description]) => {
    const list = medicines.filter((m) => m.drugClass === name);
    return { name, slug: slug(name), description, medicines: list.length, generics: new Set(list.map((m) => m.generic)).size };
  });
  res.json({ total: classes.length, classes });
}));

app.get("/api/classes/:name", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const name = decodeURIComponent(req.params.name);
  const found = CLASSES.find(([n]) => norm(n) === norm(name) || slug(n) === norm(name));
  if (!found) return res.status(404).json({ error: "Drug class not found" });
  const list = medicines.filter((m) => m.drugClass === found[0]).sort((a, b) => a.brand.localeCompare(b.brand));
  res.json({ drugClass: found[0], description: found[1], total: list.length, medicines: list.map(publicMed) });
}));

// ---- Homepage content: jobs, articles, videos, health days ----
const CONTENT = {
  jobs: {
    required: ["company", "titleEn"],
    sort: (a, b) => String(a.deadline || "").localeCompare(String(b.deadline || "")),
    match: (j, q) => [j.company, j.titleEn, j.titleBn, j.locationEn, j.type].join(" ").toLowerCase().includes(q),
    filter: (j, query) => (!query.company || j.company === query.company) && (!query.type || j.type === query.type),
  },
  articles: {
    required: ["titleEn"],
    sort: (a, b) => String(b.date || "").localeCompare(String(a.date || "")),
    match: (a, q) => [a.titleEn, a.titleBn, a.categoryEn, a.excerptEn].join(" ").toLowerCase().includes(q),
    filter: (a, query) => !query.category || a.categoryEn === query.category,
  },
  videos: {
    required: ["titleEn"],
    sort: (a, b) => String(a.titleEn || "").localeCompare(String(b.titleEn || "")),
    match: (v, q) => [v.titleEn, v.titleBn, v.categoryEn].join(" ").toLowerCase().includes(q),
    filter: (v, query) => !query.category || v.categoryEn === query.category,
  },
};

for (const [name, cfg] of Object.entries(CONTENT)) {
  app.get("/api/" + name, wrap(async (req, res) => {
    const q = norm(req.query.search);
    const limit = Math.min(60, Math.max(1, parseInt(req.query.limit || "60", 10)));
    let list = (await store.listCollection(name)).filter((item) => cfg.filter(item, req.query) && (!q || cfg.match(item, q)));
    list.sort(cfg.sort);
    const total = list.length;
    res.json({ total, [name]: list.slice(0, limit) });
  }));

  app.get("/api/" + name + "/:id", wrap(async (req, res) => {
    const item = (await store.listCollection(name)).find((x) => x.id === req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ [name.slice(0, -1)]: item });
  }));

  app.post("/api/" + name, requireAdmin, wrap(async (req, res) => {
    const body = { ...(req.body || {}) };
    for (const field of cfg.required) {
      if (!String(body[field] || "").trim()) return res.status(400).json({ error: field + " is required" });
    }
    body.id = slug(body.titleEn || body.company || name) + "-" + Date.now().toString(36);
    const created = await store.insertCollection(name, body);
    await store.addAudit("create-" + name, String(body.titleEn || body.id), req.user.email);
    res.status(201).json({ [name.slice(0, -1)]: created });
  }));

  app.put("/api/" + name + "/:id", requireAdmin, wrap(async (req, res) => {
    const updated = await store.updateCollection(name, req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: "Not found" });
    await store.addAudit("update-" + name, String(updated.titleEn || updated.id), req.user.email);
    res.json({ [name.slice(0, -1)]: updated });
  }));

  app.delete("/api/" + name + "/:id", requireAdmin, wrap(async (req, res) => {
    const removed = await store.deleteCollection(name, req.params.id);
    if (!removed) return res.status(404).json({ error: "Not found" });
    await store.addAudit("delete-" + name, String(removed.titleEn || removed.id), req.user.email);
    res.json({ ok: true, removed: removed.id });
  }));
}

app.get("/api/health-days", (req, res) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = HEALTH_DAYS.map((d) => {
    let next = new Date(now.getFullYear(), d.month - 1, d.day);
    if (next < today) next = new Date(now.getFullYear() + 1, d.month - 1, d.day);
    return { ...d, nextDate: next.toISOString().slice(0, 10), daysUntil: Math.round((next - today) / 86400000) };
  }).sort((a, b) => a.daysUntil - b.daysUntil);
  const month = parseInt(req.query.month || "", 10);
  const list = month >= 1 && month <= 12 ? days.filter((d) => d.month === month) : days;
  res.json({ total: list.length, healthDays: list, next: days[0] || null });
});

// ---- Safe health tools: educational only, no diagnosis/prescription ----
// Symptom guide, lab report checker and hospital finder use static rule-based
// seed data (health.js / extras.js); no database tables are needed.
const HEALTH_DISCLAIMER = {
  en: "Educational information only. This is not a diagnosis or prescription. Please see a registered doctor for confirmation and treatment.",
  bn: "শুধু শিক্ষামূলক তথ্য। এটি রোগ নির্ণয় বা প্রেসক্রিপশন নয়। নিশ্চিত হওয়া ও চিকিৎসার জন্য নিবন্ধিত চিকিৎসকের কাছে যান।",
};
app.get("/api/symptoms", (req, res) => {
  res.json({ total: health.SYMPTOMS.length, symptoms: health.SYMPTOMS, conditions: health.CONDITIONS.length, disclaimer: HEALTH_DISCLAIMER });
});
app.post("/api/symptoms/analyze", (req, res) => {
  const body = req.body || {};
  const result = health.analyzeSymptoms({
    symptoms: Array.isArray(body.symptoms) ? body.symptoms.slice(0, 40) : [],
    text: String(body.text || "").slice(0, 2000),
    ageGroup: body.ageGroup, durationDays: body.durationDays, severity: body.severity,
    answers: body.answers && typeof body.answers === "object" ? body.answers : {},
    flags: body.flags && typeof body.flags === "object" ? body.flags : {},
  });
  res.json({ ...result, disclaimer: HEALTH_DISCLAIMER });
});
app.get("/api/lab-tests", (req, res) => {
  res.json({ total: health.LAB_TESTS.length, tests: health.LAB_TESTS, disclaimer: HEALTH_DISCLAIMER });
});
app.post("/api/report-check", (req, res) => {
  const body = req.body || {};
  const values = body.values && typeof body.values === "object" ? { ...body.values } : {};
  let detected = [];
  if (body.text) {
    const parsed = health.parseReportText(String(body.text).slice(0, 20000));
    detected = parsed.detected;
    for (const [k, v] of Object.entries(parsed.values)) if (values[k] === undefined) values[k] = v;
  }
  res.json({ ...health.checkReport(values), detected, values, disclaimer: HEALTH_DISCLAIMER });
});
app.post("/api/report-parse", (req, res) => {
  const parsed = health.parseReportText(String((req.body || {}).text || "").slice(0, 20000));
  res.json({ ...parsed, disclaimer: HEALTH_DISCLAIMER });
});
app.get("/api/hospitals", (req, res) => {
  const list = health.filterHospitals({
    division: req.query.division, district: req.query.district, type: req.query.type,
    specialty: req.query.specialty, search: req.query.search,
    lat: req.query.lat ? Number(req.query.lat) : undefined,
    lng: req.query.lng ? Number(req.query.lng) : undefined,
  });
  res.json({
    total: list.length, hospitals: list, specialties: health.SPECIALTIES,
    divisions: [...new Set(health.HOSPITALS.map((h) => h.division))].sort(),
    districts: [...new Set(health.HOSPITALS.map((h) => h.district))].sort(),
    note: { en: "Demo directory with factual hospital names and approximate areas. Verify address, services and emergency availability before going.", bn: "বাস্তব হাসপাতালের নাম ও আনুমানিক এলাকাসহ ডেমো তালিকা। যাওয়ার আগে ঠিকানা, সেবা ও জরুরি বিভাগ আছে কি না যাচাই করুন।" },
  });
});
app.post("/api/interactions/check", wrap(async (req, res) => {
  const body = req.body || {};
  let items = Array.isArray(body.items) ? body.items.slice(0, 12) : [];
  if (Array.isArray(body.medicineIds) && body.medicineIds.length) {
    const medicines = await store.listMedicines();
    items = body.medicineIds.map((id) => medicines.find((m) => m.id === id)).filter(Boolean)
      .map((m) => ({ id: m.id, brand: m.brand, generic: m.generic, drugClass: m.drugClass }));
  }
  res.json({ items, ...extras.checkInteractions(items), disclaimer: HEALTH_DISCLAIMER });
}));
app.get("/api/first-aid", (req, res) => {
  res.json({ total: extras.FIRST_AID.length, topics: extras.FIRST_AID, emergencyNumber: "999", disclaimer: HEALTH_DISCLAIMER });
});
app.post("/api/calculators", (req, res) => {
  const b = req.body || {};
  res.json({
    bmi: extras.calculators.bmi(Number(b.weightKg), Number(b.heightCm)),
    idealWeight: extras.calculators.idealWeight(Number(b.heightCm)),
    waterIntake: extras.calculators.waterIntake(Number(b.weightKg)),
    dueDate: b.lmp ? extras.calculators.dueDate(String(b.lmp)) : null,
    disclaimer: HEALTH_DISCLAIMER,
  });
});


// ---- BDMedData catalog (CC0): tens of thousands of brands ----
app.get("/api/catalog", wrap(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || "1", 10));
  const limit = Math.min(60, Math.max(1, parseInt(req.query.limit || "24", 10)));
  const cat = await store.searchCatalog({
    search: req.query.search || "", form: req.query.form || "",
    manufacturer: req.query.manufacturer || "", generic: req.query.generic || "",
    sort: req.query.sort || "name", limit, offset: (page - 1) * limit,
  });
  res.json({ total: cat.total, page, limit, pages: Math.max(1, Math.ceil(cat.total / limit)), medicines: cat.medicines, source: "BDMedData (CC0)" });
}));

app.get("/api/catalog/:id", wrap(async (req, res) => {
  const medicine = await store.getCatalog(req.params.id);
  if (!medicine) return res.status(404).json({ error: "Catalog medicine not found" });
  const medicines = await store.listMedicines();
  const genericClean = (medicine.genericClean || medicine.generic).toLowerCase();
  const monograph = medicines.find((m) => m.generic.toLowerCase() === genericClean) || null;
  const curatedAlternatives = medicines.filter((m) => m.generic.toLowerCase() === genericClean)
    .sort((a, b) => a.price - b.price).map(publicMed);
  const alt = await store.catalogAlternates(genericClean, 50).catch(() => ({ total: 0, medicines: [] }));
  const alternatives = alt.medicines
    .map((m) => ({ ...m, sameStrengthForm: m.strength === medicine.strength && m.form === medicine.form }))
    .sort((a, b) => Number(b.sameStrengthForm) - Number(a.sameStrengthForm) || (a.price || 1e12) - (b.price || 1e12));
  res.json({
    medicine, monograph: monograph ? publicMed(monograph) : null,
    curatedAlternatives, alternatives, alternativesTotal: alt.total,
    cheapestId: alternatives.filter((m) => m.price > 0).sort((a, b) => a.price - b.price)[0]?.id || null,
    source: "BDMedData (CC0), derived from DGDA public registry",
    priceNote: "Listed price from source dataset where available; verify with pharmacy before buying.",
  });
}));

app.post("/api/admin/catalog/import", requireAdmin, wrap(async (req, res) => {
  const rows = Array.isArray(req.body?.rows) ? req.body.rows : [];
  if (!rows.length) return res.status(400).json({ error: "rows array is required" });
  if (rows.length > 2000) return res.status(400).json({ error: "Batch too large, max 2000 rows" });
  const result = await store.importCatalog(rows);
  res.json({ ok: true, received: result.received, catalogTotal: result.total, source: "BDMedData (CC0)" });
}));

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (norm(email) !== ADMIN.email || hash(String(password || "")) !== ADMIN.passwordHash) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json({ token: sign({ email: ADMIN.email, name: ADMIN.name, role: ADMIN.role }), user: { email: ADMIN.email, name: ADMIN.name, role: ADMIN.role } });
});

function cleanMedicine(body, existing) {
  const fields = ["brand", "generic", "strength", "form", "manufacturer", "pack", "packSize", "drugClass", "indication", "pharmacology", "dosageAdult", "dosageChild", "interactions", "contraindications", "sideEffects", "precautions", "pregnancy", "pregnancyLactation", "storage", "launchedAt"];
  const out = { ...(existing || {}) };
  for (const f of fields) if (body[f] !== undefined) out[f] = String(body[f]).trim();
  if (body.price !== undefined) out.price = Math.max(0, Number(body.price) || 0);
  if (body.unitPrice !== undefined) out.unitPrice = Math.max(0, Number(body.unitPrice) || 0);
  if (body.stripPrice !== undefined) out.stripPrice = Math.max(0, Number(body.stripPrice) || 0);
  if (Array.isArray(body.indications)) out.indications = body.indications.map(String);
  if (body.bn && typeof body.bn === "object") out.bn = body.bn;
  out.currency = "BDT";
  out.priceNote = "Sample demo price";
  out.popular = Boolean(body.popular ?? out.popular);
  return out;
}

app.post("/api/medicines", requireAdmin, wrap(async (req, res) => {
  const m = cleanMedicine(req.body || {});
  if (!m.brand || !m.generic || !m.manufacturer) return res.status(400).json({ error: "Brand, generic and manufacturer are required" });
  m.id = slug(m.brand) + "-" + Date.now().toString(36);
  m.launchedAt = m.launchedAt || new Date().toISOString().slice(0, 7);
  m.drugClass = m.drugClass || "Vitamin & Supplement";
  m.form = m.form || "Tablet";
  const created = await store.insertMedicine(m);
  await store.addAudit("create", m.brand + " (" + m.generic + ")", req.user.email);
  res.status(201).json({ medicine: publicMed(created) });
}));

app.put("/api/medicines/:id", requireAdmin, wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const existing = medicines.find((m) => m.id === req.params.id);
  if (!existing) return res.status(404).json({ error: "Medicine not found" });
  const updated = await store.updateMedicine(req.params.id, cleanMedicine(req.body || {}, existing));
  await store.addAudit("update", updated.brand, req.user.email);
  res.json({ medicine: publicMed(updated) });
}));

app.delete("/api/medicines/:id", requireAdmin, wrap(async (req, res) => {
  const removed = await store.deleteMedicine(req.params.id);
  if (!removed) return res.status(404).json({ error: "Medicine not found" });
  await store.addAudit("delete", removed.brand, req.user.email);
  res.json({ ok: true, removed: removed.brand });
}));

app.get("/api/admin/audit", requireAdmin, wrap(async (req, res) => {
  res.json({ audit: await store.listAudit() });
}));
app.post("/api/admin/reset", requireAdmin, wrap(async (req, res) => {
  const count = await store.reset(buildMedicines(), seedCollections());
  await store.addAudit("reset", "Demo data reset", req.user.email);
  res.json({ ok: true, medicines: count });
}));

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ error: "Not found" });
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  store.init().catch((err) => console.error("MedSheba DB init failed:", err.message));
  app.listen(port, () => console.log("MedSheba running at http://localhost:" + port + " (db: " + store.mode + ")"));
}

module.exports = app;
