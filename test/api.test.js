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
    check("health + at least 60 medicines", () => { assert.strictEqual(r.body.ok, true); assert.ok(r.body.medicines >= 60); });

    r = await get("/api/stats");
    check("stats counts", () => { assert.ok(r.body.generics >= 30); assert.ok(r.body.manufacturers >= 10); assert.strictEqual(r.body.classes, 12); });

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

    r = await get("/api/compare/Paracetamol");
    check("price comparison cheapest highlighted", () => {
      assert.strictEqual(r.body.comparison[0].cheapest, true);
      assert.ok(r.body.comparison[0].savingVsHighest >= 0);
    });

    r = await get("/api/generics");
    check("generics index", () => assert.ok(r.body.total >= 30));
    r = await get("/api/generics/Omeprazole");
    check("generic detail price range", () => { assert.ok(r.body.medicines.length >= 3); assert.ok(r.body.priceMin <= r.body.priceMax); });

    r = await get("/api/manufacturers");
    check("manufacturers index", () => assert.ok(r.body.manufacturers.some((m) => m.name.includes("Square"))));
    r = await get("/api/manufacturers/" + encodeURIComponent("Beximco Pharmaceuticals"));
    check("manufacturer detail", () => assert.ok(r.body.total >= 5));

    r = await get("/api/classes");
    check("classes index", () => assert.strictEqual(r.body.total, 12));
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

    console.log("\n" + passed + " tests passed");
  } finally {
    server.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
