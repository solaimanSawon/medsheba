# MedSheba — Bangladesh Medicine Guide

**Live Demo:** https://medsheba.vercel.app

A bilingual (English / বাংলা) medicine information website demo for Bangladesh, built as a portfolio project by Solaiman Sawon. Search medicines by brand, generic or manufacturer, browse drug classes, read full monograph sections, and compare sample prices of alternate brands.

> **Disclaimer:** Demo portfolio project with sample data and sample prices. This is not medical advice and does not replace a doctor or pharmacist. Always consult a qualified healthcare professional before taking any medicine.

## Features

- **Bilingual EN / বাংলা** — header language toggle (persisted), all UI labels and medicine monograph summaries in both languages; brand/generic/company names stay in English, prices shown in ৳
- **Home search with autocomplete** — brand, generic and manufacturer suggestions, plus popular searches
- **Medicine catalogue** — 339 curated medicines with full bilingual monographs (132 generics, 16 drug classes, 25 manufacturers) plus a ~32,900-brand BDMedData (CC0) catalog imported from the DGDA-derived dataset, merged into search/autocomplete with catalog detail pages, alternate brands and listed prices
- **Full medicine detail** — header (brand, form, generic, strength, manufacturer), Unit Price / Strip Price / pack price, Indications (bullets), Pharmacology, Dosage & Administration (adult/child), Interaction, Contraindications, Side Effects, Pregnancy & Lactation, Precautions & Warnings, Storage
- **Alternate Brands** — dedicated view per generic with manufacturer, strength, form, unit/strip/pack prices, cheapest highlighted, sort by price/name, search within alternates; also linked from generic pages
- **Alternatives & price comparison** — every brand of the same generic, lowest sample price highlighted
- **Generics / Manufacturers / Drug classes** — index and detail pages with price ranges
- **Homepage feature sections** — Newly Launched Brands (by demo launch month), Health & Pharma Jobs (8 demo listings, search/filter, detail page), Featured Videos (6 health-awareness topics, styled play tiles, modal linking to a YouTube search), Featured News & Articles (6 original bilingual articles with reading pages), and International Health Days (18 WHO observance days, next one highlighted, month filter)
- **Safe health tools (educational only)** — Symptom Guide (39 symptoms EN/BN/Banglish + voice input, follow-up questions, triage banner, possible causes with tests/specialist/home-care/medicine classes, emergency red flags), Lab Report Checker (manual entry, paste text, or upload report image/PDF with on-device OCR via Tesseract.js/PDF.js — file never leaves the browser; auto-detected values must be verified), Doctor & Hospital Finder (44 govt/private hospitals, division/district/specialty filters, near-me distance), Medicine Interaction Checker (24 rule-based interaction warnings + duplicate-ingredient warning), First Aid guide (8 topics, emergency 999), and Health Calculators (BMI, ideal weight, water intake, pregnancy due date). No diagnosis, no prescription, no dose/duration advice anywhere in these tools
- **Bookmarks & recently viewed** — saved on the visitor's device (localStorage)
- **Admin demo** — add/edit/delete medicines, jobs, articles and videos with an audit log; public browsing needs no login
- **References page** — data sources with licenses and links, linked from footer and About
- Clean light medical design with muted teal accent, dark-mode toggle, mobile-first responsive layout

## Demo login

- Admin: `admin@medsheba.app` / `Admin@123`

## Database

- **PostgreSQL persistence:** when `DATABASE_URL` is set (Neon on Vercel), medicines, homepage content and the audit log live in PostgreSQL tables (`medicines`, `jobs`, `articles`, `videos`, `audit_log`); content rows store each item as JSONB and are seeded only when their table is empty. Tables are created if missing and seeded from `data.js` + `monograph-a/b/c.js` **only when the medicines table is empty**, so admin edits survive restarts and redeploys. `/health` reports `db: "postgres"` and the medicine count.
- **In-memory fallback:** without `DATABASE_URL` (local development/tests) the seed catalogue is held in memory and resets on restart. `/health` reports `db: "memory"`.
- Admin "Reset demo data" reseeds the catalogue in either mode (audit log is kept).

## Data sources & references

Current demo data is **original**: monograph descriptions are own-word summaries of public pharmacology facts, brand/generic/company names are factual identifiers, and prices are sample demo values. Nothing was scraped or copied from MedEx or any copyrighted site (no text, data, images or branding).

Free/legal sources referenced for catalog and monograph enrichment:

| Source | What it provides | License | Link |
| --- | --- | --- | --- |
| DGDA public registry | Official Bangladesh drug registration facts (brand/generic/company) | Public registry | https://dgda.gov.bd |
| BDMedData | Open catalog dataset derived from the DGDA registry; brand catalog imported from it | CC0 | https://ccds.ai/projects/BDMedData |
| Bangladesh DGDA medicines (enriched) | HuggingFace enriched DGDA catalog actually imported (~32,900 brands after cleaning) | CC0 | https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched |
| openFDA | US FDA drug label / adverse-event data for monograph enrichment | Public domain | https://open.fda.gov |
| DailyMed (NLM) | Official drug labels | Free (NLM) | https://dailymed.nlm.nih.gov |
| RxNorm (NLM) | Normalized drug names | Free (NLM) | https://www.nlm.nih.gov/research/umls/rxnorm/ |

### Bulk catalog import

`scripts/import-bdmeddata.js` downloads the BDMedData/DGDA enriched CSV (CC0, attribution in the script header), cleans it (excludes Raw Materials, dedupes) and posts batches to the admin-protected `/api/admin/catalog/import` endpoint, which upserts into the PostgreSQL `catalog_medicines` table — the database secret never leaves Vercel, and re-running is resumable:

```bash
DATABASE_URL=postgres://... node scripts/import-bdmeddata.js path/to/data.csv
node scripts/import-bdmeddata.js path/to/data.json --dry-run
```

## Tech

- Node.js + Express API (no build step), `pg` for PostgreSQL
- Vanilla JS single-page frontend, hash routing, Hind Siliguri for Bangla
- Health-tool seed data and rules in `health.js` + `extras.js` (static, no DB tables needed). Seed catalogue in `data.js` + monographs in `monograph-a.js`, `monograph-b.js`, `monograph-c.js`; homepage content seeds (jobs/videos/articles/health days) in `content.js`; store layer in `db.js`
- Vercel-ready: `api/index.js` exports the Express app, `vercel.json` rewrites all routes to it

## API

- `GET /health` — ok, db mode (`postgres`/`memory`), medicine count
- `GET /api/medicines?search=&form=&manufacturer=&drugClass=&sort=&page=&limit=`
- `GET /api/medicines/:id` — detail with alternatives and same-class medicines
- `GET /api/medicines/:id/alternates` — alternate brands of the same generic
- `GET /api/search/suggest?q=`
- `GET /api/generics`, `GET /api/generics/:name`
- `GET /api/manufacturers`, `GET /api/manufacturers/:name`
- `GET /api/classes`, `GET /api/classes/:name`
- `GET /api/compare/:generic`
- `GET /api/new-brands?limit=` — newly launched brands; `sort=newest` also works on `/api/medicines`
- `GET /api/jobs?search=&company=&type=`, `GET /api/jobs/:id`
- `GET /api/articles?category=`, `GET /api/articles/:id`
- `GET /api/videos?category=`, `GET /api/videos/:id`
- `GET /api/health-days?month=` — upcoming observance days with next highlighted
- `GET /api/symptoms`, `POST /api/symptoms/analyze` — rule-based possible causes, follow-ups, triage, emergency flags
- `GET /api/lab-tests`, `POST /api/report-check`, `POST /api/report-parse` — reference-range flagging and report-text parsing (OCR itself is client-side)
- `GET /api/hospitals?division=&district=&type=&specialty=&search=&lat=&lng=`
- `POST /api/interactions/check`, `GET /api/first-aid`, `POST /api/calculators`
- Admin `POST/PUT/DELETE /api/jobs`, `/api/articles`, `/api/videos`
- `POST /api/auth/login`, admin `POST/PUT/DELETE /api/medicines`, `GET /api/admin/audit`, `POST /api/admin/reset`

## Run locally

```bash
npm install
npm start
# open http://localhost:3000
npm test
```

With a database:

```bash
DATABASE_URL=postgres://user:pass@host/db?sslmode=require npm start
```
