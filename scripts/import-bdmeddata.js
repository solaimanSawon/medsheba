#!/usr/bin/env node
/*
 * Import the BDMedData / DGDA medicine catalog into MedSheba.
 *
 * Source & license: BDMedData is released under CC0 (public domain
 * dedication) — https://ccds.ai/projects/BDMedData — derived from the
 * DGDA (Directorate General of Drug Administration, Bangladesh) public
 * registry. Enriched HuggingFace dataset (CC0, 33,038 human allopathic
 * medicines): https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched
 * CC0 allows free use including commercially; attribution to BDMedData /
 * DGDA is kept here, in the README and on the site References page.
 * Do NOT scrape MedEx or other commercial sites for this data.
 *
 * Usage (posts batches to the live admin import API, so the database
 * secret never leaves Vercel):
 *   node scripts/import-bdmeddata.js                 # download + import to live
 *   node scripts/import-bdmeddata.js data.csv        # import a local CSV/JSON
 *   node scripts/import-bdmeddata.js --dry-run       # download + clean only
 * Env: MEDSHEBA_URL (default https://medsheba.vercel.app),
 *      ADMIN_EMAIL / ADMIN_PASSWORD (demo admin defaults).
 * Resumable: server upserts by deterministic id, re-running is safe.
 */
"use strict";
const fs = require("fs");

const DATASET_URL =
  "https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched/resolve/main/bangladesh-dgda-medicines-enriched.csv";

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

function normalize(row) {
  const price = Number(row.retail_price_bdt ?? row.price);
  return {
    brand: String(row.brand_name ?? row.brand ?? "").trim(),
    generic: String(row.generic_name ?? row.generic ?? "").trim(),
    genericClean: String(row.generic_name_clean ?? row.generic_name ?? row.generic ?? "").toLowerCase().trim(),
    strength: String(row.strength ?? "").trim(),
    form: String(row.dosage_form ?? row.form ?? "").trim(),
    manufacturer: String(row.manufacturer ?? "").trim(),
    price: Number.isFinite(price) && price > 0 ? price : null,
    drugClass: String(row.drug_class_common ?? row.drugClass ?? "").trim(),
    safetyNote: String(row.prescription_safety_note ?? row.safetyNote ?? "").trim(),
  };
}

function cleanRows(raw) {
  const seen = new Set();
  const out = [];
  let excludedRawMaterials = 0;
  for (const item of raw) {
    const r = normalize(item);
    if (!r.brand || !r.generic || !r.manufacturer) continue;
    if (/^raw materials$/i.test(r.form)) { excludedRawMaterials++; continue; }
    const key = [r.brand, r.generic, r.strength, r.form, r.manufacturer].join("|").toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(r);
  }
  return { rows: out, excludedRawMaterials };
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const file = args.find((a) => !a.startsWith("--"));
  let text;
  if (file) {
    text = fs.readFileSync(file, "utf8");
    console.log("Reading local file:", file);
  } else {
    console.log("Downloading CC0 dataset:", DATASET_URL);
    const res = await fetch(DATASET_URL);
    if (!res.ok) throw new Error("Dataset download failed: HTTP " + res.status);
    text = await res.text();
  }
  const raw = file && file.endsWith(".json") ? JSON.parse(text) : parseCsv(text);
  const { rows, excludedRawMaterials } = cleanRows(Array.isArray(raw) ? raw : raw.data || []);
  console.log(`Downloaded/parsed ${raw.length} rows; cleaned ${rows.length} (excluded ${excludedRawMaterials} Raw Materials, deduped).`);
  console.log("Sample:", rows.slice(0, 2));
  if (dryRun) { console.log("Dry run — nothing imported."); return; }

  const base = (process.env.MEDSHEBA_URL || "https://medsheba.vercel.app").replace(/\/$/, "");
  const loginRes = await fetch(base + "/api/auth/login", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL || "admin@medsheba.app",
      password: process.env.ADMIN_PASSWORD || "Admin@123",
    }),
  });
  if (!loginRes.ok) throw new Error("Admin login failed: HTTP " + loginRes.status);
  const { token } = await loginRes.json();

  const batchSize = 1000;
  let catalogTotal = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    let lastError;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(base + "/api/admin/catalog/import", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
          body: JSON.stringify({ rows: batch }),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error("HTTP " + res.status + " " + (body.error || ""));
        catalogTotal = body.catalogTotal;
        lastError = null;
        break;
      } catch (err) {
        lastError = err;
        console.log(`Batch at ${i} attempt ${attempt} failed: ${err.message}`);
        await new Promise((r) => setTimeout(r, 2000 * attempt));
      }
    }
    if (lastError) throw lastError;
    console.log(`Imported ${Math.min(i + batchSize, rows.length)}/${rows.length} — catalog total ${catalogTotal}`);
  }
  const health = await (await fetch(base + "/health")).json();
  console.log("Done. Health:", health);
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { parseCsv, normalize, cleanRows, DATASET_URL };
