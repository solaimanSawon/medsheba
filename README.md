# MedSheba — Bangladesh Medicine Guide

**Live Demo:** <!-- LIVE-URL --> (link will be added after deployment)

A medicine information website demo for Bangladesh, built as a portfolio project by Solaiman Sawon. Search medicines by brand, generic or manufacturer, browse drug classes, read dosage and safety information, and compare sample prices of the same generic.

> **Disclaimer:** Demo portfolio project with sample data and sample prices. This is not medical advice and does not replace a doctor or pharmacist. Always consult a qualified healthcare professional before taking any medicine. All descriptions were written for this demo; brand, generic and company names are factual identifiers.

## Features

- **Home search with autocomplete** — brand, generic and manufacturer suggestions as you type, plus popular searches
- **Medicine catalogue** — 88 sample medicines across 42 generics, 12 drug classes and 18 manufacturers, with form/manufacturer/class filters, price sorting and show-more paging
- **Medicine detail pages** — overview, adult/child dosage, side effects, precautions, pregnancy note, storage, pack and sample price in tabs
- **Alternatives & price comparison** — every brand of the same generic in one table, lowest sample price highlighted
- **Generics index & detail** — brand count, forms and sample price range per generic
- **Manufacturers index & detail** — companies represented in the catalogue and their medicines
- **Drug classes** — antibiotics, analgesics, antihistamines, acid reducers, antidiabetics, antihypertensives, asthma, vitamins, antifungals and more
- **Bookmarks & recently viewed** — saved on the visitor's device (localStorage)
- **Admin demo** — add/edit/delete medicines with an audit log; public browsing needs no login
- Clean light medical design with muted teal accent, dark-mode toggle, mobile-first responsive layout

## Demo login

- Admin: `admin@medsheba.app` / `Admin@123`

Data is an in-memory seed catalogue and resets when the server restarts.

## Tech

- Node.js + Express API (no build step)
- Vanilla JS single-page frontend, hash routing
- In-memory seed database (`data.js`)
- Vercel-ready: `api/index.js` exports the Express app, `vercel.json` rewrites all routes to it

## API

- `GET /api/medicines?search=&form=&manufacturer=&drugClass=&sort=&page=&limit=`
- `GET /api/medicines/:id` — detail with alternatives and same-class medicines
- `GET /api/search/suggest?q=`
- `GET /api/generics`, `GET /api/generics/:name`
- `GET /api/manufacturers`, `GET /api/manufacturers/:name`
- `GET /api/classes`, `GET /api/classes/:name`
- `GET /api/compare/:generic`
- `POST /api/auth/login`, admin `POST/PUT/DELETE /api/medicines`

## Run locally

```bash
npm install
npm start
# open http://localhost:3000
npm test
```
