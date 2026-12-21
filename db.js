// MedSheba data store.
//
// Two modes, chosen at creation time:
//   - "postgres": when a database URL is supplied (createStore argument, or
//     process.env.DATABASE_URL when the argument is undefined). Data lives in
//     `medicines` / `audit_log` tables; seed medicines are inserted only when
//     the medicines table is empty, so admin edits survive restarts/redeploys.
//   - "memory": no database URL. Seed medicines are deep-copied into memory
//     and all changes last only for the life of the process (local dev/demo).
//
// `pg` is required lazily, only in postgres mode, so memory mode works even
// if the pg package is not installed.
//
// Medicine shape (JS side, everywhere in this module):
//   { id, brand, generic, strength, form, manufacturer, pack, price,
//     currency, priceNote, drugClass, indication, dosageAdult, dosageChild,
//     sideEffects, precautions, pregnancy, storage, popular }
// Audit shape: { id, action, detail, by, at }  (at = ISO string)

"use strict";

// DB columns in insert/update order, paired with their JS property names.
const COLUMNS = [
  ["id", "id"],
  ["brand", "brand"],
  ["generic", "generic"],
  ["strength", "strength"],
  ["form", "form"],
  ["manufacturer", "manufacturer"],
  ["pack", "pack"],
  ["price", "price"],
  ["currency", "currency"],
  ["price_note", "priceNote"],
  ["drug_class", "drugClass"],
  ["indication", "indication"],
  ["dosage_adult", "dosageAdult"],
  ["dosage_child", "dosageChild"],
  ["side_effects", "sideEffects"],
  ["precautions", "precautions"],
  ["pregnancy", "pregnancy"],
  ["storage", "storage"],
  ["popular", "popular"],
  ["pharmacology", "pharmacology"],
  ["interactions", "interactions"],
  ["contraindications", "contraindications"],
  ["pregnancy_lactation", "pregnancyLactation"],
  ["indications", "indications"],
  ["unit_price", "unitPrice"],
  ["strip_price", "stripPrice"],
  ["pack_size", "packSize"],
  ["bn", "bn"],
  ["launched_at", "launchedAt"],
];

// Homepage content collections (jobs / articles / videos). Each row stores
// the whole item as JSONB; ids are text slugs. Seeded only when empty.
const COLLECTIONS = ["jobs", "articles", "videos"];

const COLUMN_LIST = COLUMNS.map(([column]) => column).join(", ");

// Pure: decides the mode from a database URL value alone (no env access).
// createStore passes the effective URL (argument, else DATABASE_URL env).
function selectMode(databaseUrl) {
  return typeof databaseUrl === "string" && databaseUrl.trim() !== ""
    ? "postgres"
    : "memory";
}

function text(value) {
  return value === null || value === undefined ? "" : String(value);
}

// Normalise any medicine-like object to the exact JS shape (fresh object).
function normalizeMedicine(m) {
  const src = m || {};
  const price = Number(src.price);
  return {
    id: text(src.id),
    brand: text(src.brand),
    generic: text(src.generic),
    strength: text(src.strength),
    form: text(src.form),
    manufacturer: text(src.manufacturer),
    pack: text(src.pack),
    price: Number.isFinite(price) ? price : 0,
    currency: text(src.currency),
    priceNote: text(src.priceNote),
    drugClass: text(src.drugClass),
    indication: text(src.indication),
    dosageAdult: text(src.dosageAdult),
    dosageChild: text(src.dosageChild),
    sideEffects: text(src.sideEffects),
    precautions: text(src.precautions),
    pregnancy: text(src.pregnancy),
    storage: text(src.storage),
    popular: Boolean(src.popular),
    pharmacology: text(src.pharmacology),
    interactions: text(src.interactions),
    contraindications: text(src.contraindications),
    pregnancyLactation: text(src.pregnancyLactation || src.pregnancy),
    indications: Array.isArray(src.indications) ? src.indications.map(text) : (src.indication ? [text(src.indication)] : []),
    unitPrice: Number.isFinite(Number(src.unitPrice)) ? Number(src.unitPrice) : (Number.isFinite(price) ? price : 0),
    stripPrice: Number.isFinite(Number(src.stripPrice)) ? Number(src.stripPrice) : (Number.isFinite(price) ? price : 0),
    packSize: text(src.packSize || src.pack),
    bn: src.bn && typeof src.bn === "object" ? src.bn : {},
    launchedAt: text(src.launchedAt),
  };
}

// DB row (snake_case columns) -> medicine object (camelCase, exact shape).
function rowToMedicine(row) {
  const src = row || {};
  const price = Number(src.price);
  return {
    id: text(src.id),
    brand: text(src.brand),
    generic: text(src.generic),
    strength: text(src.strength),
    form: text(src.form),
    manufacturer: text(src.manufacturer),
    pack: text(src.pack),
    price: Number.isFinite(price) ? price : 0,
    currency: text(src.currency),
    priceNote: text(src.price_note),
    drugClass: text(src.drug_class),
    indication: text(src.indication),
    dosageAdult: text(src.dosage_adult),
    dosageChild: text(src.dosage_child),
    sideEffects: text(src.side_effects),
    precautions: text(src.precautions),
    pregnancy: text(src.pregnancy),
    storage: text(src.storage),
    popular: Boolean(src.popular),
    pharmacology: text(src.pharmacology),
    interactions: text(src.interactions),
    contraindications: text(src.contraindications),
    pregnancyLactation: text(src.pregnancy_lactation || src.pregnancy),
    indications: Array.isArray(src.indications) ? src.indications.map(text) : (typeof src.indications === "string" && src.indications ? JSON.parse(src.indications) : (src.indication ? [text(src.indication)] : [])),
    unitPrice: Number.isFinite(Number(src.unit_price)) ? Number(src.unit_price) : (Number.isFinite(price) ? price : 0),
    stripPrice: Number.isFinite(Number(src.strip_price)) ? Number(src.strip_price) : (Number.isFinite(price) ? price : 0),
    packSize: text(src.pack_size || src.pack),
    bn: src.bn && typeof src.bn === "object" ? src.bn : (typeof src.bn === "string" && src.bn ? JSON.parse(src.bn) : {}),
    launchedAt: text(src.launched_at),
  };
}

// Medicine object -> parameter values in COLUMNS order, for INSERT/UPDATE.
function medicineParams(m) {
  const med = normalizeMedicine(m);
  return COLUMNS.map(([, prop]) => (prop === "indications" || prop === "bn") ? JSON.stringify(med[prop]) : med[prop]);
}

function rowToAudit(row) {
  const at = row.at instanceof Date ? row.at : new Date(row.at);
  return {
    id: Number(row.id),
    action: text(row.action),
    detail: text(row.detail),
    by: text(row.by_user !== undefined ? row.by_user : row.by),
    at: Number.isNaN(at.getTime()) ? text(row.at) : at.toISOString(),
  };
}


// ---- BDMedData catalog (CC0) ----
const crypto = require("crypto");
const CATALOG_SOURCE = "BDMedData (CC0)";
function catalogKey(r) {
  const raw = [r.brand, r.generic, r.strength, r.form, r.manufacturer].map((x) => text(x).toLowerCase().trim()).join("|");
  return "cat-" + crypto.createHash("sha1").update(raw).digest("hex").slice(0, 20);
}
function normalizeCatalogRow(r) {
  const src = r || {};
  const price = Number(src.price ?? src.retail_price_bdt);
  const row = {
    brand: text(src.brand ?? src.brand_name).trim(),
    generic: text(src.generic ?? src.generic_name).trim(),
    genericClean: text(src.genericClean ?? src.generic_name_clean ?? src.generic ?? src.generic_name).toLowerCase().trim(),
    strength: text(src.strength).trim(),
    form: text(src.form ?? src.dosage_form).trim(),
    manufacturer: text(src.manufacturer).trim(),
    price: Number.isFinite(price) && price > 0 ? price : null,
    drugClass: text(src.drugClass ?? src.drug_class_common).trim(),
    safetyNote: text(src.safetyNote ?? src.prescription_safety_note).trim(),
    source: CATALOG_SOURCE,
  };
  row.id = text(src.id).trim() || catalogKey(row);
  return row;
}
function catalogToMedicine(r) {
  const price = r.price === null || r.price === undefined ? 0 : Number(r.price);
  return {
    id: r.id, brand: r.brand, generic: r.generic, genericClean: r.genericClean || r.generic_clean || "",
    strength: r.strength, form: r.form, manufacturer: r.manufacturer, pack: "", packSize: "",
    price, unitPrice: price, stripPrice: 0, currency: "BDT",
    priceNote: price ? "Listed price from BDMedData (CC0), verify before buying" : "Price not listed in source",
    drugClass: r.drugClass || r.drug_class || "", indication: "", popular: false,
    catalog: true, source: r.source || CATALOG_SOURCE, safetyNote: r.safetyNote || r.safety_note || "",
  };
}
function rowToCatalog(row) {
  return {
    id: text(row.id), brand: text(row.brand), generic: text(row.generic),
    genericClean: text(row.generic_clean), strength: text(row.strength), form: text(row.form),
    manufacturer: text(row.manufacturer),
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    drugClass: text(row.drug_class), safetyNote: text(row.safety_note), source: text(row.source),
  };
}

// Neon (and most hosted Postgres) requires SSL; a local database does not.
function needsSsl(databaseUrl) {
  const url = String(databaseUrl || "");
  let host = "";
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    host = "";
  }
  if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
    return false;
  }
  return (
    url.includes("neon.tech") ||
    /[?&]sslmode=require\b/.test(url) ||
    process.env.NODE_ENV === "production"
  );
}

function byBrand(a, b) {
  return a.brand.localeCompare(b.brand) || a.id.localeCompare(b.id);
}

function createStore(options) {
  const opts = options || {};
  const seedMedicines = Array.isArray(opts.seedMedicines)
    ? opts.seedMedicines
    : [];
  const seedCollections = {};
  for (const name of COLLECTIONS) {
    seedCollections[name] =
      opts.seedCollections && Array.isArray(opts.seedCollections[name])
        ? opts.seedCollections[name]
        : [];
  }
  // An explicitly passed databaseUrl (even "" / null, to force memory mode)
  // wins; only `undefined` falls back to the DATABASE_URL environment variable.
  const databaseUrl =
    opts.databaseUrl !== undefined
      ? opts.databaseUrl
      : process.env.DATABASE_URL;
  const mode = selectMode(databaseUrl);

  let pool = null;
  let initPromise = null;

  // Memory-mode state (populated by init()).
  let memMedicines = [];
  let memCollections = { jobs: [], articles: [], videos: [] };
  let memAudit = [];
  let memAuditSeq = 0;
  let memCatalog = [];
  let catalogStatsCache = null;
  let medicinesCache = null; // {at, value} curated list, 60s TTL
  const searchCache = new Map(); // catalog search/suggest results, 60s TTL
  const CACHE_TTL = 60000;
  function cacheGet(key) {
    const hit = searchCache.get(key);
    if (hit && Date.now() - hit.at < CACHE_TTL) return hit.value;
    if (hit) searchCache.delete(key);
    return null;
  }
  function cacheSet(key, value) {
    if (searchCache.size > 300) searchCache.clear();
    searchCache.set(key, { at: Date.now(), value });
    return value;
  }
  function invalidateCaches() { medicinesCache = null; searchCache.clear(); catalogStatsCache = null; }

  // ---- postgres helpers -------------------------------------------------

  // Bulk-insert medicines with one parameterized multi-row INSERT per chunk.
  // `client` is a pg client (or pool) with .query(text, params).
  async function insertMany(client, medicines) {
    const chunkSize = 100; // 100 rows x 19 cols = 1900 params, well under limits
    for (let start = 0; start < medicines.length; start += chunkSize) {
      const chunk = medicines.slice(start, start + chunkSize);
      const params = [];
      const rowsSql = chunk.map((med) => {
        const values = medicineParams(med);
        const placeholders = values.map((_, i) => `$${params.length + i + 1}`);
        params.push(...values);
        return `(${placeholders.join(", ")})`;
      });
      await client.query(
        `INSERT INTO medicines (${COLUMN_LIST}) VALUES ${rowsSql.join(", ")}`,
        params
      );
    }
  }

  async function initPostgres() {
    const { Pool } = require("pg"); // lazy: memory mode never loads pg
    pool = new Pool({
      connectionString: databaseUrl,
      max: 3,
      keepAlive: true,
      idleTimeoutMillis: 60000,
      connectionTimeoutMillis: 10000,
      ssl: needsSsl(databaseUrl) ? { rejectUnauthorized: false } : undefined,
    });
    // An idle-client error must not crash the process.
    pool.on("error", (err) => {
      console.error("MedSheba pg pool error:", err.message);
    });

    try {
      // One multi-statement query = one round trip on cold start (was ~15).
      await pool.query(`
        CREATE TABLE IF NOT EXISTS medicines (
          id TEXT PRIMARY KEY,
          brand TEXT,
          generic TEXT,
          strength TEXT,
          form TEXT,
          manufacturer TEXT,
          pack TEXT,
          price NUMERIC,
          currency TEXT,
          price_note TEXT,
          drug_class TEXT,
          indication TEXT,
          dosage_adult TEXT,
          dosage_child TEXT,
          side_effects TEXT,
          precautions TEXT,
          pregnancy TEXT,
          storage TEXT,
          popular BOOLEAN,
          pharmacology TEXT,
          interactions TEXT,
          contraindications TEXT,
          pregnancy_lactation TEXT,
          indications JSONB,
          unit_price NUMERIC,
          strip_price NUMERIC,
          pack_size TEXT,
          bn JSONB,
          launched_at TEXT,
          created_at TIMESTAMPTZ DEFAULT now()
        );
        ALTER TABLE medicines
          ADD COLUMN IF NOT EXISTS pharmacology TEXT,
          ADD COLUMN IF NOT EXISTS interactions TEXT,
          ADD COLUMN IF NOT EXISTS contraindications TEXT,
          ADD COLUMN IF NOT EXISTS pregnancy_lactation TEXT,
          ADD COLUMN IF NOT EXISTS indications JSONB,
          ADD COLUMN IF NOT EXISTS unit_price NUMERIC,
          ADD COLUMN IF NOT EXISTS strip_price NUMERIC,
          ADD COLUMN IF NOT EXISTS pack_size TEXT,
          ADD COLUMN IF NOT EXISTS bn JSONB,
          ADD COLUMN IF NOT EXISTS launched_at TEXT;
        CREATE TABLE IF NOT EXISTS jobs (id TEXT PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS articles (id TEXT PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS videos (id TEXT PRIMARY KEY, data JSONB NOT NULL, created_at TIMESTAMPTZ DEFAULT now());
        CREATE TABLE IF NOT EXISTS audit_log (
          id BIGSERIAL PRIMARY KEY,
          action TEXT,
          detail TEXT,
          by_user TEXT,
          at TIMESTAMPTZ DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS catalog_medicines (
          id TEXT PRIMARY KEY,
          brand TEXT NOT NULL,
          generic TEXT NOT NULL,
          generic_clean TEXT NOT NULL,
          strength TEXT,
          form TEXT,
          manufacturer TEXT NOT NULL,
          price NUMERIC,
          drug_class TEXT,
          safety_note TEXT,
          source TEXT,
          created_at TIMESTAMPTZ DEFAULT now(),
          updated_at TIMESTAMPTZ DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS idx_catalog_brand ON catalog_medicines (lower(brand));
        CREATE INDEX IF NOT EXISTS idx_catalog_brand_prefix ON catalog_medicines (lower(brand) text_pattern_ops);
        CREATE INDEX IF NOT EXISTS idx_catalog_generic ON catalog_medicines (generic_clean);
        CREATE INDEX IF NOT EXISTS idx_catalog_generic_prefix ON catalog_medicines (generic_clean text_pattern_ops);
        CREATE INDEX IF NOT EXISTS idx_catalog_manufacturer ON catalog_medicines (lower(manufacturer));
        CREATE INDEX IF NOT EXISTS idx_catalog_form ON catalog_medicines (lower(form));
        CREATE EXTENSION IF NOT EXISTS pg_trgm;
        CREATE INDEX IF NOT EXISTS idx_catalog_manufacturer_trgm ON catalog_medicines USING gin (lower(manufacturer) gin_trgm_ops);
        CREATE INDEX IF NOT EXISTS idx_catalog_brand_trgm ON catalog_medicines USING gin (lower(brand) gin_trgm_ops);
        CREATE INDEX IF NOT EXISTS idx_catalog_generic_trgm ON catalog_medicines USING gin (generic_clean gin_trgm_ops)`);

      // Seed only when empty, inside a transaction guarded by an advisory
      // lock so two instances starting together cannot double-seed.
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query(
          "SELECT pg_advisory_xact_lock(hashtext('medsheba_seed_medicines'))"
        );
        const counts = await client.query(
          "SELECT (SELECT COUNT(*)::int FROM medicines) AS medicines" +
            COLLECTIONS.map((n) => `, (SELECT COUNT(*)::int FROM ${n}) AS ${n}`).join("")
        );
        if (counts.rows[0].medicines === 0 && seedMedicines.length > 0) {
          await insertMany(client, seedMedicines);
        }
        for (const name of COLLECTIONS) {
          if (counts.rows[0][name] === 0) {
            for (const item of seedCollections[name]) {
              await client.query(
                `INSERT INTO ${name} (id, data) VALUES ($1, $2)
                 ON CONFLICT (id) DO NOTHING`,
                [text(item.id), JSON.stringify(item)]
              );
            }
          }
        }
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK").catch(() => {});
        throw err;
      } finally {
        client.release();
      }
    } catch (err) {
      // Drop the broken pool so a later init() retry starts clean.
      const broken = pool;
      pool = null;
      if (broken) await broken.end().catch(() => {});
      throw err;
    }
  }

  // ---- store ------------------------------------------------------------

  const store = {
    mode,

    // Idempotent: concurrent/repeat calls share one promise. If init fails
    // the memo is cleared, so the next call retries from scratch.
    init() {
      if (!initPromise) {
        const run =
          mode === "postgres"
            ? initPostgres()
            : Promise.resolve().then(() => {
                memMedicines = seedMedicines.map(normalizeMedicine);
                memCollections = {
                  jobs: seedCollections.jobs.map((x) => ({ ...x })),
                  articles: seedCollections.articles.map((x) => ({ ...x })),
                  videos: seedCollections.videos.map((x) => ({ ...x })),
                };
                memAudit = [];
                memAuditSeq = 0;
                memCatalog = [];
              });
        initPromise = run.catch((err) => {
          initPromise = null;
          throw err;
        });
      }
      return initPromise;
    },

    async listMedicines() {
      await store.init();
      if (medicinesCache && Date.now() - medicinesCache.at < CACHE_TTL) {
        return medicinesCache.value.slice();
      }
      let value;
      if (mode === "memory") {
        value = memMedicines.map(normalizeMedicine).sort(byBrand);
      } else {
        const { rows } = await pool.query(
          `SELECT ${COLUMN_LIST} FROM medicines ORDER BY brand ASC, id ASC`
        );
        value = rows.map(rowToMedicine);
      }
      medicinesCache = { at: Date.now(), value };
      return value.slice();
    },

    async insertMedicine(m) {
      await store.init();
      const med = normalizeMedicine(m);
      if (mode === "memory") {
        if (memMedicines.some((x) => x.id === med.id)) {
          throw new Error(`Medicine id already exists: ${med.id}`);
        }
        memMedicines.push(med);
        invalidateCaches();
        return normalizeMedicine(med);
      }
      const placeholders = COLUMNS.map((_, i) => `$${i + 1}`).join(", ");
      const { rows } = await pool.query(
        `INSERT INTO medicines (${COLUMN_LIST}) VALUES (${placeholders})
         RETURNING ${COLUMN_LIST}`,
        medicineParams(med)
      );
      invalidateCaches();
      return rowToMedicine(rows[0]);
    },

    // Accepts a full medicine or a partial patch; the id itself never changes.
    // Returns the updated medicine, or null when no such id exists.
    async updateMedicine(id, m) {
      await store.init();
      const key = text(id);
      if (mode === "memory") {
        const index = memMedicines.findIndex((x) => x.id === key);
        if (index === -1) return null;
        const updated = normalizeMedicine({
          ...memMedicines[index],
          ...(m || {}),
          id: key,
        });
        memMedicines[index] = updated;
        invalidateCaches();
        return normalizeMedicine(updated);
      }
      const existing = await pool.query(
        `SELECT ${COLUMN_LIST} FROM medicines WHERE id = $1`,
        [key]
      );
      if (existing.rows.length === 0) return null;
      const merged = normalizeMedicine({
        ...rowToMedicine(existing.rows[0]),
        ...(m || {}),
        id: key,
      });
      const assignments = COLUMNS.slice(1)
        .map(([column], i) => `${column} = $${i + 2}`)
        .join(", ");
      const { rows } = await pool.query(
        `UPDATE medicines SET ${assignments} WHERE id = $1
         RETURNING ${COLUMN_LIST}`,
        [key, ...medicineParams(merged).slice(1)]
      );
      invalidateCaches();
      return rows.length ? rowToMedicine(rows[0]) : null;
    },

    // Returns the removed medicine, or null when no such id exists.
    async deleteMedicine(id) {
      await store.init();
      const key = text(id);
      if (mode === "memory") {
        const index = memMedicines.findIndex((x) => x.id === key);
        if (index === -1) return null;
        const [removed] = memMedicines.splice(index, 1);
        invalidateCaches();
        return normalizeMedicine(removed);
      }
      const { rows } = await pool.query(
        `DELETE FROM medicines WHERE id = $1 RETURNING ${COLUMN_LIST}`,
        [key]
      );
      invalidateCaches();
      return rows.length ? rowToMedicine(rows[0]) : null;
    },

    // ---- homepage content collections (jobs / articles / videos) ----
    async listCollection(name) {
      await store.init();
      if (!COLLECTIONS.includes(name)) throw new Error("Unknown collection: " + name);
      if (mode === "memory") return memCollections[name].map((x) => ({ ...x }));
      const { rows } = await pool.query(`SELECT data FROM ${name} ORDER BY created_at ASC, id ASC`);
      return rows.map((r) => (typeof r.data === "string" ? JSON.parse(r.data) : r.data));
    },

    async insertCollection(name, item) {
      await store.init();
      if (!COLLECTIONS.includes(name)) throw new Error("Unknown collection: " + name);
      const record = { ...item, id: text(item.id) };
      if (mode === "memory") {
        if (memCollections[name].some((x) => x.id === record.id)) throw new Error(name + " id already exists: " + record.id);
        memCollections[name].push(record);
        return { ...record };
      }
      const { rows } = await pool.query(
        `INSERT INTO ${name} (id, data) VALUES ($1, $2) RETURNING data`,
        [record.id, JSON.stringify(record)]
      );
      return typeof rows[0].data === "string" ? JSON.parse(rows[0].data) : rows[0].data;
    },

    async updateCollection(name, id, patch) {
      await store.init();
      if (!COLLECTIONS.includes(name)) throw new Error("Unknown collection: " + name);
      const key = text(id);
      if (mode === "memory") {
        const index = memCollections[name].findIndex((x) => x.id === key);
        if (index === -1) return null;
        memCollections[name][index] = { ...memCollections[name][index], ...(patch || {}), id: key };
        return { ...memCollections[name][index] };
      }
      const existing = await pool.query(`SELECT data FROM ${name} WHERE id = $1`, [key]);
      if (!existing.rows.length) return null;
      const current = typeof existing.rows[0].data === "string" ? JSON.parse(existing.rows[0].data) : existing.rows[0].data;
      const merged = { ...current, ...(patch || {}), id: key };
      const { rows } = await pool.query(
        `UPDATE ${name} SET data = $2 WHERE id = $1 RETURNING data`,
        [key, JSON.stringify(merged)]
      );
      return rows.length ? (typeof rows[0].data === "string" ? JSON.parse(rows[0].data) : rows[0].data) : null;
    },

    async deleteCollection(name, id) {
      await store.init();
      if (!COLLECTIONS.includes(name)) throw new Error("Unknown collection: " + name);
      const key = text(id);
      if (mode === "memory") {
        const index = memCollections[name].findIndex((x) => x.id === key);
        if (index === -1) return null;
        const [removed] = memCollections[name].splice(index, 1);
        return { ...removed };
      }
      const { rows } = await pool.query(`DELETE FROM ${name} WHERE id = $1 RETURNING data`, [key]);
      return rows.length ? (typeof rows[0].data === "string" ? JSON.parse(rows[0].data) : rows[0].data) : null;
    },

    async listAudit(limit = 200) {
      await store.init();
      const n = Number(limit);
      const capped = Number.isFinite(n)
        ? Math.min(1000, Math.max(0, Math.floor(n)))
        : 200;
      if (mode === "memory") {
        return memAudit.slice(-capped).reverse().map((entry) => ({ ...entry }));
      }
      const { rows } = await pool.query(
        `SELECT id, action, detail, by_user, at FROM audit_log
         ORDER BY id DESC LIMIT $1`,
        [capped]
      );
      return rows.map(rowToAudit);
    },

    async addAudit(action, detail, by) {
      await store.init();
      if (mode === "memory") {
        const entry = {
          id: ++memAuditSeq,
          action: text(action),
          detail: text(detail),
          by: text(by),
          at: new Date().toISOString(),
        };
        memAudit.push(entry);
        return { ...entry };
      }
      const { rows } = await pool.query(
        `INSERT INTO audit_log (action, detail, by_user) VALUES ($1, $2, $3)
         RETURNING id, action, detail, by_user, at`,
        [text(action), text(detail), text(by)]
      );
      return rowToAudit(rows[0]);
    },

    // Replace all medicines with the given seed. The audit log is kept;
    // the caller records the reset itself via addAudit(). Returns the count.
    async reset(seed, collections) {
      await store.init();
      invalidateCaches();
      const medicines = (Array.isArray(seed) ? seed : []).map(
        normalizeMedicine
      );
      if (mode === "memory") {
        memMedicines = medicines;
        if (collections) {
          for (const name of COLLECTIONS) {
            if (Array.isArray(collections[name])) memCollections[name] = collections[name].map((x) => ({ ...x }));
          }
        }
        return memMedicines.length;
      }
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query("TRUNCATE TABLE medicines");
        await insertMany(client, medicines);
        if (collections) {
          for (const name of COLLECTIONS) {
            if (!Array.isArray(collections[name])) continue;
            await client.query(`TRUNCATE TABLE ${name}`);
            for (const item of collections[name]) {
              await client.query(
                `INSERT INTO ${name} (id, data) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING`,
                [text(item.id), JSON.stringify(item)]
              );
            }
          }
        }
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK").catch(() => {});
        throw err;
      } finally {
        client.release();
      }
      return medicines.length;
    },


    // ---- BDMedData catalog ----
    async importCatalog(rows) {
      await store.init();
      const clean = [];
      const seen = new Set();
      for (const raw of Array.isArray(rows) ? rows : []) {
        const row = normalizeCatalogRow(raw);
        if (!row.brand || !row.generic || !row.manufacturer) continue;
        if (/^raw materials$/i.test(row.form)) continue;
        if (seen.has(row.id)) continue;
        seen.add(row.id);
        clean.push(row);
      }
      invalidateCaches();
      if (mode === "memory") {
        const byId = new Map(memCatalog.map((r) => [r.id, r]));
        for (const row of clean) byId.set(row.id, row);
        memCatalog = [...byId.values()];
        return { received: clean.length, total: memCatalog.length };
      }
      const chunkSize = 500;
      for (let start = 0; start < clean.length; start += chunkSize) {
        const chunk = clean.slice(start, start + chunkSize);
        const params = [];
        const values = chunk.map((r) => {
          const vals = [r.id, r.brand, r.generic, r.genericClean, r.strength, r.form, r.manufacturer, r.price, r.drugClass, r.safetyNote, r.source];
          const ph = vals.map((_, i) => "$" + (params.length + i + 1));
          params.push(...vals);
          return "(" + ph.join(",") + ")";
        });
        await pool.query(
          `INSERT INTO catalog_medicines (id,brand,generic,generic_clean,strength,form,manufacturer,price,drug_class,safety_note,source)
           VALUES ${values.join(",")}
           ON CONFLICT (id) DO UPDATE SET brand=EXCLUDED.brand, generic=EXCLUDED.generic,
             generic_clean=EXCLUDED.generic_clean, strength=EXCLUDED.strength, form=EXCLUDED.form,
             manufacturer=EXCLUDED.manufacturer, price=EXCLUDED.price, drug_class=EXCLUDED.drug_class,
             safety_note=EXCLUDED.safety_note, source=EXCLUDED.source, updated_at=now()`,
          params
        );
      }
      const { rows: countRows } = await pool.query("SELECT COUNT(*)::int AS count FROM catalog_medicines");
      invalidateCaches();
      return { received: clean.length, total: countRows[0].count };
    },

    async searchCatalog(opts) {
      await store.init();
      const o = opts || {};
      const cacheKey = "search:" + JSON.stringify(o);
      const cached = cacheGet(cacheKey);
      if (cached) return cached;
      const q = text(o.search).toLowerCase().trim();
      const limit = Math.min(100, Math.max(1, Number(o.limit) || 24));
      const offset = Math.max(0, Number(o.offset) || 0);
      const sort = o.sort || "name";
      if (mode === "memory") {
        let list = memCatalog.filter((r) => {
          const hay = [r.brand, r.generic, r.manufacturer, r.form, r.strength, r.drugClass].join(" ").toLowerCase();
          return (!q || q.split(/\s+/).every((w) => hay.includes(w)))
            && (!o.form || r.form.toLowerCase().startsWith(text(o.form).toLowerCase()))
            && (!o.manufacturer || r.manufacturer === o.manufacturer)
            && (!o.generic || r.genericClean === text(o.generic).toLowerCase())
            && (!o.drugClass || r.drugClass === o.drugClass);
        });
        const rank = (r) => q && r.brand.toLowerCase().startsWith(q) ? 0 : q && r.genericClean.startsWith(q) ? 1 : 2;
        if (sort === "price-asc") list.sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12) || a.brand.localeCompare(b.brand));
        else if (sort === "price-desc") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1) || a.brand.localeCompare(b.brand));
        else list.sort((a, b) => rank(a) - rank(b) || a.brand.localeCompare(b.brand));
        return cacheSet(cacheKey, { total: list.length, medicines: list.slice(offset, offset + limit).map(catalogToMedicine) });
      }
      const where = [];
      const params = [];
      const add = (sql, val) => { params.push(val); where.push(sql.replace("?", "$" + params.length)); };
      if (q) for (const w of q.split(/\s+/)) {
        params.push("%" + w + "%");
        const n = params.length;
        where.push(`(lower(brand) LIKE $${n} OR generic_clean LIKE $${n} OR lower(manufacturer) LIKE $${n})`);
      }
      if (o.form) add("lower(form) LIKE ?", text(o.form).toLowerCase() + "%");
      if (o.manufacturer) add("manufacturer = ?", o.manufacturer);
      if (o.generic) add("generic_clean = ?", text(o.generic).toLowerCase());
      if (o.drugClass) add("drug_class = ?", o.drugClass);
      const whereSql = where.length ? "WHERE " + where.join(" AND ") : "";
      const countParams = params.slice();
      let order = "brand ASC";
      if (q) { params.push(q + "%", q + "%"); order = `CASE WHEN lower(brand) LIKE $${params.length - 1} THEN 0 WHEN generic_clean LIKE $${params.length} THEN 1 ELSE 2 END, brand ASC`; }
      if (sort === "price-asc") order = "price ASC NULLS LAST, brand ASC";
      if (sort === "price-desc") order = "price DESC NULLS LAST, brand ASC";
      params.push(limit, offset);
      // Count and page in parallel: one round-trip time, not two.
      const [countRes, pageRes] = await Promise.all([
        pool.query(`SELECT COUNT(*)::int AS count FROM catalog_medicines ${whereSql}`, countParams),
        pool.query(
          `SELECT * FROM catalog_medicines ${whereSql} ORDER BY ${order} LIMIT $${params.length - 1} OFFSET $${params.length}`,
          params
        ),
      ]);
      return cacheSet(cacheKey, { total: countRes.rows[0].count, medicines: pageRes.rows.map((r) => catalogToMedicine(rowToCatalog(r))) });
    },

    async getCatalog(id) {
      await store.init();
      if (mode === "memory") {
        const found = memCatalog.find((r) => r.id === id);
        return found ? catalogToMedicine(found) : null;
      }
      const { rows } = await pool.query("SELECT * FROM catalog_medicines WHERE id = $1", [text(id)]);
      return rows.length ? catalogToMedicine(rowToCatalog(rows[0])) : null;
    },

    async catalogAlternates(genericClean, limit) {
      const res = await store.searchCatalog({ generic: genericClean, limit: Math.min(100, limit || 50), sort: "price-asc" });
      return res;
    },

    async suggestCatalog(q, limit) {
      await store.init();
      const query = text(q).toLowerCase().trim();
      const cap = Math.min(20, Math.max(1, Number(limit) || 8));
      if (query.length < 2) return [];
      const cacheKey = "suggest:" + query + ":" + cap;
      const cached = cacheGet(cacheKey);
      if (cached) return cached;
      if (mode === "memory") {
        const starts = [], contains = [];
        for (const r of memCatalog) {
          const b = r.brand.toLowerCase();
          if (b.startsWith(query)) starts.push(r);
          else if (query.length >= 3 && b.includes(query)) contains.push(r);
        }
        const out = [...starts, ...contains].slice(0, cap)
          .map((r) => ({ type: "Brand", label: r.brand, sub: r.generic + " " + r.strength, medicineId: r.id, catalog: true }));
        return cacheSet(cacheKey, out);
      }
      // Prefix match uses the text_pattern_ops index (fast even for 2 chars,
      // where trigram cannot help). Generic suggestions run in parallel.
      const [brandRes, genericRes] = await Promise.all([
        pool.query(
          `SELECT id, brand, generic, strength FROM catalog_medicines
           WHERE lower(brand) LIKE $1 ORDER BY brand ASC LIMIT $2`,
          [query + "%", cap]
        ),
        pool.query(
          `SELECT generic, COUNT(*)::int AS n FROM catalog_medicines WHERE generic_clean LIKE $1
           GROUP BY generic ORDER BY n DESC LIMIT 3`,
          [query + "%"]
        ),
      ]);
      let rows = brandRes.rows;
      if (rows.length < cap && query.length >= 3) {
        // Fill remaining slots with substring matches (trigram index).
        const extra = await pool.query(
          `SELECT id, brand, generic, strength FROM catalog_medicines
           WHERE lower(brand) LIKE $1 AND lower(brand) NOT LIKE $2 ORDER BY brand ASC LIMIT $3`,
          ["%" + query + "%", query + "%", cap - rows.length]
        );
        rows = [...rows, ...extra.rows];
      }
      return cacheSet(cacheKey, [
        ...rows.map((r) => ({ type: "Brand", label: r.brand, sub: r.generic + " " + r.strength, medicineId: r.id, catalog: true })),
        ...genericRes.rows.map((r) => ({ type: "Generic", label: r.generic, sub: r.n + " brands", medicineId: null, catalog: true })),
      ]);
    },

    async catalogStats() {
      await store.init();
      if (catalogStatsCache && Date.now() - catalogStatsCache.at < 60000) return catalogStatsCache.value;
      let value;
      if (mode === "memory") {
        value = {
          catalog: memCatalog.length,
          catalogGenerics: new Set(memCatalog.map((r) => r.genericClean)).size,
          catalogManufacturers: new Set(memCatalog.map((r) => r.manufacturer)).size,
          genericNames: [...new Set(memCatalog.map((r) => r.genericClean))],
          manufacturerNames: [...new Set(memCatalog.map((r) => r.manufacturer))],
          forms: [...new Set(memCatalog.map((r) => r.form))].sort(),
        };
      } else {
        const { rows } = await pool.query(`
          SELECT COUNT(*)::int AS catalog,
                 COUNT(DISTINCT generic_clean)::int AS generics,
                 COUNT(DISTINCT manufacturer)::int AS manufacturers
          FROM catalog_medicines`);
        const [generics, manufacturers, forms] = await Promise.all([
          pool.query("SELECT DISTINCT generic_clean FROM catalog_medicines"),
          pool.query("SELECT manufacturer, COUNT(*)::int AS n FROM catalog_medicines GROUP BY manufacturer ORDER BY n DESC LIMIT 60"),
          pool.query("SELECT form, COUNT(*)::int AS n FROM catalog_medicines GROUP BY form ORDER BY n DESC LIMIT 30"),
        ]);
        value = {
          catalog: rows[0].catalog, catalogGenerics: rows[0].generics, catalogManufacturers: rows[0].manufacturers,
          genericNames: generics.rows.map((r) => r.generic_clean),
          manufacturerNames: manufacturers.rows.map((r) => r.manufacturer),
          forms: forms.rows.map((r) => r.form),
        };
      }
      catalogStatsCache = { at: Date.now(), value };
      return value;
    },

    // Never throws: failures come back as { mode, ok: false, error }.
    async health() {
      try {
        await store.init();
        if (mode === "memory") {
          return { mode, ok: true, medicines: memMedicines.length, catalog: memCatalog.length };
        }
        const { rows } = await pool.query(
          "SELECT (SELECT COUNT(*)::int FROM medicines) AS count, (SELECT COUNT(*)::int FROM catalog_medicines) AS catalog"
        );
        return { mode, ok: true, medicines: rows[0].count, catalog: rows[0].catalog };
      } catch (err) {
        return { mode, ok: false, error: err.message };
      }
    },

    // Extra (not required by the API): release the pool, e.g. on shutdown or
    // in tests. The store can be init()-ed again afterwards.
    async close() {
      initPromise = null;
      if (pool) {
        const ending = pool;
        pool = null;
        await ending.end();
      }
    },
  };

  return store;
}

module.exports = { createStore, selectMode, rowToMedicine, medicineParams, normalizeCatalogRow, catalogToMedicine };
