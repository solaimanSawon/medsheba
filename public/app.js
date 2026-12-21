const app = document.getElementById("app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const taka = (n) => "৳" + Number(n).toLocaleString("en-IN");
const initials = (s) => s.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

async function api(path, opts) {
  const res = await fetch(path, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  setTimeout(() => (t.hidden = true), 2600);
}
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};
const bookmarks = () => store.get("medsheba-bookmarks", []);
function isBookmarked(id) { return bookmarks().some((m) => m.id === id); }
function toggleBookmark(med) {
  let list = bookmarks();
  if (list.some((m) => m.id === med.id)) { list = list.filter((m) => m.id !== med.id); toast("Bookmark removed"); }
  else { list.unshift({ id: med.id, brand: med.brand, generic: med.generic, strength: med.strength, form: med.form, manufacturer: med.manufacturer, pack: med.pack, price: med.price, drugClass: med.drugClass }); toast("Bookmarked"); }
  store.set("medsheba-bookmarks", list.slice(0, 50));
}
function rememberViewed(med) {
  let list = store.get("medsheba-recent", []).filter((m) => m.id !== med.id);
  list.unshift({ id: med.id, brand: med.brand, generic: med.generic, strength: med.strength, form: med.form, manufacturer: med.manufacturer, pack: med.pack, price: med.price, drugClass: med.drugClass });
  store.set("medsheba-recent", list.slice(0, 8));
}

function medCard(m, cheapestId) {
  return `<article class="card med-card">
    <div class="med-top">
      <div class="tile" aria-hidden="true">${esc(initials(m.brand))}</div>
      <div>
        <h3><a href="#/medicine/${esc(m.id)}">${esc(m.brand)}</a></h3>
        <div class="generic">${esc(m.generic)} · ${esc(m.strength)} · ${esc(m.form)}</div>
        <span class="badge">${esc(m.drugClass)}</span>
        ${cheapestId === m.id ? '<span class="badge cheapest">Lowest sample price</span>' : ""}
      </div>
      <button class="bookmark ${isBookmarked(m.id) ? "active" : ""}" data-bookmark="${esc(m.id)}" title="Bookmark" aria-label="Bookmark ${esc(m.brand)}">★</button>
    </div>
    <div class="generic">${esc(m.manufacturer)} · ${esc(m.pack)}</div>
    <div class="price">${taka(m.price)} <small>sample price</small></div>
    <div class="card-actions">
      <a class="btn small" href="#/medicine/${esc(m.id)}">Details</a>
      <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(m.generic)}">Compare prices</a>
    </div>
  </article>`;
}
function bindBookmarks(meds) {
  document.querySelectorAll("[data-bookmark]").forEach((btn) => {
    btn.onclick = () => {
      const med = meds.find((m) => m.id === btn.dataset.bookmark) || bookmarks().find((m) => m.id === btn.dataset.bookmark);
      if (med) { toggleBookmark(med); btn.classList.toggle("active", isBookmarked(med.id)); }
    };
  });
}
const disclaimer = `<div class="notice"><strong>Demo notice:</strong> Sample data and sample prices for a portfolio project. Not medical advice — consult a doctor or pharmacist before taking any medicine.</div>`;

async function viewHome() {
  const [stats, classes, popular] = await Promise.all([
    api("/api/stats"), api("/api/classes"), api("/api/medicines?sort=popular&limit=9"),
  ]);
  const recent = store.get("medsheba-recent", []);
  app.innerHTML = `
  <section class="hero">
    <h1>Find medicine information, simply.</h1>
    <p>Search by brand, generic or manufacturer. Compare sample prices of the same generic and browse drug classes — made for Bangladesh.</p>
    <div class="search-box">
      <form class="search-row" id="heroSearch">
        <input id="heroInput" type="search" placeholder="Search brand, generic or company… e.g. Napa, Paracetamol, Square" autocomplete="off" aria-label="Search medicines">
        <button class="btn" type="submit">Search</button>
      </form>
      <div class="suggest" id="suggest" hidden></div>
    </div>
    <div class="popular">Popular:
      ${["Napa", "Paracetamol", "Seclo", "Azithromycin", "Metformin", "Salbutamol"].map((q) => `<button data-pop="${q}">${q}</button>`).join("")}
    </div>
  </section>
  <section class="stats">
    <div class="stat"><b>${stats.medicines}</b><span>Medicines</span></div>
    <div class="stat"><b>${stats.generics}</b><span>Generics</span></div>
    <div class="stat"><b>${stats.manufacturers}</b><span>Manufacturers</span></div>
    <div class="stat"><b>${stats.classes}</b><span>Drug classes</span></div>
  </section>
  ${recent.length ? `<section class="section"><div class="section-head"><div><h2>Recently viewed</h2><p>Picked up from this device.</p></div></div>
    <div class="grid">${recent.slice(0, 3).map((m) => medCard(m)).join("")}</div></section>` : ""}
  <section class="section">
    <div class="section-head"><div><h2>Browse by drug class</h2><p>Start from the type of medicine you need.</p></div><a href="#/classes">All classes →</a></div>
    <div class="chips">${classes.classes.map((c) => `<a class="chip" href="#/class/${encodeURIComponent(c.name)}">${esc(c.name)} <b>${c.medicines}</b></a>`).join("")}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>Common medicines</h2><p>Frequently searched brands in this demo catalogue.</p></div><a href="#/search">View all →</a></div>
    <div class="grid" id="popularGrid">${popular.medicines.slice(0, 6).map((m) => medCard(m)).join("")}</div>
    ${popular.medicines.length > 6 ? `<button class="btn ghost-dark show-more" id="showMorePopular">Show more</button>` : ""}
  </section>
  <section class="section">
    <div class="section-head"><div><h2>Health tips</h2><p>Small habits that make medicines safer.</p></div></div>
    <div class="tips">
      <article class="card tip"><h3>Finish antibiotic courses</h3><p>Stopping early can let infection return and helps resistance grow. Take antibiotics only when prescribed.</p></article>
      <article class="card tip"><h3>Check the generic name</h3><p>Different brands can contain the same generic. Comparing generics helps you understand price differences.</p></article>
      <article class="card tip"><h3>Store medicines safely</h3><p>Keep medicines dry, away from heat and out of children's reach. Check expiry dates before use.</p></article>
    </div>
  </section>
  ${disclaimer}`;
  bindBookmarks([...popular.medicines, ...recent]);
  const moreBtn = document.getElementById("showMorePopular");
  if (moreBtn) moreBtn.onclick = () => {
    document.getElementById("popularGrid").innerHTML = popular.medicines.map((m) => medCard(m)).join("");
    bindBookmarks(popular.medicines);
    moreBtn.remove();
  };
  document.querySelectorAll("[data-pop]").forEach((b) => (b.onclick = () => (location.hash = "#/search?q=" + encodeURIComponent(b.dataset.pop))));
  const input = document.getElementById("heroInput");
  const suggest = document.getElementById("suggest");
  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      if (q.length < 2) { suggest.hidden = true; return; }
      const { suggestions } = await api("/api/search/suggest?q=" + encodeURIComponent(q));
      if (!suggestions.length) { suggest.hidden = true; return; }
      suggest.innerHTML = suggestions.map((s) =>
        `<button data-type="${esc(s.type)}" data-label="${esc(s.label)}" data-id="${esc(s.medicineId || "")}"><span>${esc(s.label)} <small>${esc(s.sub)}</small></span><small>${esc(s.type)}</small></button>`).join("");
      suggest.hidden = false;
      suggest.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        if (b.dataset.type === "Brand" && b.dataset.id) location.hash = "#/medicine/" + b.dataset.id;
        else if (b.dataset.type === "Generic") location.hash = "#/generic/" + encodeURIComponent(b.dataset.label);
        else location.hash = "#/manufacturer/" + encodeURIComponent(b.dataset.label);
      }));
    }, 180);
  });
  document.getElementById("heroSearch").onsubmit = (e) => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(input.value.trim());
  };
}

async function viewSearch(params) {
  const [stats, classes, manufacturers] = await Promise.all([api("/api/stats"), api("/api/classes"), api("/api/manufacturers")]);
  let page = 1;
  const state = { q: params.get("q") || "", form: "", manufacturer: "", drugClass: "", sort: "name" };
  app.innerHTML = `
    <h1 class="page-title">Medicines</h1>
    <p class="muted">Search and filter the demo catalogue. Prices are sample values.</p>
    <form class="toolbar" id="filters">
      <input name="q" type="search" placeholder="Brand, generic or company…" value="${esc(state.q)}" aria-label="Search">
      <select name="form" aria-label="Dosage form"><option value="">All forms</option>${stats.forms.map((f) => `<option>${esc(f)}</option>`).join("")}</select>
      <select name="manufacturer" aria-label="Manufacturer"><option value="">All manufacturers</option>${manufacturers.manufacturers.map((m) => `<option>${esc(m.name)}</option>`).join("")}</select>
      <select name="drugClass" aria-label="Drug class"><option value="">All classes</option>${classes.classes.map((c) => `<option>${esc(c.name)}</option>`).join("")}</select>
      <select name="sort" aria-label="Sort">
        <option value="name">Sort: Name</option><option value="price-asc">Price: Low to high</option>
        <option value="price-desc">Price: High to low</option><option value="popular">Popular first</option>
      </select>
      <button class="btn" type="submit">Search</button>
    </form>
    <p class="muted" id="resultCount"></p>
    <div class="grid" id="results"></div>
    <button class="btn ghost-dark show-more" id="moreBtn" hidden>Show more</button>
    ${disclaimer}`;
  const results = document.getElementById("results");
  const moreBtn = document.getElementById("moreBtn");
  let all = [];
  async function load(reset) {
    if (reset) { page = 1; all = []; }
    const qs = new URLSearchParams({ search: state.q, form: state.form, manufacturer: state.manufacturer, drugClass: state.drugClass, sort: state.sort, page, limit: 12 });
    const data = await api("/api/medicines?" + qs);
    all = all.concat(data.medicines);
    document.getElementById("resultCount").textContent = data.total + " medicine(s) found";
    results.innerHTML = all.length ? all.map((m) => medCard(m)).join("") : `<div class="card empty">No medicine matched. Try a generic name such as Paracetamol.</div>`;
    bindBookmarks(all);
    moreBtn.hidden = page >= data.pages;
  }
  document.getElementById("filters").onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    Object.assign(state, { q: d.get("q"), form: d.get("form"), manufacturer: d.get("manufacturer"), drugClass: d.get("drugClass"), sort: d.get("sort") });
    load(true);
  };
  moreBtn.onclick = () => { page++; load(false); };
  await load(true);
}

function altTable(alternatives, cheapestId) {
  return `<div class="table-wrap"><table>
    <thead><tr><th>Brand</th><th>Strength / Form</th><th>Manufacturer</th><th>Pack</th><th>Sample price</th></tr></thead>
    <tbody>${alternatives.map((m) => `<tr class="${m.id === cheapestId ? "cheapest-row" : ""}">
      <td><a href="#/medicine/${esc(m.id)}"><strong>${esc(m.brand)}</strong></a> ${m.id === cheapestId ? '<span class="badge cheapest">Lowest</span>' : ""}</td>
      <td>${esc(m.strength)} · ${esc(m.form)}</td><td>${esc(m.manufacturer)}</td><td>${esc(m.pack)}</td>
      <td><strong>${taka(m.price)}</strong></td></tr>`).join("")}</tbody></table></div>`;
}

async function viewMedicine(id) {
  const { medicine: m, alternatives, sameClass, cheapestId } = await api("/api/medicines/" + encodeURIComponent(id));
  rememberViewed(m);
  const tabs = {
    Overview: `<p>${esc(m.indication)}</p><dl class="kv">
      <dt>Generic</dt><dd><a href="#/generic/${encodeURIComponent(m.generic)}">${esc(m.generic)}</a></dd>
      <dt>Drug class</dt><dd><a href="#/class/${encodeURIComponent(m.drugClass)}">${esc(m.drugClass)}</a></dd>
      <dt>Manufacturer</dt><dd><a href="#/manufacturer/${encodeURIComponent(m.manufacturer)}">${esc(m.manufacturer)}</a></dd>
      <dt>Storage</dt><dd>${esc(m.storage)}</dd></dl>`,
    Dosage: `<h3>Adults</h3><p>${esc(m.dosageAdult)}</p><h3>Children</h3><p>${esc(m.dosageChild)}</p>
      <p class="muted">General information only. Your prescribed dose may differ.</p>`,
    "Side Effects": `<p>${esc(m.sideEffects)}</p><p class="muted">Seek urgent care for breathing difficulty, swelling of lips/tongue, severe rash or fainting after any medicine.</p>`,
    Precautions: `<p>${esc(m.precautions)}</p><h3>Pregnancy</h3><p>${esc(m.pregnancy)}</p>`,
  };
  app.innerHTML = `
    <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/search">Medicines</a> / ${esc(m.brand)}</p>
    <div class="detail-grid">
      <div>
        <article class="card">
          <div class="med-top"><div class="tile">${esc(initials(m.brand))}</div>
            <div><h1 style="margin:0">${esc(m.brand)}</h1>
            <div class="generic">${esc(m.generic)} · ${esc(m.strength)} · ${esc(m.form)}</div>
            <span class="badge">${esc(m.drugClass)}</span></div>
            <button class="bookmark ${isBookmarked(m.id) ? "active" : ""}" id="bmBtn" title="Bookmark">★</button>
          </div>
          <div class="tabs" style="margin-top:18px">${Object.keys(tabs).map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-tab="${esc(t)}">${esc(t)}</button>`).join("")}</div>
          <div id="tabBody">${tabs.Overview}</div>
        </article>
        <section class="section">
          <div class="section-head"><div><h2>Alternatives — same generic</h2><p>Other brands of ${esc(m.generic)}, lowest sample price first.</p></div>
          <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(m.generic)}">Price comparison</a></div>
          ${altTable(alternatives, cheapestId)}
        </section>
        ${sameClass.length ? `<section class="section"><div class="section-head"><div><h2>Same drug class</h2><p>${esc(m.drugClass)}</p></div></div>
          <div class="grid two">${sameClass.slice(0, 4).map((x) => medCard(x)).join("")}</div></section>` : ""}
      </div>
      <aside class="card">
        <div class="price" style="font-size:30px">${taka(m.price)}</div>
        <p class="muted" style="margin-top:2px">Sample demo price · ${esc(m.pack)}</p>
        <dl class="kv">
          <dt>Brand</dt><dd>${esc(m.brand)}</dd>
          <dt>Generic</dt><dd>${esc(m.generic)}</dd>
          <dt>Strength</dt><dd>${esc(m.strength)}</dd>
          <dt>Form</dt><dd>${esc(m.form)}</dd>
          <dt>Company</dt><dd>${esc(m.manufacturer)}</dd>
        </dl>
        <div class="card-actions">
          <a class="btn small" href="#/compare/${encodeURIComponent(m.generic)}">Compare all brands</a>
          <a class="btn small ghost-dark" href="#/generic/${encodeURIComponent(m.generic)}">Generic page</a>
        </div>
        ${disclaimer}
      </aside>
    </div>`;
  document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => {
    document.querySelectorAll("[data-tab]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById("tabBody").innerHTML = tabs[b.dataset.tab];
  }));
  document.getElementById("bmBtn").onclick = (e) => { toggleBookmark(m); e.currentTarget.classList.toggle("active", isBookmarked(m.id)); };
  bindBookmarks(sameClass);
}

async function viewGenerics() {
  const { generics } = await api("/api/generics");
  app.innerHTML = `<h1 class="page-title">Generics</h1><p class="muted">Every generic in the demo catalogue, with brand count and sample price range.</p>
    <div class="toolbar"><input id="gSearch" type="search" placeholder="Filter generics…"></div>
    <div class="grid" id="gGrid"></div>${disclaimer}`;
  const grid = document.getElementById("gGrid");
  const render = (list) => {
    grid.innerHTML = list.length ? list.map((g) => `<article class="card med-card">
      <h3><a href="#/generic/${encodeURIComponent(g.name)}">${esc(g.name)}</a></h3>
      <span class="badge">${esc(g.drugClass)}</span>
      <p class="generic">${esc(g.indication)}</p>
      <div class="generic">${g.brands} brand(s) · ${g.forms.join(", ")}</div>
      <div class="price">${taka(g.priceMin)} – ${taka(g.priceMax)} <small>sample range</small></div>
      <div class="card-actions"><a class="btn small" href="#/generic/${encodeURIComponent(g.name)}">View brands</a>
      <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(g.name)}">Compare</a></div></article>`).join("")
      : `<div class="card empty">No generic matched.</div>`;
  };
  render(generics);
  document.getElementById("gSearch").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    render(generics.filter((g) => g.name.toLowerCase().includes(q) || g.drugClass.toLowerCase().includes(q)));
  });
}

async function viewGeneric(name) {
  const g = await api("/api/generics/" + encodeURIComponent(name));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">Home</a> / <a href="#/generics">Generics</a> / ${esc(g.generic)}</p>
    <h1 class="page-title">${esc(g.generic)}</h1>
    <p><span class="badge">${esc(g.drugClass)}</span></p>
    <article class="card"><p>${esc(g.indication)}</p>
      <h3>Dosage</h3><p><strong>Adults:</strong> ${esc(g.dosageAdult)}</p><p><strong>Children:</strong> ${esc(g.dosageChild)}</p>
      <h3>Side effects</h3><p>${esc(g.sideEffects)}</p>
      <h3>Precautions</h3><p>${esc(g.precautions)}</p>
      <h3>Pregnancy</h3><p>${esc(g.pregnancy)}</p>
      <p class="muted">Sample price range: ${taka(g.priceMin)} – ${taka(g.priceMax)}</p></article>
    <section class="section"><div class="section-head"><div><h2>Brands of ${esc(g.generic)}</h2><p>Lowest sample price first.</p></div>
      <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(g.generic)}">Price comparison</a></div>
      ${altTable(g.medicines, g.cheapestId)}</section>${disclaimer}`;
}

async function viewCompare(generic) {
  const data = await api("/api/compare/" + encodeURIComponent(generic));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">Home</a> / <a href="#/generics">Generics</a> / Compare</p>
    <h1 class="page-title">Price comparison — ${esc(data.generic)}</h1>
    <p class="muted">Same generic, different brands. Sample demo prices only; pack sizes may differ, so compare carefully.</p>
    ${altTable(data.comparison, data.cheapestId)}
    <div class="grid" style="margin-top:18px">${data.comparison.map((m) => medCard(m, data.cheapestId)).join("")}</div>
    ${disclaimer}`;
  bindBookmarks(data.comparison);
}

async function viewManufacturers() {
  const { manufacturers } = await api("/api/manufacturers");
  app.innerHTML = `<h1 class="page-title">Manufacturers</h1><p class="muted">Pharmaceutical companies represented in this demo catalogue.</p>
    <div class="grid">${manufacturers.map((m) => `<article class="card med-card">
      <div class="med-top"><div class="tile">${esc(initials(m.name))}</div>
      <div><h3><a href="#/manufacturer/${encodeURIComponent(m.name)}">${esc(m.name)}</a></h3>
      <div class="generic">${m.medicines} medicine(s) · ${m.generics} generic(s)</div></div></div>
      <div class="chips">${m.classes.slice(0, 4).map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
      <div class="card-actions"><a class="btn small" href="#/manufacturer/${encodeURIComponent(m.name)}">View medicines</a></div>
    </article>`).join("")}</div>${disclaimer}`;
}

async function viewManufacturer(name) {
  const data = await api("/api/manufacturers/" + encodeURIComponent(name));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">Home</a> / <a href="#/manufacturers">Manufacturers</a> / ${esc(data.manufacturer)}</p>
    <h1 class="page-title">${esc(data.manufacturer)}</h1>
    <p class="muted">${data.total} medicine(s) in the demo catalogue.</p>
    <div class="grid">${data.medicines.map((m) => medCard(m)).join("")}</div>${disclaimer}`;
  bindBookmarks(data.medicines);
}

async function viewClasses() {
  const { classes } = await api("/api/classes");
  app.innerHTML = `<h1 class="page-title">Drug Classes</h1><p class="muted">Medicines grouped by how they are used.</p>
    <div class="grid">${classes.map((c) => `<article class="card med-card">
      <h3><a href="#/class/${encodeURIComponent(c.name)}">${esc(c.name)}</a></h3>
      <p class="generic">${esc(c.description)}</p>
      <div class="generic">${c.medicines} medicine(s) · ${c.generics} generic(s)</div>
      <div class="card-actions"><a class="btn small" href="#/class/${encodeURIComponent(c.name)}">Browse</a></div>
    </article>`).join("")}</div>${disclaimer}`;
}

async function viewClass(name) {
  const data = await api("/api/classes/" + encodeURIComponent(name));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">Home</a> / <a href="#/classes">Drug Classes</a> / ${esc(data.drugClass)}</p>
    <h1 class="page-title">${esc(data.drugClass)}</h1><p class="muted">${esc(data.description)}</p>
    <p class="muted">${data.total} medicine(s)</p>
    <div class="grid">${data.medicines.map((m) => medCard(m)).join("")}</div>${disclaimer}`;
  bindBookmarks(data.medicines);
}

function viewFavorites() {
  const list = bookmarks();
  const recent = store.get("medsheba-recent", []);
  app.innerHTML = `<h1 class="page-title">Bookmarks</h1>
    <p class="muted">Saved on this device only.</p>
    ${list.length ? `<div class="grid">${list.map((m) => medCard(m)).join("")}</div>` : `<div class="card empty">No bookmarks yet. Tap the star on any medicine.</div>`}
    ${recent.length ? `<section class="section"><div class="section-head"><div><h2>Recently viewed</h2></div></div>
      <div class="grid">${recent.map((m) => medCard(m)).join("")}</div></section>` : ""}
    ${disclaimer}`;
  bindBookmarks([...list, ...recent]);
}

function viewAbout() {
  app.innerHTML = `<h1 class="page-title">About MedSheba</h1>
  <article class="card">
    <p>MedSheba is a Bangladesh medicine-guide demo built for Solaiman Sawon's portfolio. It shows how a medicine information service can be organised: search by brand, generic or manufacturer, browse drug classes, view dosage and safety information, and compare sample prices of the same generic.</p>
    <p>All descriptions were written for this demo. Brand, generic and company names are factual identifiers; prices are sample values and the catalogue is not complete.</p>
    <h3>Demo admin</h3>
    <p>Login at <a href="#/admin">Admin</a> with <strong>admin@medsheba.app</strong> / <strong>Admin@123</strong> to add, edit or delete demo medicines. Data resets when the server restarts.</p>
  </article>${disclaimer}`;
}

function viewAdmin() {
  const token = sessionStorage.getItem("medsheba-token");
  if (!token) {
    app.innerHTML = `<h1 class="page-title">Admin login</h1>
    <article class="card" style="max-width:460px">
      <form class="form" id="loginForm">
        <label>Email<input name="email" type="email" value="admin@medsheba.app" required></label>
        <label>Password<input name="password" type="password" value="Admin@123" required></label>
        <button class="btn" type="submit">Sign in</button>
        <p class="muted">Demo login is pre-filled. Public browsing needs no login.</p>
      </form>
    </article>`;
    document.getElementById("loginForm").onsubmit = async (e) => {
      e.preventDefault();
      const d = new FormData(e.target);
      try {
        const data = await api("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: d.get("email"), password: d.get("password") }) });
        sessionStorage.setItem("medsheba-token", data.token);
        toast("Signed in as admin");
        viewAdmin();
      } catch (err) { toast(err.message); }
    };
    return;
  }
  const auth = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  app.innerHTML = `<h1 class="page-title">Admin — medicines</h1>
    <p class="muted">Add or edit demo medicines. Changes reset on server restart.</p>
    <div class="detail-grid">
      <article class="card">
        <h2 style="margin-top:0" id="formTitle">Add medicine</h2>
        <form class="form" id="medForm">
          <input type="hidden" name="id">
          <div class="form-grid">
            <label>Brand<input name="brand" required></label>
            <label>Generic<input name="generic" required></label>
            <label>Strength<input name="strength" placeholder="500 mg"></label>
            <label>Form<select name="form"><option>Tablet</option><option>Capsule</option><option>Syrup</option><option>Injection</option><option>Cream</option><option>Inhaler</option><option>Powder</option></select></label>
            <label>Manufacturer<input name="manufacturer" required></label>
            <label>Pack<input name="pack" placeholder="10 x 10 tablets"></label>
            <label>Sample price (BDT)<input name="price" type="number" min="0" value="100"></label>
            <label>Drug class<input name="drugClass" placeholder="Analgesic & Antipyretic"></label>
          </div>
          <label>Indication<textarea name="indication" rows="2"></textarea></label>
          <label>Adult dosage<textarea name="dosageAdult" rows="2"></textarea></label>
          <label>Child dosage<textarea name="dosageChild" rows="2"></textarea></label>
          <label>Side effects<textarea name="sideEffects" rows="2"></textarea></label>
          <label>Precautions<textarea name="precautions" rows="2"></textarea></label>
          <label>Pregnancy<textarea name="pregnancy" rows="2"></textarea></label>
          <label>Storage<input name="storage"></label>
          <div class="card-actions">
            <button class="btn" type="submit">Save medicine</button>
            <button class="btn ghost-dark" type="button" id="clearBtn">Clear</button>
            <button class="btn ghost-dark" type="button" id="resetBtn">Reset demo data</button>
            <button class="btn danger" type="button" id="logoutBtn">Sign out</button>
          </div>
        </form>
      </article>
      <article class="card">
        <h2 style="margin-top:0">Catalogue</h2>
        <div class="toolbar" style="margin:0 0 12px"><input id="adminSearch" type="search" placeholder="Filter…"></div>
        <div id="adminList" class="muted">Loading…</div>
        <h3>Audit log</h3><div id="auditList" class="muted">No changes yet.</div>
      </article>
    </div>`;
  let meds = [];
  async function loadList() {
    const data = await api("/api/medicines?limit=60&sort=name");
    meds = data.medicines;
    renderList("");
    const audit = await api("/api/admin/audit", { headers: auth }).catch(() => ({ audit: [] }));
    document.getElementById("auditList").innerHTML = audit.audit.length
      ? audit.audit.slice(0, 8).map((a) => `<div>${esc(a.action)} — ${esc(a.detail)} <small>(${esc(a.by)})</small></div>`).join("")
      : "No changes yet.";
  }
  function renderList(q) {
    const list = meds.filter((m) => (m.brand + m.generic + m.manufacturer).toLowerCase().includes(q.toLowerCase()));
    document.getElementById("adminList").innerHTML = list.slice(0, 30).map((m) =>
      `<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
        <span><strong>${esc(m.brand)}</strong> <small>${esc(m.generic)} · ${taka(m.price)}</small></span>
        <span><button class="btn small ghost-dark" data-edit="${esc(m.id)}">Edit</button>
        <button class="btn small danger" data-del="${esc(m.id)}">Delete</button></span></div>`).join("") || "No medicines.";
    document.querySelectorAll("[data-edit]").forEach((b) => (b.onclick = () => {
      const m = meds.find((x) => x.id === b.dataset.edit);
      const form = document.getElementById("medForm");
      Object.keys(m).forEach((k) => { if (form.elements[k]) form.elements[k].value = m[k]; });
      document.getElementById("formTitle").textContent = "Edit — " + m.brand;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async () => {
      if (!confirm("Delete this demo medicine?")) return;
      await api("/api/medicines/" + b.dataset.del, { method: "DELETE", headers: auth });
      toast("Deleted"); loadList();
    }));
  }
  document.getElementById("adminSearch").addEventListener("input", (e) => renderList(e.target.value));
  document.getElementById("medForm").onsubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target).entries());
    const id = d.id; delete d.id;
    try {
      if (id) await api("/api/medicines/" + id, { method: "PUT", headers: auth, body: JSON.stringify(d) });
      else await api("/api/medicines", { method: "POST", headers: auth, body: JSON.stringify(d) });
      toast("Medicine saved");
      e.target.reset();
      document.getElementById("formTitle").textContent = "Add medicine";
      loadList();
    } catch (err) { toast(err.message); }
  };
  document.getElementById("clearBtn").onclick = () => { document.getElementById("medForm").reset(); document.getElementById("formTitle").textContent = "Add medicine"; };
  document.getElementById("resetBtn").onclick = async () => { await api("/api/admin/reset", { method: "POST", headers: auth }); toast("Demo data reset"); loadList(); };
  document.getElementById("logoutBtn").onclick = () => { sessionStorage.removeItem("medsheba-token"); viewAdmin(); };
  loadList();
}

async function router() {
  const hash = location.hash.slice(1) || "/";
  const [pathPart, queryPart] = hash.split("?");
  const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
  const params = new URLSearchParams(queryPart || "");
  window.scrollTo(0, 0);
  try {
    if (!parts.length) return await viewHome();
    if (parts[0] === "search") return await viewSearch(params);
    if (parts[0] === "medicine") return await viewMedicine(parts[1]);
    if (parts[0] === "generics") return await viewGenerics();
    if (parts[0] === "generic") return await viewGeneric(parts.slice(1).join("/"));
    if (parts[0] === "compare") return await viewCompare(parts.slice(1).join("/"));
    if (parts[0] === "manufacturers") return await viewManufacturers();
    if (parts[0] === "manufacturer") return await viewManufacturer(parts.slice(1).join("/"));
    if (parts[0] === "classes") return await viewClasses();
    if (parts[0] === "class") return await viewClass(parts.slice(1).join("/"));
    if (parts[0] === "favorites") return viewFavorites();
    if (parts[0] === "about") return viewAbout();
    if (parts[0] === "admin") return viewAdmin();
    app.innerHTML = `<div class="card empty" style="margin-top:30px">Page not found. <a href="#/">Go home</a></div>`;
  } catch (err) {
    app.innerHTML = `<div class="card empty" style="margin-top:30px">${esc(err.message)}. <a href="#/">Go home</a></div>`;
  }
}

const savedTheme = localStorage.getItem("medsheba-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
document.getElementById("themeBtn").onclick = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("medsheba-theme", next);
};
window.addEventListener("hashchange", router);
router();
