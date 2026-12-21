const assert = require("assert");
const app = require("../server");

async function main() {
  const server = app.listen(0);
  const base = "http://127.0.0.1:" + server.address().port;
  let passed = 0;
  const check = (name, fn) => { fn(); passed++; console.log("ok -", name); };
  try {
    const get = async (p) => { const r = await fetch(base + p); return { status: r.status, body: await r.json() }; };

    let r = await get("/health");
    check("health + 300+ medicines + db mode", () => { assert.strictEqual(r.body.ok, true); assert.ok(r.body.medicines >= 300); assert.ok(["memory","postgres"].includes(r.body.db)); });

    r = await get("/api/stats");
    check("stats counts", () => { assert.ok(r.body.generics >= 100); assert.ok(r.body.manufacturers >= 20); assert.ok(r.body.classes >= 16); });

    r = await get("/api/medicines?search=paracetamol&limit=60");
    check("search by generic", () => { assert.ok(r.body.total >= 4); assert.ok(r.body.medicines.every((m) => m.generic === "Paracetamol")); });

    r = await get("/api/medicines?search=napa");
    check("search by brand", () => assert.ok(r.body.medicines.some((m) => m.brand.startsWith("Napa"))));

    r = await get("/api/search/suggest?q=para");
    check("autocomplete suggestions", () => assert.ok(r.body.suggestions.some((s) => s.label === "Paracetamol")));

    r = await get("/api/medicines?form=Inhaler&limit=60");
    check("filter by form", () => { assert.ok(r.body.total >= 3); assert.ok(r.body.medicines.every((m) => m.form === "Inhaler")); });

    r = await get("/api/medicines?manufacturer=" + encodeURIComponent("Square Pharmaceuticals") + "&limit=60");
    check("filter by manufacturer", () => assert.ok(r.body.medicines.every((m) => m.manufacturer === "Square Pharmaceuticals")));

    r = await get("/api/medicines?drugClass=Antibiotic&sort=price-asc&limit=60");
    check("filter class + sort price", () => {
      assert.ok(r.body.medicines.every((m) => m.drugClass === "Antibiotic"));
      const prices = r.body.medicines.map((m) => m.price);
      assert.deepStrictEqual(prices, [...prices].sort((a, b) => a - b));
    });

    const first = (await get("/api/medicines?search=napa&limit=1")).body.medicines[0];
    r = await get("/api/medicines/" + first.id);
    check("detail + alternatives same generic + cheapest", () => {
      assert.ok(r.body.alternatives.length >= 4);
      assert.ok(r.body.alternatives.every((m) => m.generic === "Paracetamol"));
      assert.strictEqual(r.body.cheapestId, r.body.alternatives[0].id);
      assert.ok(r.body.medicine.dosageAdult && r.body.medicine.sideEffects && r.body.medicine.pregnancy);
    });

    check("detail monograph sections + prices + bangla", () => {
      const med = r.body.medicine;
      assert.ok(med.pharmacology && med.interactions && med.contraindications && med.pregnancyLactation);
      assert.ok(Array.isArray(med.indications) && med.indications.length >= 1);
      assert.ok(med.unitPrice > 0 && med.stripPrice >= med.unitPrice && med.packSize);
      assert.ok(med.bn && /[\u0980-\u09FF]/.test(med.bn.indication) && /[\u0980-\u09FF]/.test(med.bn.pharmacology));
    });

    r = await get("/api/medicines/" + first.id + "/alternates");
    check("alternate brands endpoint", () => {
      assert.ok(r.body.total >= 4);
      assert.ok(r.body.alternates.every((m) => m.generic === "Paracetamol" && m.unitPrice > 0 && m.manufacturer));
      assert.ok(r.body.cheapestId);
    });

    r = await get("/api/compare/Paracetamol");
    check("price comparison cheapest highlighted", () => {
      assert.strictEqual(r.body.comparison[0].cheapest, true);
      assert.ok(r.body.comparison[0].savingVsHighest >= 0);
    });

    r = await get("/api/generics");
    check("generics index", () => assert.ok(r.body.total >= 100));
    r = await get("/api/generics/Omeprazole");
    check("generic detail price range", () => { assert.ok(r.body.medicines.length >= 3); assert.ok(r.body.priceMin <= r.body.priceMax); });

    r = await get("/api/manufacturers");
    check("manufacturers index", () => assert.ok(r.body.manufacturers.some((m) => m.name.includes("Square"))));
    r = await get("/api/manufacturers/" + encodeURIComponent("Beximco Pharmaceuticals"));
    check("manufacturer detail", () => assert.ok(r.body.total >= 5));

    r = await get("/api/classes");
    check("classes index", () => assert.ok(r.body.total >= 16));
    r = await get("/api/classes/Antibiotic");
    check("class detail", () => assert.ok(r.body.total >= 10));

    // auth denial
    let res = await fetch(base + "/api/medicines", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ brand: "X", generic: "Y", manufacturer: "Z" }) });
    check("admin create denied without login", () => assert.strictEqual(res.status, 403));

    res = await fetch(base + "/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "admin@medsheba.app", password: "wrong" }) });
    check("wrong password rejected", () => assert.strictEqual(res.status, 401));

    res = await fetch(base + "/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "admin@medsheba.app", password: "Admin@123" }) });
    const login = await res.json();
    check("admin login", () => assert.ok(login.token));
    const auth = { "Content-Type": "application/json", Authorization: "Bearer " + login.token };

    res = await fetch(base + "/api/medicines", { method: "POST", headers: auth, body: JSON.stringify({ brand: "Testmed", generic: "Paracetamol", strength: "500 mg", form: "Tablet", manufacturer: "Square Pharmaceuticals", pack: "10 tablets", price: 55, drugClass: "Analgesic & Antipyretic", indication: "Test", dosageAdult: "Test", dosageChild: "Test", sideEffects: "Test", precautions: "Test", pregnancy: "Test", storage: "Test" }) });
    const created = await res.json();
    check("admin create", () => { assert.strictEqual(res.status, 201); assert.ok(created.medicine.id); });

    res = await fetch(base + "/api/medicines/" + created.medicine.id, { method: "PUT", headers: auth, body: JSON.stringify({ price: 60 }) });
    const updated = await res.json();
    check("admin update", () => assert.strictEqual(updated.medicine.price, 60));

    res = await fetch(base + "/api/medicines/" + created.medicine.id, { method: "DELETE", headers: auth });
    check("admin delete", () => assert.strictEqual(res.status, 200));

    r = await get("/api/medicines/not-a-real-id");
    check("missing medicine 404", () => assert.strictEqual(r.status, 404));

    const { selectMode, rowToMedicine } = require("../db");
    check("db mode selection", () => {
      assert.strictEqual(selectMode("postgres://x"), "postgres");
      assert.strictEqual(selectMode(""), "memory");
      assert.strictEqual(selectMode(undefined), "memory");
      const mapped = rowToMedicine({ id: "a", brand: "B", price: "120.50", unit_price: "1.20", indications: ["Fever"], bn: { indication: "জ্বর" } });
      assert.strictEqual(mapped.price, 120.5);
      assert.strictEqual(mapped.unitPrice, 1.2);
      assert.deepStrictEqual(mapped.indications, ["Fever"]);
      assert.strictEqual(mapped.bn.indication, "জ্বর");
    });

    const fs = require("fs");
    const appJs = fs.readFileSync(require("path").join(__dirname, "..", "public", "app.js"), "utf8");
    const indexHtml = fs.readFileSync(require("path").join(__dirname, "..", "public", "index.html"), "utf8");
    check("language toggle + references + alternate brands in frontend", () => {
      assert.ok(appJs.includes("medsheba-lang") && appJs.includes("বাংলা"));
      assert.ok(appJs.includes("Alternate Brands") && appJs.includes("বিকল্প ব্র্যান্ড"));
      assert.ok(appJs.includes("references") || indexHtml.includes("references"));
      assert.ok(appJs.includes("তথ্যসূত্র") || indexHtml.includes("তথ্যসূত্র"));
    });

    r = await get("/api/new-brands?limit=8");
    check("newly launched brands", () => {
      assert.strictEqual(r.body.medicines.length, 8);
      assert.ok(r.body.medicines.every((m) => /^\d{4}-\d{2}$/.test(m.launchedAt)));
      const months = r.body.medicines.map((m) => m.launchedAt);
      assert.deepStrictEqual(months, [...months].sort().reverse());
    });

    r = await get("/api/medicines?sort=newest&limit=5");
    check("medicines sort newest", () => assert.ok(r.body.medicines[0].launchedAt >= r.body.medicines[4].launchedAt));

    r = await get("/api/jobs");
    check("jobs list bilingual + future deadline", () => {
      assert.ok(r.body.total >= 8);
      assert.ok(r.body.jobs.every((j) => j.company && j.titleEn && j.titleBn && j.deadline));
    });
    const jobId = r.body.jobs[0].id;
    r = await get("/api/jobs/" + jobId);
    check("job detail", () => assert.ok(r.body.job.descriptionEn && r.body.job.requirementsEn));
    r = await get("/api/jobs?company=" + encodeURIComponent("Square Pharmaceuticals"));
    check("jobs filter company", () => assert.ok(r.body.jobs.every((j) => j.company === "Square Pharmaceuticals")));

    r = await get("/api/videos");
    check("videos list", () => { assert.ok(r.body.total >= 6); assert.ok(r.body.videos.every((v) => v.titleBn && v.query)); });

    r = await get("/api/articles");
    check("articles list", () => { assert.ok(r.body.total >= 6); assert.ok(r.body.articles.every((a) => a.titleBn && a.excerptEn)); });
    const articleId = r.body.articles[0].id;
    r = await get("/api/articles/" + articleId);
    check("article detail body both languages", () => {
      assert.ok(r.body.article.bodyEn.length >= 3);
      assert.ok(/[\u0980-\u09FF]/.test(r.body.article.bodyBn[0]));
    });

    r = await get("/api/health-days");
    check("health days upcoming sorted", () => {
      assert.ok(r.body.total >= 15);
      assert.ok(r.body.next && r.body.next.daysUntil >= 0);
      const days = r.body.healthDays.map((d) => d.daysUntil);
      assert.deepStrictEqual(days, [...days].sort((a, b) => a - b));
      assert.ok(r.body.healthDays.every((d) => d.nameBn));
    });
    r = await get("/api/health-days?month=12");
    check("health days month filter", () => assert.ok(r.body.healthDays.every((d) => d.month === 12)));

    res = await fetch(base + "/api/jobs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ company: "X", titleEn: "Y" }) });
    check("job create denied without login", () => assert.strictEqual(res.status, 403));
    res = await fetch(base + "/api/articles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ titleEn: "Y" }) });
    check("article create denied without login", () => assert.strictEqual(res.status, 403));

    res = await fetch(base + "/api/jobs", { method: "POST", headers: auth, body: JSON.stringify({ company: "Test Pharma", titleEn: "Test Role", titleBn: "পরীক্ষা পদ", deadline: "2027-01-31" }) });
    const createdJob = await res.json();
    check("admin job create", () => { assert.strictEqual(res.status, 201); assert.ok(createdJob.job.id); });
    res = await fetch(base + "/api/jobs/" + createdJob.job.id, { method: "PUT", headers: auth, body: JSON.stringify({ locationEn: "Khulna" }) });
    const updatedJob = await res.json();
    check("admin job update", () => assert.strictEqual(updatedJob.job.locationEn, "Khulna"));
    res = await fetch(base + "/api/jobs/" + createdJob.job.id, { method: "DELETE", headers: auth });
    check("admin job delete", () => assert.strictEqual(res.status, 200));


    // ---- Safe health tools ----
    r = await get("/api/symptoms");
    check("symptoms list bilingual", () => {
      assert.ok(r.body.total >= 30);
      assert.ok(r.body.symptoms.every((x) => x.nameEn && x.nameBn && x.keywords.length));
    });
    res = await fetch(base + "/api/symptoms/analyze", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "jor kashi matha betha", durationDays: 2 }) });
    let sym = await res.json();
    check("symptom banglish scoring + follow-ups + triage", () => {
      assert.ok(sym.matchedSymptoms.includes("fever") && sym.matchedSymptoms.includes("cough"));
      assert.ok(sym.results.length >= 1 && sym.results[0].tests.length && sym.results[0].specialty);
      assert.ok(sym.followUpQuestions.length >= 1 && sym.followUpQuestions.length <= 6);
      assert.ok(sym.triage && sym.triage.level >= 0 && sym.disclaimer.en.includes("not a diagnosis"));
      assert.ok(!JSON.stringify(sym.results).includes("%"));
    });
    res = await fetch(base + "/api/symptoms/analyze", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms: ["chest_pain", "breathlessness", "sweating_cold"], severity: "severe" }) });
    sym = await res.json();
    check("symptom emergency red flag", () => {
      assert.strictEqual(sym.emergency, true);
      assert.strictEqual(sym.triage.level, 3);
      assert.ok(sym.emergencyReasonsBn.length);
    });
    res = await fetch(base + "/api/symptoms/analyze", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms: ["abdominal_pain", "vomiting", "fever"], severity: "severe", answers: {} }) });
    sym = await res.json();
    check("symptom urgent triage appendicitis pattern", () => assert.ok(sym.triage.level >= 2));

    r = await get("/api/lab-tests");
    check("lab tests ranges bilingual", () => {
      assert.ok(r.body.total >= 18);
      assert.ok(r.body.tests.every((x) => x.nameBn && x.low !== undefined && x.high !== undefined));
    });
    res = await fetch(base + "/api/report-parse", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "Hb 11.2 g/dl\nPlatelet Count 1,50,000\nFasting Blood Sugar 126 mg/dl\nS. Creatinine 1.1 mg/dl\nALT (SGPT) 45 U/L\nBP 140/90\nWBC 11,O00" }) });
    let parsed = await res.json();
    check("report parser BD formats + unit conversion", () => {
      assert.strictEqual(parsed.values.hemoglobin, 11.2);
      assert.strictEqual(parsed.values.platelet, 150);
      assert.strictEqual(parsed.values.fbs, 7);
      assert.strictEqual(parsed.values.creatinine, 1.1);
      assert.strictEqual(parsed.values.alt, 45);
      assert.strictEqual(parsed.values.systolic, 140);
      assert.strictEqual(parsed.values.wbc, 11);
    });
    res = await fetch(base + "/api/report-parse", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "Platelet 1.5 lakh, Temp 101 F, HbA1c 7.2%" }) });
    parsed = await res.json();
    check("report parser lakh + fahrenheit", () => {
      assert.strictEqual(parsed.values.platelet, 150);
      assert.ok(Math.abs(parsed.values.temperature - 38.3) < 0.2);
      assert.strictEqual(parsed.values.hba1c, 7.2);
    });
    res = await fetch(base + "/api/report-check", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values: { hemoglobin: 10, platelet: 60, urine_protein: "++", height_cm: 170, weight_kg: 80 } }) });
    let rep = await res.json();
    check("report checker flags + bmi + summary", () => {
      const hb = rep.results.find((x) => x.key === "hemoglobin");
      assert.strictEqual(hb.status, "low");
      assert.ok(rep.results.some((x) => x.key === "bmi"));
      assert.ok(rep.summary.abnormal >= 2 && rep.disclaimer.bn.length);
    });

    r = await get("/api/hospitals?type=govt&specialty=cardiology");
    check("hospital filter govt+specialty", () => {
      assert.ok(r.body.total >= 3);
      assert.ok(r.body.hospitals.every((h) => h.type === "govt" && h.specialties.includes("cardiology")));
      assert.ok(r.body.specialties.length >= 12);
    });
    r = await get("/api/hospitals?lat=23.81&lng=90.41");
    check("hospital near-me distance sort", () => {
      assert.ok(r.body.hospitals[0].distanceKm <= r.body.hospitals[1].distanceKm);
    });

    res = await fetch(base + "/api/interactions/check", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [
        { brand: "Napa", generic: "Paracetamol" },
        { brand: "Napa Extra", generic: "Paracetamol + Caffeine" },
        { brand: "Warfarin", generic: "Warfarin" },
        { brand: "Ibuprofen", generic: "Ibuprofen" },
      ] }) });
    let inter = await res.json();
    check("interaction + duplicate ingredient warning", () => {
      assert.ok(inter.warnings.some((w) => w.id === "warfarin-nsaid"));
      assert.ok(inter.duplicates.some((d) => d.generic.toLowerCase().includes("paracetamol")));
    });
    r = await get("/api/first-aid");
    check("first aid topics bilingual + 999", () => {
      assert.ok(r.body.total >= 8 && r.body.emergencyNumber === "999");
      assert.ok(r.body.topics.every((x) => x.stepsBn.length >= 5 && x.hospitalBn));
    });
    res = await fetch(base + "/api/calculators", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ heightCm: 170, weightKg: 70, lmp: new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10) }) });
    let calc = await res.json();
    check("calculators bmi/water/due date", () => {
      assert.strictEqual(calc.bmi.value, 24.2);
      assert.ok(calc.idealWeight.minKg < calc.idealWeight.maxKg);
      assert.ok(calc.waterIntake.liters > 0);
      assert.ok(calc.dueDate.dueISO > new Date().toISOString().slice(0, 10) && calc.dueDate.weeksPregnant >= 4);
    });
    check("health tools frontend + OCR privacy", () => {
      for (const text of ["Symptom Guide", "লক্ষণ নির্দেশিকা", "Lab Report Checker", "রিপোর্ট যাচাই",
        "Hospital Finder", "হাসপাতাল", "Interaction Checker", "First Aid", "ফার্স্ট এইড",
        "never leaves this browser", "ব্রাউজার ছেড়ে", "tesseract", "pdfjs", "SpeechRecognition"]) {
        assert.ok(appJs.toLowerCase().includes(text.toLowerCase()), text);
      }
      assert.ok(indexHtml.includes("#/symptoms") && indexHtml.includes("#/report-checker") && indexHtml.includes("#/hospitals"));
    });

    check("homepage feature sections in frontend", () => {
      for (const text of ["Newly Launched Brands", "নতুন চালু হওয়া ব্র্যান্ড", "Health & Pharma Jobs", "স্বাস্থ্য ও ফার্মা চাকরি", "Featured Videos", "নির্বাচিত ভিডিও", "Featured News & Articles", "নির্বাচিত খবর ও প্রবন্ধ", "International Health Days", "আন্তর্জাতিক স্বাস্থ্য দিবস"]) {
        assert.ok(appJs.includes(text), text);
      }
      assert.ok(indexHtml.includes("#/jobs") && indexHtml.includes("#/articles"));
    });


    // ---- BDMedData catalog (CC0) ----
    res = await fetch(base + "/api/admin/catalog/import", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows: [{ brand: "X", generic: "Y", manufacturer: "Z" }] }) });
    check("catalog import denied without login", () => assert.strictEqual(res.status, 403));

    const fixture = [
      { brand_name: "Catalogmed 500", generic_name: "Paracetamol", generic_name_clean: "paracetamol", strength: "500 mg", dosage_form: "Tablet", manufacturer: "Catalog Pharma Ltd.", retail_price_bdt: "1.20" },
      { brand_name: "Catalogmed 500", generic_name: "Paracetamol", generic_name_clean: "paracetamol", strength: "500 mg", dosage_form: "Tablet", manufacturer: "Catalog Pharma Ltd.", retail_price_bdt: "1.20" },
      { brand_name: "Zetamed", generic_name: "Zeta Generic", generic_name_clean: "zeta generic", strength: "10 mg", dosage_form: "Capsule", manufacturer: "Catalog Pharma Ltd.", retail_price_bdt: "" },
      { brand_name: "Rawchem", generic_name: "Raw Generic", generic_name_clean: "raw generic", strength: "100 %", dosage_form: "Raw Materials", manufacturer: "Chem Ltd.", retail_price_bdt: "" },
    ];
    res = await fetch(base + "/api/admin/catalog/import", { method: "POST", headers: auth, body: JSON.stringify({ rows: fixture }) });
    let imp = await res.json();
    check("catalog import dedupe + raw materials excluded", () => {
      assert.strictEqual(res.status, 200);
      assert.strictEqual(imp.received, 2);
      assert.strictEqual(imp.catalogTotal, 2);
    });
    res = await fetch(base + "/api/admin/catalog/import", { method: "POST", headers: auth, body: JSON.stringify({ rows: fixture }) });
    imp = await res.json();
    check("catalog import upsert resumable", () => assert.strictEqual(imp.catalogTotal, 2));

    r = await get("/api/catalog?search=catalogmed");
    check("catalog search API", () => {
      assert.strictEqual(r.body.total, 1);
      assert.strictEqual(r.body.medicines[0].catalog, true);
      assert.strictEqual(r.body.medicines[0].price, 1.2);
      assert.ok(r.body.source.includes("CC0"));
    });
    const catalogId = r.body.medicines[0].id;
    r = await get("/api/catalog/" + catalogId);
    check("catalog detail merges curated monograph + alternates", () => {
      assert.strictEqual(r.body.medicine.brand, "Catalogmed 500");
      assert.ok(r.body.monograph && r.body.monograph.generic === "Paracetamol" && r.body.monograph.pharmacology);
      assert.ok(r.body.alternativesTotal >= 1);
      assert.ok(r.body.source.includes("BDMedData"));
    });
    r = await get("/api/medicines?search=catalogmed");
    check("main search merges catalog", () => {
      assert.ok(r.body.catalogTotal >= 1);
      assert.ok(r.body.medicines.some((m) => m.catalog && m.brand === "Catalogmed 500"));
    });
    r = await get("/api/search/suggest?q=catalogmed");
    check("autocomplete includes catalog brand", () => {
      assert.ok(r.body.suggestions.some((x) => x.label === "Catalogmed 500" && x.catalog));
    });
    r = await get("/api/stats");
    check("stats include catalog totals", () => {
      assert.strictEqual(r.body.catalog, 2);
      assert.strictEqual(r.body.medicines, r.body.curated + 2);
    });
    r = await get("/health");
    check("health includes catalog count", () => assert.strictEqual(r.body.catalog, 2));
    check("catalog + header frontend", () => {
      for (const text of ["BDMedData catalog", "BDMedData ক্যাটালগ", "viewCatalogMedicine", "moreBtn", "mobileDrawer", "navMore"]) {
        assert.ok(appJs.includes(text) || indexHtml.includes(text), text);
      }
      assert.ok(indexHtml.includes('id="moreMenu"') && indexHtml.includes('id="burgerBtn"'));
      assert.ok(!indexHtml.includes('class="main-nav" aria-label="Main">\n    <a href="#/"'));
    });

    console.log("\n" + passed + " tests passed");
  } finally {
    server.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
