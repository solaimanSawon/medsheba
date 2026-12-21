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
      ssl: needsSsl(databaseUrl) ? { rejectUnauthorized: false } : undefined,
    });
    // An idle-client error must not crash the process.
    pool.on("error", (err) => {
      console.error("MedSheba pg pool error:", err.message);
    });

    try {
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
        )`);
      await pool.query(`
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
          ADD COLUMN IF NOT EXISTS launched_at TEXT`);
      for (const name of COLLECTIONS) {
        await pool.query(
          `CREATE TABLE IF NOT EXISTS ${name} (
             id TEXT PRIMARY KEY,
             data JSONB NOT NULL,
             created_at TIMESTAMPTZ DEFAULT now()
           )`
        );
      }
      await pool.query(`
        CREATE TABLE IF NOT EXISTS audit_log (
          id BIGSERIAL PRIMARY KEY,
          action TEXT,
          detail TEXT,
          by_user TEXT,
          at TIMESTAMPTZ DEFAULT now()
        )`);

      // Seed only when empty, inside a transaction guarded by an advisory
      // lock so two instances starting together cannot double-seed.
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query(
          "SELECT pg_advisory_xact_lock(hashtext('medsheba_seed_medicines'))"
        );
        const { rows } = await client.query(
          "SELECT COUNT(*)::int AS count FROM medicines"
        );
        if (rows[0].count === 0 && seedMedicines.length > 0) {
          await insertMany(client, seedMedicines);
        }
        for (const name of COLLECTIONS) {
          const existing = await client.query(
            `SELECT COUNT(*)::int AS count FROM ${name}`
          );
          if (existing.rows[0].count === 0) {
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
      if (mode === "memory") {
        return memMedicines.map(normalizeMedicine).sort(byBrand);
      }
      const { rows } = await pool.query(
        `SELECT ${COLUMN_LIST} FROM medicines ORDER BY brand ASC, id ASC`
      );
      return rows.map(rowToMedicine);
    },

    async insertMedicine(m) {
      await store.init();
      const med = normalizeMedicine(m);
      if (mode === "memory") {
        if (memMedicines.some((x) => x.id === med.id)) {
          throw new Error(`Medicine id already exists: ${med.id}`);
        }
        memMedicines.push(med);
        return normalizeMedicine(med);
      }
      const placeholders = COLUMNS.map((_, i) => `$${i + 1}`).join(", ");
      const { rows } = await pool.query(
        `INSERT INTO medicines (${COLUMN_LIST}) VALUES (${placeholders})
         RETURNING ${COLUMN_LIST}`,
        medicineParams(med)
      );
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
        return normalizeMedicine(removed);
      }
      const { rows } = await pool.query(
        `DELETE FROM medicines WHERE id = $1 RETURNING ${COLUMN_LIST}`,
        [key]
      );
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

    // Never throws: failures come back as { mode, ok: false, error }.
    async health() {
      try {
        await store.init();
        if (mode === "memory") {
          return { mode, ok: true, medicines: memMedicines.length };
        }
        const { rows } = await pool.query(
          "SELECT COUNT(*)::int AS count FROM medicines"
        );
        return { mode, ok: true, medicines: rows[0].count };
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

module.exports = { createStore, selectMode, rowToMedicine, medicineParams };
