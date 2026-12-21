const express = require("express");
const path = require("path");
const crypto = require("crypto");
const { CLASSES, buildMedicines, slug } = require("./data");
const { createStore } = require("./db");

const app = express();
app.use(express.json({ limit: "256kb" }));
app.use(express.static(path.join(__dirname, "public")));

// PostgreSQL when DATABASE_URL is set (Neon on Vercel), otherwise in-memory
// seed data for local development and tests. Admin changes persist in DB mode.
const store = createStore({ seedMedicines: buildMedicines() });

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
  res.status(h.ok ? 200 : 503).json({ ok: h.ok, app: "MedSheba", db: h.mode, medicines: h.medicines || 0, ...(h.ok ? {} : { error: h.error }) });
}
app.get("/health", wrap(healthHandler));
app.get("/api/health", wrap(healthHandler));

app.get("/api/stats", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  res.json({
    medicines: medicines.length,
    generics: new Set(medicines.map((m) => m.generic)).size,
    manufacturers: new Set(medicines.map((m) => m.manufacturer)).size,
    classes: CLASSES.length,
    forms: [...new Set(medicines.map((m) => m.form))].sort(),
    db: store.mode,
  });
}));

app.get("/api/search/suggest", wrap(async (req, res) => {
  const medicines = await store.listMedicines();
  const q = norm(req.query.q);
  if (q.length < 2) return res.json({ suggestions: [] });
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
        out.push({ type, label, sub, medicineId: type === "Brand" ? m.id : null });
      }
    }
    if (out.length >= 10) break;
  }
  res.json({ suggestions: out.slice(0, 10) });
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
  else list.sort((a, b) => a.brand.localeCompare(b.brand));
  const total = list.length;
  res.json({ total, page, limit, pages: Math.max(1, Math.ceil(total / limit)), medicines: list.slice((page - 1) * limit, page * limit).map(publicMed) });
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

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (norm(email) !== ADMIN.email || hash(String(password || "")) !== ADMIN.passwordHash) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json({ token: sign({ email: ADMIN.email, name: ADMIN.name, role: ADMIN.role }), user: { email: ADMIN.email, name: ADMIN.name, role: ADMIN.role } });
});

function cleanMedicine(body, existing) {
  const fields = ["brand", "generic", "strength", "form", "manufacturer", "pack", "packSize", "drugClass", "indication", "pharmacology", "dosageAdult", "dosageChild", "interactions", "contraindications", "sideEffects", "precautions", "pregnancy", "pregnancyLactation", "storage"];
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
  const count = await store.reset(buildMedicines());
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
