#!/usr/bin/env node
/*
 * Bulk-import a free Bangladesh medicine catalog into PostgreSQL.
 *
 * Source & license: BDMedData is released under CC0 (public domain
 * dedication) — https://ccds.ai/projects/BDMedData — derived from the
 * DGDA (Directorate General of Drug Administration, Bangladesh) public
 * registry. Enriched HuggingFace mirror (CC0):
 * https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched
 * CC0 allows free use including commercially; attribution to BDMedData /
 * DGDA is kept here and in the README as good practice.
 * Intended source: BDMedData / DGDA-derived open datasets (CC0) published on
 * HuggingFace/GitHub — brand, generic, strength, dosage form, manufacturer
 * and price for tens of thousands of Bangladeshi brands. Download the CSV or
 * JSON export yourself, then run:
 *
 *   DATABASE_URL=postgres://... node scripts/import-bdmeddata.js path/to/data.csv
 *   DATABASE_URL=postgres://... node scripts/import-bdmeddata.js path/to/data.json --dry-run
 *
 * Rows land in a separate `catalog_medicines` table (catalog-only: no
 * monograph text), so the curated detailed `medicines` table is untouched.
 * Attribution: keep the dataset's CC0/source note in your deployment credits.
 * Do NOT scrape MedEx or other commercial sites for this data.
 * Monograph detail (pharmacology, interactions, ...) can be enriched later
 * from free sources such as openFDA, DailyMed and RxNorm APIs.
 */
"use strict";
const fs = require("fs");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const header = rows.shift().map((h) => h.trim().toLowerCase());
  return rows.filter((r) => r.some((v) => v.trim())).map((r) => {
    const obj = {};
    header.forEach((h, i) => { obj[h] = (r[i] || "").trim(); });
    return obj;
  });
}

function pick(obj, names) {
  for (const n of names) {
    for (const k of Object.keys(obj)) {
      if (k.toLowerCase().replace(/[^a-z]/g, "") === n) return String(obj[k] || "").trim();
    }
  }
  return "";
}

function normalize(row) {
  const priceRaw = pick(row, ["price", "unitprice", "mrp", "packprice"]);
  return {
    brand: pick(row, ["brand", "brandname", "name", "medicine", "tradename"]),
    generic: pick(row, ["generic", "genericname", "composition"]),
    strength: pick(row, ["strength", "dosage", "power"]),
    form: pick(row, ["form", "dosageform", "type", "presentation"]),
    manufacturer: pick(row, ["manufacturer", "company", "manufacturername", "producer"]),
    pack: pick(row, ["pack", "packsize", "package"]),
    price: Number(String(priceRaw).replace(/[^0-9.]/g, "")) || 0,
  };
}

async function main() {
  const file = process.argv[2];
  const dryRun = process.argv.includes("--dry-run");
  if (!file) {
    console.error("Usage: DATABASE_URL=... node scripts/import-bdmeddata.js <data.csv|data.json> [--dry-run]");
    process.exit(1);
  }
  const text = fs.readFileSync(file, "utf8");
  const raw = file.endsWith(".json") ? JSON.parse(text) : parseCsv(text);
  const rows = (Array.isArray(raw) ? raw : raw.data || []).map(normalize).filter((r) => r.brand && r.generic);
  console.log(`Parsed ${rows.length} catalog rows from ${file}`);
  console.log("Sample:", rows.slice(0, 3));
  if (dryRun) { console.log("Dry run — nothing written."); return; }
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is required (use --dry-run to preview).");
    process.exit(1);
  }
  const { Pool } = require("pg");
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 3,
    ssl: /neon\.tech|sslmode=require/.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : undefined,
  });
  await pool.query(`CREATE TABLE IF NOT EXISTS catalog_medicines (
    id BIGSERIAL PRIMARY KEY, brand TEXT, generic TEXT, strength TEXT,
    form TEXT, manufacturer TEXT, pack TEXT, price NUMERIC,
    source TEXT DEFAULT 'BDMedData (CC0)', imported_at TIMESTAMPTZ DEFAULT now())`);
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (let i = 0; i < rows.length; i += 500) {
      const chunk = rows.slice(i, i + 500);
      const values = [];
      const params = [];
      chunk.forEach((r, j) => {
        const base = j * 7;
        values.push(`($${base + 1},$${base + 2},$${base + 3},$${base + 4},$${base + 5},$${base + 6},$${base + 7})`);
        params.push(r.brand, r.generic, r.strength, r.form, r.manufacturer, r.pack, r.price);
      });
      await client.query(
        `INSERT INTO catalog_medicines (brand, generic, strength, form, manufacturer, pack, price) VALUES ${values.join(",")}`,
        params
      );
      console.log(`Inserted ${Math.min(i + 500, rows.length)}/${rows.length}`);
    }
    await client.query("COMMIT");
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
    await pool.end();
  }
  console.log("Done. Catalog rows are in catalog_medicines; curated medicines table untouched.");
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { parseCsv, normalize };
