const app = document.getElementById("app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const taka = (n) => "৳" + Number(n).toLocaleString("en-IN");
const initials = (s) => String(s || "?").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const hasPrice = (v) => v !== null && v !== undefined && v !== "" && Number.isFinite(Number(v)) && Number(v) > 0;

/* ---------- i18n ---------- */
const I18N = {
  en: {
    brandTagline: "Bangladesh medicine guide", navHome: "Home", navMedicines: "Medicines",
    navGenerics: "Generics", navManufacturers: "Manufacturers", navClasses: "Drug Classes",
    navBookmarks: "Bookmarks", navAbout: "About", navAdmin: "Admin", loading: "Loading MedSheba…",
    footerTagline: "Bangladesh medicine guide — a portfolio demo by Solaiman Sawon.",
    footerExplore: "Explore", footerAllMedicines: "All medicines", disclaimerTitle: "Disclaimer",
    disclaimerText: "Demo portfolio project with sample data and sample prices. This is not medical advice and does not replace a doctor or pharmacist. Always consult a qualified healthcare professional before taking any medicine.",
    demoNoticeTitle: "Demo notice:",
    demoNotice: "Sample data and sample prices for a portfolio project. Not medical advice — consult a doctor or pharmacist before taking any medicine.",
    heroTitle: "Find medicine information, simply.",
    heroText: "Search by brand, generic or manufacturer. Compare sample prices of the same generic and browse drug classes — made for Bangladesh.",
    searchPlaceholder: "Search brand, generic or company… e.g. Napa, Paracetamol, Square",
    search: "Search", popular: "Popular:", statMedicines: "Medicines", statGenerics: "Generics",
    statManufacturers: "Manufacturers", statClasses: "Drug classes",
    recentlyViewed: "Recently viewed", recentSub: "Picked up from this device.",
    browseClass: "Browse by drug class", browseClassSub: "Start from the type of medicine you need.",
    allClasses: "All classes →", commonMedicines: "Common medicines",
    commonSub: "Frequently searched brands in this demo catalogue.", viewAll: "View all →",
    showMore: "Show more", healthTips: "Health tips", healthTipsSub: "Small habits that make medicines safer.",
    tip1Title: "Finish antibiotic courses",
    tip1: "Stopping early can let infection return and helps resistance grow. Take antibiotics only when prescribed.",
    tip2Title: "Check the generic name",
    tip2: "Different brands can contain the same generic. Comparing generics helps you understand price differences.",
    tip3Title: "Store medicines safely",
    tip3: "Keep medicines dry, away from heat and out of children's reach. Check expiry dates before use.",
    genericLabel: "Generic", manufacturerLabel: "Manufacturer", companyLabel: "Company",
    priceLabel: "Price", samplePrice: "sample price", lowestSample: "Lowest sample price", lowest: "Lowest",
    details: "Details", comparePrices: "Compare prices", bookmark: "Bookmark",
    bookmarked: "Bookmarked", bookmarkRemoved: "Bookmark removed",
    medicinesTitle: "Medicines", medicinesSub: "Search and filter the catalogue. Prices are sample values.",
    filterPlaceholder: "Brand, generic or company…", allForms: "All forms",
    allManufacturers: "All manufacturers", allClassesOpt: "All classes",
    sortName: "Sort: Name", sortPriceAsc: "Price: Low to high", sortPriceDesc: "Price: High to low",
    sortPopular: "Popular first", foundCount: "{n} medicine(s) found",
    noMatch: "No medicine matched. Try a generic name such as Paracetamol.",
    typeBrand: "Brand", typeGeneric: "Generic", typeManufacturer: "Manufacturer",
    brandCol: "Brand", strengthFormCol: "Strength / Form", manufacturerCol: "Manufacturer",
    packCol: "Pack", samplePriceCol: "Sample price", unitPrice: "Unit Price", stripPrice: "Strip Price",
    packPrice: "Pack Price", currentBrand: "Current",
    alternateBrands: "Alternate Brands", alternativesTitle: "Alternatives — same generic",
    alternativesSub: "Other brands of {generic}, lowest sample price first.",
    priceComparison: "Price comparison", sameClass: "Same drug class",
    indications: "Indications", pharmacology: "Pharmacology", dosageAdmin: "Dosage & Administration",
    adultDose: "Adult dose", childDose: "Child dose", interaction: "Interaction",
    contraindications: "Contraindications", sideEffects: "Side Effects",
    pregnancyLactation: "Pregnancy & Lactation", precautionsWarnings: "Precautions & Warnings",
    storage: "Storage", dosageNote: "General information only. Your prescribed dose may differ.",
    sideEffectNote: "Seek urgent care for breathing difficulty, swelling of lips/tongue, severe rash or fainting after any medicine.",
    sampleDemoPrice: "Sample demo price", strengthLabel: "Strength", formLabel: "Form",
    drugClassLabel: "Drug class", compareAllBrands: "Compare all brands", genericPage: "Generic page",
    backToMedicine: "← Back to {brand}",
    alternatesTitle: "Alternate Brands — {generic}",
    alternatesSub: "All brands of {generic}. The cheapest sample price is highlighted; pack sizes may differ, so compare unit prices carefully.",
    alternatesFor: "Showing alternates for {brand} ({strength} · {form})",
    sameStrengthForm: "Same strength & form", otherStrengthForm: "Other strengths / forms",
    sortByPrice: "Sort by price", sortByName: "Sort by name",
    filterAlternates: "Filter by brand or manufacturer…",
    noAlternates: "No alternate brand matched your filter.",
    alternatesCount: "{n} brand(s) of this generic",
    genericsTitle: "Generics", genericsSub: "Every generic in the catalogue, with brand count and sample price range.",
    filterGenerics: "Filter generics…", brandsCount: "{n} brand(s)", sampleRange: "sample range",
    viewBrands: "View brands", compare: "Compare", noGenericMatch: "No generic matched.",
    dosage: "Dosage", adults: "Adults", children: "Children", precautions: "Precautions",
    pregnancy: "Pregnancy", sampleRangeLine: "Sample price range:",
    brandsOf: "Brands of {generic}", lowestFirst: "Lowest sample price first.",
    compareTitle: "Price comparison — {generic}",
    compareSub: "Same generic, different brands. Sample demo prices only; pack sizes may differ, so compare carefully.",
    manufacturersTitle: "Manufacturers", manufacturersSub: "Pharmaceutical companies represented in this catalogue.",
    medicinesCount: "{n} medicine(s)", genericsCount: "{n} generic(s)",
    viewMedicines: "View medicines", inCatalogue: "{n} medicine(s) in the catalogue.",
    classesTitle: "Drug Classes", classesSub: "Medicines grouped by how they are used.", browse: "Browse",
    bookmarksTitle: "Bookmarks", bookmarksSub: "Saved on this device only.",
    noBookmarks: "No bookmarks yet. Tap the star on any medicine.",
    aboutTitle: "About MedSheba",
    aboutP1: "MedSheba is a Bangladesh medicine-guide demo built for Solaiman Sawon's portfolio. It shows how a medicine information service can be organised: search by brand, generic or manufacturer, browse drug classes, view dosage and safety information, and compare sample prices of the same generic.",
    aboutCount: "The catalogue currently lists {n} medicines across generics, manufacturers and drug classes, and it can grow as more catalogue data is added.",
    aboutP2: "All descriptions were written for this demo. Brand, generic and company names are factual identifiers; prices are sample values and the catalogue is not complete.",
    aboutAdminTitle: "Demo admin",
    aboutAdmin: "Login at Admin with admin@medsheba.app / Admin@123 to add, edit or delete demo medicines. When a database is connected, admin changes are saved to the database; otherwise they apply to the running demo catalogue.",
    dataSourcesTitle: "Data Sources",
    dsSeedTitle: "Current demo catalogue",
    dsSeed: "The current demo seed contains original, own-word summaries of public pharmacology facts, factual brand, generic and company identifiers, and sample demo prices. Nothing has been copied or scraped from MedEx or any other copyrighted website.",
    dsBulkTitle: "Bulk catalogue source (imported)",
    dsBulk: "The large brand catalogue on this site is imported from BDMedData (CC0) via the enriched Hugging Face dataset, derived from the DGDA public registry. Attribution: BDMedData / DGDA public registry, CC0. Listed prices come from the source dataset and should be verified with a pharmacy.",
    dsMonoTitle: "Monograph enrichment sources",
    dsMono: "Medicine monograph details can be enriched from free public sources such as openFDA (public domain) and DailyMed / RxNorm from the U.S. National Library of Medicine (NLM), which are free to use.",
    dsDisclaimer: "Whatever the source, this site is a demo with sample prices and is not medical advice. Always verify medicine information with a doctor or pharmacist before use.",
    adminLoginTitle: "Admin login", email: "Email", password: "Password", signIn: "Sign in",
    loginNote: "Demo login is pre-filled. Public browsing needs no login.", signedIn: "Signed in as admin",
    adminTitle: "Admin — medicines",
    adminSub: "Add or edit catalogue medicines. When a database is connected, changes are saved to the database.",
    addMedicine: "Add medicine", editMedicine: "Edit — {brand}",
    fBrand: "Brand", fGeneric: "Generic", fStrength: "Strength", fForm: "Form",
    fManufacturer: "Manufacturer", fPack: "Pack", fPackSize: "Pack size",
    fPrice: "Sample price (BDT)", fUnitPrice: "Unit price (BDT)", fStripPrice: "Strip price (BDT)",
    fDrugClass: "Drug class", fIndication: "Indication", fAdultDosage: "Adult dosage",
    fChildDosage: "Child dosage", fSideEffects: "Side effects", fPrecautions: "Precautions",
    fPregnancy: "Pregnancy", fStorage: "Storage",
    saveMedicine: "Save medicine", clear: "Clear", resetData: "Reset catalogue data", signOut: "Sign out",
    catalogue: "Catalogue", filter: "Filter…", loadingDots: "Loading…", auditLog: "Audit log",
    noChanges: "No changes yet.", edit: "Edit", delete: "Delete", noMedicines: "No medicines.",
    deleteConfirm: "Delete this demo medicine?", deleted: "Deleted", saved: "Medicine saved",
    dataReset: "Catalogue data reset", pageNotFound: "Page not found.", goHome: "Go home",
    requestFailed: "Request failed",
    referencesTitle: "References",
    referencesSub: "Where the catalogue and monograph information comes from, and what may be taken from each source.",
    refProvides: "What it provides", refLicense: "License", refVisit: "Visit source",
    footerRefLine: "Data sources and licenses:",
    detailSourceNote: "Information summarized for demo; verify with a doctor/pharmacist.",
    seeReferences: "See References",
    refNoteTitle: "About the current demo content",
    refNote: "Current demo monographs are original summaries of public pharmacology facts with sample prices. Nothing has been copied from MedEx or any commercial website.",
    refDgdaWhat: "Official Bangladesh drug registry — brand, generic and company registration facts.",
    refDgdaLic: "Official public registry",
    refBdmedWhat: "Open catalogue dataset derived from the DGDA public registry; the brand/generic/company catalogue on this site is imported from it.",
    refBdmedLic: "CC0 (public domain dedication); attribution appreciated",
    refHfWhat: "Enriched DGDA-derived medicine dataset actually imported into this site\u2019s catalog (brand, generic, strength, form, manufacturer, listed price).",
    refHfLic: "CC0 (public domain dedication); attribution appreciated",
    refFdaWhat: "U.S. FDA drug label, adverse event and related data, used only as a free source for monograph enrichment.",
    refFdaLic: "Public domain",
    refDailyWhat: "Official U.S. drug labels (NLM), a free source for monograph enrichment such as dosage and warnings.",
    refDailyLic: "Free to use (NLM)",
    refRxWhat: "Normalized drug names and identifiers (NLM), for matching generics and brands consistently.",
    refRxLic: "Free to use (NLM)",
    navJobs: "Jobs", navArticles: "Articles", navVideos: "Videos", navHealthDays: "Health Days",
    newBrands: "Newly Launched Brands", newBrandsSub: "Recently added brands in this catalogue.",
    pharmaJobs: "Health & Pharma Jobs", pharmaJobsSub: "Demo job listings from pharmaceutical companies.",
    featuredVideos: "Featured Videos", featuredVideosSub: "Short health-awareness topics to watch and learn.",
    featuredArticles: "Featured News & Articles", featuredArticlesSub: "Original health articles written for MedSheba.",
    healthDays: "International Health Days", healthDaysSub: "WHO observance days through the year.",
    viewMore: "View more", deadline: "Deadline", location: "Location", jobType: "Type",
    jobsTitle: "Health & Pharma Jobs", jobsSub: "Demo listings — companies are real, posts are fictional samples for this portfolio project.",
    filterJobs: "Search role or company…", allCompanies: "All companies", allTypes: "All types",
    noJobs: "No job matched your filter.", jobDetails: "Details", applyDemo: "How to apply (demo)",
    applyNote: "This is a demo listing for a portfolio project, so there is no real application. In a live service, this button would open the company application page.",
    requirements: "Requirements", aboutRole: "About the role", backToJobs: "← Back to jobs",
    videosTitle: "Featured Videos", videosSub: "Health-awareness topics. Videos open as a YouTube search in a new tab.",
    watchVideo: "Watch", watchOnYoutube: "Watch on YouTube ↗", close: "Close",
    videoNote: "MedSheba does not host these videos; the button opens a YouTube search for the topic.",
    articlesTitle: "News & Articles", articlesSub: "Original health writing for MedSheba readers.",
    allCategories: "All categories", readArticle: "Read article", minRead: "{n} min read",
    backToArticles: "← Back to articles", noArticles: "No article matched.",
    healthDaysTitle: "International Health Days", healthDaysSub2: "Upcoming observance days, soonest first.",
    nextHealthDay: "Next health day", inDays: "in {n} day(s)", today: "Today",
    allMonths: "All months", launched: "Launched",
    sortNewest: "Newest first", navMore: "More", catalogBadge: "BDMedData catalog", listedPrice: "listed price", priceNotListed: "Price not listed", catalogSourceNote: "Catalog data imported from BDMedData (CC0), derived from the DGDA public registry. Listed price from the source dataset where available — verify with a pharmacy before buying.", catalogMonograph: "Generic monograph", menuLabel: "Menu",
  },
  bn: {
    brandTagline: "বাংলাদেশের ওষুধ নির্দেশিকা", navHome: "হোম", navMedicines: "ওষুধ",
    navGenerics: "জেনেরিক", navManufacturers: "প্রস্তুতকারক", navClasses: "ওষুধের শ্রেণি",
    navBookmarks: "বুকমার্ক", navAbout: "সম্পর্কে", navAdmin: "অ্যাডমিন", loading: "মেডসেবা লোড হচ্ছে…",
    footerTagline: "বাংলাদেশের ওষুধ নির্দেশিকা — সোলাইমান সাওনের পোর্টফোলিও ডেমো।",
    footerExplore: "ঘুরে দেখুন", footerAllMedicines: "সব ওষুধ", disclaimerTitle: "দাবিত্যাগ",
    disclaimerText: "নমুনা তথ্য ও নমুনা দামসহ পোর্টফোলিও ডেমো প্রকল্প। এটি চিকিৎসা পরামর্শ নয় এবং চিকিৎসক বা ফার্মাসিস্টের বিকল্প নয়। যেকোনো ওষুধ খাওয়ার আগে অবশ্যই যোগ্য স্বাস্থ্যসেবা পেশাদারের পরামর্শ নিন।",
    demoNoticeTitle: "ডেমো নোটিশ:",
    demoNotice: "পোর্টফোলিও প্রকল্পের জন্য নমুনা তথ্য ও নমুনা দাম। এটি চিকিৎসা পরামর্শ নয় — যেকোনো ওষুধ খাওয়ার আগে চিকিৎসক বা ফার্মাসিস্টের পরামর্শ নিন।",
    heroTitle: "সহজে ওষুধের তথ্য খুঁজুন।",
    heroText: "ব্র্যান্ড, জেনেরিক বা প্রস্তুতকারক দিয়ে খুঁজুন। একই জেনেরিকের নমুনা দাম তুলনা করুন এবং ওষুধের শ্রেণি ঘুরে দেখুন — বাংলাদেশের জন্য তৈরি।",
    searchPlaceholder: "ব্র্যান্ড, জেনেরিক বা কোম্পানি খুঁজুন… যেমন Napa, Paracetamol, Square",
    search: "খুঁজুন", popular: "জনপ্রিয়:", statMedicines: "ওষুধ", statGenerics: "জেনেরিক",
    statManufacturers: "প্রস্তুতকারক", statClasses: "ওষুধের শ্রেণি",
    recentlyViewed: "সম্প্রতি দেখা", recentSub: "এই ডিভাইস থেকে নেওয়া।",
    browseClass: "ওষুধের শ্রেণি অনুযায়ী দেখুন", browseClassSub: "আপনার প্রয়োজনীয় ওষুধের ধরন থেকে শুরু করুন।",
    allClasses: "সব শ্রেণি →", commonMedicines: "সাধারণ ওষুধ",
    commonSub: "এই ডেমো ক্যাটালগে বেশি খোঁজা ব্র্যান্ড।", viewAll: "সব দেখুন →",
    showMore: "আরও দেখুন", healthTips: "স্বাস্থ্য টিপস", healthTipsSub: "ছোট অভ্যাস ওষুধ ব্যবহারকে নিরাপদ করে।",
    tip1Title: "অ্যান্টিবায়োটিকের কোর্স শেষ করুন",
    tip1: "মাঝপথে বন্ধ করলে সংক্রমণ ফিরতে পারে এবং প্রতিরোধ ক্ষমতা বাড়তে পারে। অ্যান্টিবায়োটিক শুধু চিকিৎসকের পরামর্শে খান।",
    tip2Title: "জেনেরিক নাম দেখুন",
    tip2: "ভিন্ন ব্র্যান্ডে একই জেনেরিক থাকতে পারে। জেনেরিক তুলনা করলে দামের পার্থক্য বুঝতে সুবিধা হয়।",
    tip3Title: "ওষুধ নিরাপদে রাখুন",
    tip3: "ওষুধ শুকনো জায়গায়, তাপ থেকে দূরে ও শিশুদের নাগালের বাইরে রাখুন। ব্যবহারের আগে মেয়াদ দেখুন।",
    genericLabel: "জেনেরিক", manufacturerLabel: "প্রস্তুতকারক", companyLabel: "কোম্পানি",
    priceLabel: "দাম", samplePrice: "নমুনা দাম", lowestSample: "সর্বনিম্ন নমুনা দাম", lowest: "সর্বনিম্ন",
    details: "বিস্তারিত", comparePrices: "দাম তুলনা", bookmark: "বুকমার্ক",
    bookmarked: "বুকমার্ক করা হয়েছে", bookmarkRemoved: "বুকমার্ক সরানো হয়েছে",
    medicinesTitle: "ওষুধ", medicinesSub: "ক্যাটালগে খুঁজুন ও ছাঁকনি দিন। দামগুলো নমুনা মান।",
    filterPlaceholder: "ব্র্যান্ড, জেনেরিক বা কোম্পানি…", allForms: "সব ধরন",
    allManufacturers: "সব প্রস্তুতকারক", allClassesOpt: "সব শ্রেণি",
    sortName: "সাজান: নাম", sortPriceAsc: "দাম: কম থেকে বেশি", sortPriceDesc: "দাম: বেশি থেকে কম",
    sortPopular: "জনপ্রিয় আগে", foundCount: "{n}টি ওষুধ পাওয়া গেছে",
    noMatch: "কোনো ওষুধ মেলেনি। Paracetamol-এর মতো জেনেরিক নাম দিয়ে চেষ্টা করুন।",
    typeBrand: "ব্র্যান্ড", typeGeneric: "জেনেরিক", typeManufacturer: "প্রস্তুতকারক",
    brandCol: "ব্র্যান্ড", strengthFormCol: "মাত্রা / ধরন", manufacturerCol: "প্রস্তুতকারক",
    packCol: "প্যাক", samplePriceCol: "নমুনা দাম", unitPrice: "একক দাম", stripPrice: "স্ট্রিপের দাম",
    packPrice: "প্যাকের দাম", currentBrand: "বর্তমান",
    alternateBrands: "বিকল্প ব্র্যান্ড", alternativesTitle: "বিকল্প — একই জেনেরিক",
    alternativesSub: "{generic}-এর অন্য ব্র্যান্ড, সর্বনিম্ন নমুনা দাম আগে।",
    priceComparison: "দামের তুলনা", sameClass: "একই ওষুধের শ্রেণি",
    indications: "নির্দেশনা (কী কাজে লাগে)", pharmacology: "ফার্মাকোলজি (কার্যপ্রণালী)",
    dosageAdmin: "মাত্রা ও সেবনবিধি", adultDose: "প্রাপ্তবয়স্কদের মাত্রা", childDose: "শিশুদের মাত্রা",
    interaction: "অন্য ওষুধের সঙ্গে প্রতিক্রিয়া", contraindications: "বিপরীত নির্দেশনা",
    sideEffects: "পার্শ্বপ্রতিক্রিয়া", pregnancyLactation: "গর্ভাবস্থা ও স্তন্যদান",
    precautionsWarnings: "সতর্কতা ও সাবধানতা", storage: "সংরক্ষণ",
    dosageNote: "শুধু সাধারণ তথ্য। আপনার নির্ধারিত মাত্রা ভিন্ন হতে পারে।",
    sideEffectNote: "যেকোনো ওষুধের পর শ্বাসকষ্ট, ঠোঁট/জিভ ফুলে যাওয়া, তীব্র র‍্যাশ বা অজ্ঞান হয়ে গেলে জরুরি চিকিৎসা নিন।",
    sampleDemoPrice: "নমুনা ডেমো দাম", strengthLabel: "মাত্রা", formLabel: "ধরন",
    drugClassLabel: "ওষুধের শ্রেণি", compareAllBrands: "সব ব্র্যান্ডের তুলনা", genericPage: "জেনেরিক পেজ",
    backToMedicine: "← {brand}-এ ফিরুন",
    alternatesTitle: "বিকল্প ব্র্যান্ড — {generic}",
    alternatesSub: "{generic}-এর সব ব্র্যান্ড। সর্বনিম্ন নমুনা দাম চিহ্নিত করা আছে; প্যাকের আকার ভিন্ন হতে পারে, তাই একক দাম দেখে তুলনা করুন।",
    alternatesFor: "{brand} ({strength} · {form})-এর বিকল্প দেখানো হচ্ছে",
    sameStrengthForm: "একই মাত্রা ও ধরন", otherStrengthForm: "অন্য মাত্রা / ধরন",
    sortByPrice: "দাম অনুযায়ী সাজান", sortByName: "নাম অনুযায়ী সাজান",
    filterAlternates: "ব্র্যান্ড বা প্রস্তুতকারক দিয়ে ছাঁকুন…",
    noAlternates: "আপনার ছাঁকনিতে কোনো বিকল্প ব্র্যান্ড মেলেনি।",
    alternatesCount: "এই জেনেরিকের {n}টি ব্র্যান্ড",
    genericsTitle: "জেনেরিক", genericsSub: "ক্যাটালগের সব জেনেরিক, ব্র্যান্ডের সংখ্যা ও নমুনা দামের পরিসরসহ।",
    filterGenerics: "জেনেরিক ছাঁকুন…", brandsCount: "{n}টি ব্র্যান্ড", sampleRange: "নমুনা পরিসর",
    viewBrands: "ব্র্যান্ড দেখুন", compare: "তুলনা", noGenericMatch: "কোনো জেনেরিক মেলেনি।",
    dosage: "মাত্রা", adults: "প্রাপ্তবয়স্ক", children: "শিশু", precautions: "সতর্কতা",
    pregnancy: "গর্ভাবস্থা", sampleRangeLine: "নমুনা দামের পরিসর:",
    brandsOf: "{generic}-এর ব্র্যান্ড", lowestFirst: "সর্বনিম্ন নমুনা দাম আগে।",
    compareTitle: "দামের তুলনা — {generic}",
    compareSub: "একই জেনেরিক, ভিন্ন ব্র্যান্ড। শুধু নমুনা ডেমো দাম; প্যাকের আকার ভিন্ন হতে পারে, তাই সাবধানে তুলনা করুন।",
    manufacturersTitle: "প্রস্তুতকারক", manufacturersSub: "এই ক্যাটালগে থাকা ওষুধ কোম্পানি।",
    medicinesCount: "{n}টি ওষুধ", genericsCount: "{n}টি জেনেরিক",
    viewMedicines: "ওষুধ দেখুন", inCatalogue: "ক্যাটালগে {n}টি ওষুধ।",
    classesTitle: "ওষুধের শ্রেণি", classesSub: "ব্যবহার অনুযায়ী ওষুধের দল।", browse: "দেখুন",
    bookmarksTitle: "বুকমার্ক", bookmarksSub: "শুধু এই ডিভাইসে সংরক্ষিত।",
    noBookmarks: "এখনো কোনো বুকমার্ক নেই। যেকোনো ওষুধে তারায় চাপ দিন।",
    aboutTitle: "মেডসেবা সম্পর্কে",
    aboutP1: "মেডসেবা সোলাইমান সাওনের পোর্টফোলিওর জন্য তৈরি বাংলাদেশের ওষুধ-নির্দেশিকা ডেমো। এখানে দেখানো হয়েছে কীভাবে ওষুধের তথ্যসেবা সাজানো যায়: ব্র্যান্ড, জেনেরিক বা প্রস্তুতকারক দিয়ে খোঁজা, ওষুধের শ্রেণি দেখা, মাত্রা ও নিরাপত্তার তথ্য জানা এবং একই জেনেরিকের নমুনা দাম তুলনা করা।",
    aboutCount: "ক্যাটালগে বর্তমানে জেনেরিক, প্রস্তুতকারক ও ওষুধের শ্রেণি মিলিয়ে {n}টি ওষুধ আছে, এবং আরও ক্যাটালগ তথ্য যোগ হলে তা বাড়তে পারে।",
    aboutP2: "সব বিবরণ এই ডেমোর জন্য লেখা। ব্র্যান্ড, জেনেরিক ও কোম্পানির নাম বাস্তব পরিচয়; দামগুলো নমুনা মান এবং ক্যাটালগ সম্পূর্ণ নয়।",
    aboutAdminTitle: "ডেমো অ্যাডমিন",
    aboutAdmin: "অ্যাডমিনে admin@medsheba.app / Admin@123 দিয়ে লগইন করে ডেমো ওষুধ যোগ, সম্পাদনা বা মুছতে পারবেন। ডেটাবেস সংযুক্ত থাকলে অ্যাডমিনের পরিবর্তন ডেটাবেসে সংরক্ষিত হয়; না হলে তা চলমান ডেমো ক্যাটালগে প্রয়োগ হয়।",
    dataSourcesTitle: "তথ্যের উৎস",
    dsSeedTitle: "বর্তমান ডেমো ক্যাটালগ",
    dsSeed: "বর্তমান ডেমো তথ্যে আছে সর্বজনীন ফার্মাকোলজি তথ্যের নিজের ভাষায় লেখা সারসংক্ষেপ, বাস্তব ব্র্যান্ড, জেনেরিক ও কোম্পানির পরিচয় এবং নমুনা ডেমো দাম। MedEx বা অন্য কোনো কপিরাইটযুক্ত ওয়েবসাইট থেকে কিছু কপি বা স্ক্র্যাপ করা হয়নি।",
    dsBulkTitle: "ঐচ্ছিক বড় ক্যাটালগের উৎস",
    dsBulk: "BDMedData (CC0) থেকে বড় ক্যাটালগ তৈরি করা যায়, যা DGDA-এর সর্বজনীন রেজিস্ট্রি থেকে তৈরি। এটি প্রকল্প পেজে এবং Hugging Face-এর ডেটাসেট হিসেবে CC0 লাইসেন্সে পাওয়া যায়; পুনঃব্যবহারের সময় BDMedData / DGDA সর্বজনীন রেজিস্ট্রির কৃতিত্ব উল্লেখ করুন।",
    dsMonoTitle: "মনোগ্রাফ সমৃদ্ধির উৎস",
    dsMono: "ওষুধের মনোগ্রাফের বিবরণ openFDA (সর্বজনীন ডোমেইন) এবং মার্কিন National Library of Medicine (NLM)-এর DailyMed / RxNorm-এর মতো বিনামূল্যের সর্বজনীন উৎস থেকে সমৃদ্ধ করা যায়।",
    dsDisclaimer: "উৎস যাই হোক, এই সাইটটি নমুনা দামসহ একটি ডেমো এবং এটি চিকিৎসা পরামর্শ নয়। ব্যবহারের আগে চিকিৎসক বা ফার্মাসিস্টের কাছ থেকে ওষুধের তথ্য যাচাই করুন।",
    adminLoginTitle: "অ্যাডমিন লগইন", email: "ইমেইল", password: "পাসওয়ার্ড", signIn: "সাইন ইন",
    loginNote: "ডেমো লগইন আগে থেকে দেওয়া আছে। সাধারণ দেখার জন্য লগইন লাগে না।",
    signedIn: "অ্যাডমিন হিসেবে সাইন ইন হয়েছে",
    adminTitle: "অ্যাডমিন — ওষুধ",
    adminSub: "ক্যাটালগের ওষুধ যোগ বা সম্পাদনা করুন। ডেটাবেস সংযুক্ত থাকলে পরিবর্তন ডেটাবেসে সংরক্ষিত হয়।",
    addMedicine: "ওষুধ যোগ করুন", editMedicine: "সম্পাদনা — {brand}",
    fBrand: "ব্র্যান্ড", fGeneric: "জেনেরিক", fStrength: "মাত্রা", fForm: "ধরন",
    fManufacturer: "প্রস্তুতকারক", fPack: "প্যাক", fPackSize: "প্যাকের আকার",
    fPrice: "নমুনা দাম (টাকা)", fUnitPrice: "একক দাম (টাকা)", fStripPrice: "স্ট্রিপের দাম (টাকা)",
    fDrugClass: "ওষুধের শ্রেণি", fIndication: "নির্দেশনা", fAdultDosage: "প্রাপ্তবয়স্কদের মাত্রা",
    fChildDosage: "শিশুদের মাত্রা", fSideEffects: "পার্শ্বপ্রতিক্রিয়া", fPrecautions: "সতর্কতা",
    fPregnancy: "গর্ভাবস্থা", fStorage: "সংরক্ষণ",
    saveMedicine: "ওষুধ সংরক্ষণ করুন", clear: "মুছুন", resetData: "ক্যাটালগ তথ্য রিসেট করুন", signOut: "সাইন আউট",
    catalogue: "ক্যাটালগ", filter: "ছাঁকুন…", loadingDots: "লোড হচ্ছে…", auditLog: "অডিট লগ",
    noChanges: "এখনো কোনো পরিবর্তন নেই।", edit: "সম্পাদনা", delete: "মুছুন", noMedicines: "কোনো ওষুধ নেই।",
    deleteConfirm: "এই ডেমো ওষুধটি মুছবেন?", deleted: "মোছা হয়েছে", saved: "ওষুধ সংরক্ষিত হয়েছে",
    dataReset: "ক্যাটালগ তথ্য রিসেট হয়েছে", pageNotFound: "পেজ পাওয়া যায়নি।", goHome: "হোমে যান",
    requestFailed: "অনুরোধ ব্যর্থ হয়েছে",
    referencesTitle: "তথ্যসূত্র",
    referencesSub: "ক্যাটালগ ও মনোগ্রাফের তথ্য কোথা থেকে আসে এবং প্রতিটি উৎস থেকে কী নেওয়া যেতে পারে।",
    refProvides: "কী পাওয়া যায়", refLicense: "লাইসেন্স", refVisit: "উৎস দেখুন",
    footerRefLine: "তথ্যের উৎস ও লাইসেন্স:",
    detailSourceNote: "ডেমোর জন্য সংক্ষেপে দেওয়া তথ্য; চিকিৎসক/ফার্মাসিস্টের কাছ থেকে যাচাই করুন।",
    seeReferences: "তথ্যসূত্র দেখুন",
    refNoteTitle: "বর্তমান ডেমো বিষয়বস্তু সম্পর্কে",
    refNote: "বর্তমান ডেমো মনোগ্রাফগুলো সর্বজনীন ফার্মাকোলজি তথ্যের নিজের ভাষায় লেখা সারসংক্ষেপ, নমুনা দামসহ। MedEx বা কোনো বাণিজ্যিক ওয়েবসাইট থেকে কিছু কপি করা হয়নি।",
    refDgdaWhat: "বাংলাদেশের সরকারি ওষুধ রেজিস্ট্রি — ব্র্যান্ড, জেনেরিক ও কোম্পানির নিবন্ধনের তথ্য।",
    refDgdaLic: "সরকারি সর্বজনীন রেজিস্ট্রি",
    refBdmedWhat: "DGDA সর্বজনীন রেজিস্ট্রি থেকে তৈরি উন্মুক্ত ক্যাটালগ ডেটাসেট; ব্র্যান্ড/জেনেরিক/কোম্পানির ক্যাটালগ তথ্যের ঐচ্ছিক বড় আমদানির উৎস।",
    refBdmedLic: "CC0 (সর্বজনীন ডোমেইন); কৃতিত্ব উল্লেখ করলে ভালো",
    refHfWhat: "DGDA-ভিত্তিক ওষুধ ডেটাসেটের সমৃদ্ধ সংস্করণ, ঐচ্ছিক বড় ক্যাটালগ আমদানির জন্য।",
    refHfLic: "CC0 (সর্বজনীন ডোমেইন); কৃতিত্ব উল্লেখ করলে ভালো",
    refFdaWhat: "মার্কিন FDA-এর ওষুধের লেবেল, প্রতিকূল ঘটনা ও সংশ্লিষ্ট তথ্য; শুধু মনোগ্রাফ সমৃদ্ধির বিনামূল্যের উৎস হিসেবে।",
    refFdaLic: "সর্বজনীন ডোমেইন",
    refDailyWhat: "সরকারি মার্কিন ওষুধের লেবেল (NLM); মাত্রা ও সতর্কতার মতো মনোগ্রাফ সমৃদ্ধির বিনামূল্যের উৎস।",
    refDailyLic: "বিনামূল্যে ব্যবহারযোগ্য (NLM)",
    refRxWhat: "মানসম্মত ওষুধের নাম ও পরিচয় (NLM), জেনেরিক ও ব্র্যান্ড ধারাবাহিকভাবে মেলানোর জন্য।",
    refRxLic: "বিনামূল্যে ব্যবহারযোগ্য (NLM)",
    navJobs: "চাকরি", navArticles: "প্রবন্ধ", navVideos: "ভিডিও", navHealthDays: "স্বাস্থ্য দিবস",
    newBrands: "নতুন চালু হওয়া ব্র্যান্ড", newBrandsSub: "এই ক্যাটালগে সম্প্রতি যোগ হওয়া ব্র্যান্ড।",
    pharmaJobs: "স্বাস্থ্য ও ফার্মা চাকরি", pharmaJobsSub: "ওষুধ কোম্পানির ডেমো চাকরির বিজ্ঞপ্তি।",
    featuredVideos: "নির্বাচিত ভিডিও", featuredVideosSub: "দেখে শেখার মতো ছোট স্বাস্থ্য-সচেতনতা বিষয়।",
    featuredArticles: "নির্বাচিত খবর ও প্রবন্ধ", featuredArticlesSub: "মেডসেবার জন্য লেখা মৌলিক স্বাস্থ্য প্রবন্ধ।",
    healthDays: "আন্তর্জাতিক স্বাস্থ্য দিবস", healthDaysSub: "সারা বছরের WHO পালনীয় দিবস।",
    viewMore: "আরও দেখুন", deadline: "শেষ তারিখ", location: "স্থান", jobType: "ধরন",
    jobsTitle: "স্বাস্থ্য ও ফার্মা চাকরি", jobsSub: "ডেমো বিজ্ঞপ্তি — কোম্পানিগুলো বাস্তব, পদগুলো এই পোর্টফোলিও প্রকল্পের কাল্পনিক নমুনা।",
    filterJobs: "পদ বা কোম্পানি খুঁজুন…", allCompanies: "সব কোম্পানি", allTypes: "সব ধরন",
    noJobs: "আপনার ছাঁকনিতে কোনো চাকরি মেলেনি।", jobDetails: "বিস্তারিত", applyDemo: "আবেদন কীভাবে (ডেমো)",
    applyNote: "এটি পোর্টফোলিও প্রকল্পের ডেমো বিজ্ঞপ্তি, তাই সত্যিকারের আবেদন নেই। লাইভ সেবায় এই বোতাম কোম্পানির আবেদন পেজ খুলত।",
    requirements: "যোগ্যতা", aboutRole: "পদ সম্পর্কে", backToJobs: "← চাকরিতে ফিরুন",
    videosTitle: "নির্বাচিত ভিডিও", videosSub: "স্বাস্থ্য-সচেতনতার বিষয়। ভিডিও নতুন ট্যাবে YouTube অনুসন্ধান হিসেবে খোলে।",
    watchVideo: "দেখুন", watchOnYoutube: "YouTube-এ দেখুন ↗", close: "বন্ধ করুন",
    videoNote: "মেডসেবা এই ভিডিওগুলো হোস্ট করে না; বোতামটি বিষয়টির YouTube অনুসন্ধান খোলে।",
    articlesTitle: "খবর ও প্রবন্ধ", articlesSub: "মেডসেবা পাঠকদের জন্য মৌলিক স্বাস্থ্য লেখা।",
    allCategories: "সব বিভাগ", readArticle: "প্রবন্ধ পড়ুন", minRead: "{n} মিনিটের পড়া",
    backToArticles: "← প্রবন্ধে ফিরুন", noArticles: "কোনো প্রবন্ধ মেলেনি।",
    healthDaysTitle: "আন্তর্জাতিক স্বাস্থ্য দিবস", healthDaysSub2: "আসন্ন পালনীয় দিবস, সবচেয়ে কাছেরটি আগে।",
    nextHealthDay: "পরবর্তী স্বাস্থ্য দিবস", inDays: "{n} দিনে", today: "আজ",
    allMonths: "সব মাস", launched: "চালু",
    sortNewest: "নতুন আগে", navMore: "আরও", catalogBadge: "BDMedData ক্যাটালগ", listedPrice: "তালিকাভুক্ত দাম", priceNotListed: "দাম তালিকায় নেই", catalogSourceNote: "ক্যাটালগ তথ্য BDMedData (CC0) থেকে আমদানি করা, যা DGDA সর্বজনীন রেজিস্ট্রি থেকে তৈরি। দাম থাকলে তা উৎস ডেটাসেটের তালিকাভুক্ত দাম — কেনার আগে ফার্মেসিতে যাচাই করুন।", catalogMonograph: "জেনেরিক মনোগ্রাফ", menuLabel: "মেনু",
  },
};
let lang = localStorage.getItem("medsheba-lang") === "bn" ? "bn" : "en";
function t(key, vars) {
  let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(String(vars[k])); });
  return s;
}
function applyLang() {
  document.documentElement.lang = lang;
  document.body.classList.toggle("lang-bn", lang === "bn");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", active ? "true" : "false");
  });
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    const label = lang === "bn" ? "ডার্ক মোড বদলান" : "Toggle dark mode";
    themeBtn.title = label; themeBtn.setAttribute("aria-label", label);
  }
}
function setLang(next) {
  lang = next === "bn" ? "bn" : "en";
  localStorage.setItem("medsheba-lang", lang);
  applyLang();
  router();
}
/* Bangla monograph field with English fallback */
const bnOr = (m, bnKey, enVal) => (lang === "bn" && m && m.bn && m.bn[bnKey]) ? m.bn[bnKey] : enVal;

/* ---------- Health tools i18n (safe, educational) ---------- */
Object.assign(I18N.en, {
  navSymptoms: "Symptom Guide", navReport: "Report Checker", navHospitals: "Hospitals",
  navInteractions: "Interactions", navFirstAid: "First Aid", navCalculators: "Calculators",
  healthTools: "Health tools", healthToolsSub: "Educational guides — not a diagnosis or prescription.",
  symptomTitle: "Symptom Guide", symptomSub: "Pick or describe symptoms to see possible causes, tests a doctor may order, and which specialist to see.",
  reportTitle: "Lab Report Checker", reportSub: "Enter or upload report values to understand them in plain language.",
  hospitalsTitle: "Doctor & Hospital Finder", hospitalsSub: "Government and private hospitals by area and specialty (demo directory).",
  interactionsTitle: "Medicine Interaction Checker", interactionsSub: "Check known interaction and duplicate-ingredient warnings between medicines.",
  firstAidTitle: "First Aid Guide", firstAidSub: "General first-aid steps and when to rush to hospital. Emergency: 999.",
  calculatorsTitle: "Health Calculators", calculatorsSub: "BMI, ideal weight range, water intake and pregnancy due date.",
  safetyTitle: "Important safety note",
  safetyText: "Educational information only — this is not a diagnosis or prescription and gives no dose or duration. Possible causes are not confirmed disease. Please see a registered doctor for confirmation and treatment.",
  stepSymptoms: "1 · Symptoms", stepQuestions: "2 · Questions", stepResult: "3 · Result",
  stepUpload: "1 · Upload / enter", stepReview: "2 · Review values", stepCheckResult: "3 · Result",
  pickSymptoms: "Pick your symptoms", describeSymptoms: "Or describe in your own words (English / বাংলা / Banglish)",
  describePh: "e.g. jor kashi matha betha, or fever and cough for 3 days…",
  voiceInput: "🎙 Voice", voiceListening: "Listening… speak now", voiceUnsupported: "Voice input is not supported in this browser. Please type instead.",
  ageGroup: "Age group", ageChild: "Child (under 12)", ageTeen: "Teen (12–17)", ageAdult: "Adult (18–59)", ageSenior: "Senior (60+)",
  durationDays: "How many days?", severity: "Severity", sevMild: "Mild", sevModerate: "Moderate", sevSevere: "Severe",
  flagPregnant: "Pregnant", flagChronic: "Long-term disease (diabetes, pressure, asthma…)",
  analyzeBtn: "See possible causes", clearBtn: "Clear", backBtn: "← Back",
  pickAtLeastOne: "Please pick at least one symptom or describe how you feel.",
  followUpTitle: "A few questions to narrow it down", followUpSub: "Answer yes or no — this only refines the educational ranking.",
  yes: "Yes", no: "No", seeResult: "See result", skipQuestions: "Skip questions",
  emergencyTitle: "🚨 Emergency warning — go to hospital now or call 999",
  triageTitle: "What to do next",
  possibleCauses: "Possible causes (not a diagnosis)",
  strengthStrong: "Stronger match", strengthModerate: "Moderate match", strengthPossible: "Possible match",
  matchedSymptoms: "Matched symptoms", testsDoctorMay: "Tests a doctor may order",
  seeSpecialist: "Which doctor to see", homeCare: "General home-care information",
  medicineClasses: "Medicine classes generally used (information only — no dose)",
  redFlags: "Warning signs — seek care urgently if:",
  findHospitalSpecialty: "Find hospital for this specialty →",
  uploadTitle: "Upload report picture or PDF",
  uploadPrivacy: "🔒 Your file never leaves this browser. Text reading (OCR) happens on your device; nothing is uploaded to a server.",
  dropHere: "Drag & drop report image/PDF here, or tap to choose",
  fileLimits: "JPG/PNG/PDF, up to 10 MB. PDF: first 3 pages are read.",
  readingFile: "Reading your report…", ocrProgress: "Reading text from image… {n}%",
  extractedText: "Extracted text (you can edit)", parseBtn: "Detect values from text",
  removeFile: "Remove file", fileTooBig: "File is larger than 10 MB. Please choose a smaller file.",
  fileBadType: "Please choose a JPG, PNG or PDF file.",
  ocrFailed: "Could not read text from this file. You can type values manually below — manual entry always works.",
  cdnFailed: "The text-reading tool could not load (internet issue). Manual entry below still works.",
  detectedValues: "Auto-detected: {n} value(s). Please verify every value against your original report before checking.",
  noDetected: "No values could be auto-detected. Please enter values manually.",
  autoDetected: "auto", manualEntry: "Enter values manually",
  urineProtein: "Urine protein", urineSugar: "Urine sugar", heightCm: "Height (cm)", weightKg: "Weight (kg)",
  checkReportBtn: "Check report", reportSummary: "{normal} normal · {abnormal} outside range · {critical} critical",
  statusLow: "Low", statusNormal: "Normal", statusHigh: "High", statusCritical: "Critical — see doctor urgently",
  refRange: "Reference range", nextSteps: "Possible next steps",
  reportCaution: "Reference ranges vary by lab, age, sex and pregnancy. This is not a diagnosis — take the full report to a doctor.",
  enterAtLeastOne: "Please enter at least one value.",
  pasteReport: "Or paste report text here…",
  allDivisions: "All divisions", allDistricts: "All districts", allTypes: "Govt + Private",
  govt: "Government", privateH: "Private", allSpecialties: "All specialties",
  searchHospital: "Search hospital or area…", nearMe: "📍 Near me", locating: "Finding your location…",
  geoDenied: "Location permission was not given. Please filter by division/district instead.",
  emergencyDept: "Emergency", kmAway: "{n} km away (approx.)",
  hospitalNote: "Demo directory with factual hospital names and approximate areas. Verify address, services and emergency availability before going.",
  noHospitals: "No hospital matched. Try another district or specialty.",
  addMedicinePh: "Search brand or generic to add… e.g. Napa, Warfarin",
  selectedMedicines: "Selected medicines", checkInteractionsBtn: "Check interactions",
  pickTwo: "Please add at least two medicines.",
  duplicateWarning: "Duplicate ingredient warning",
  duplicateText: "These brands share the same generic ingredient ({generic}). Taking both together can mean double dose — ask a doctor or pharmacist.",
  noWarnings: "No known interaction warning found in our rule list for this combination. This does not guarantee safety — always ask a doctor or pharmacist.",
  severityHigh: "High severity", severityModerate: "Moderate", severityCaution: "Caution",
  firstAidEmergency: "In an emergency call 999 (Bangladesh) or go to the nearest hospital.",
  doSteps: "What to do", dontDo: "Do not do", whenHospital: "When to rush to hospital",
  calcBmi: "BMI & ideal weight", calcWater: "Daily water intake (general)", calcDue: "Pregnancy due date",
  lmpDate: "First day of last period (LMP)", calculate: "Calculate",
  bmiResult: "Your BMI is {v} — {cat}", idealRange: "Healthy weight range for your height: {min}–{max} kg",
  waterResult: "About {liters} litres a day (roughly {glasses} glasses of 250 ml). Needs vary with weather, work and illness.",
  dueResult: "Estimated due date: {date} · about {weeks} week(s) pregnant now. Confirm with a doctor and ultrasound.",
  calcInvalid: "Please enter valid values.",
  openTool: "Open →",
});
Object.assign(I18N.bn, {
  navSymptoms: "লক্ষণ নির্দেশিকা", navReport: "রিপোর্ট যাচাই", navHospitals: "হাসপাতাল",
  navInteractions: "ইন্টারঅ্যাকশন", navFirstAid: "ফার্স্ট এইড", navCalculators: "ক্যালকুলেটর",
  healthTools: "স্বাস্থ্য টুলস", healthToolsSub: "শিক্ষামূলক নির্দেশিকা — রোগ নির্ণয় বা প্রেসক্রিপশন নয়।",
  symptomTitle: "লক্ষণ নির্দেশিকা", symptomSub: "লক্ষণ বেছে নিন বা লিখুন — সম্ভাব্য কারণ, চিকিৎসক যেসব পরীক্ষা দিতে পারেন এবং কোন বিশেষজ্ঞ দেখাবেন জানুন।",
  reportTitle: "ল্যাব রিপোর্ট যাচাই", reportSub: "রিপোর্টের মান লিখুন বা আপলোড করুন, সহজ ভাষায় বুঝুন।",
  hospitalsTitle: "ডাক্তার ও হাসপাতাল খুঁজুন", hospitalsSub: "এলাকা ও বিশেষত্ব অনুযায়ী সরকারি ও বেসরকারি হাসপাতাল (ডেমো তালিকা)।",
  interactionsTitle: "ওষুধের ইন্টারঅ্যাকশন যাচাই", interactionsSub: "ওষুধের মধ্যে জানা প্রতিক্রিয়া ও একই উপাদান দুবার থাকার সতর্কতা দেখুন।",
  firstAidTitle: "ফার্স্ট এইড নির্দেশিকা", firstAidSub: "সাধারণ প্রাথমিক চিকিৎসার ধাপ ও কখন হাসপাতালে ছুটবেন। জরুরি: ৯৯৯।",
  calculatorsTitle: "স্বাস্থ্য ক্যালকুলেটর", calculatorsSub: "BMI, আদর্শ ওজনের পরিসর, পানি পান ও গর্ভাবস্থার সম্ভাব্য তারিখ।",
  safetyTitle: "গুরুত্বপূর্ণ নিরাপত্তা নোট",
  safetyText: "শুধু শিক্ষামূলক তথ্য — এটি রোগ নির্ণয় বা প্রেসক্রিপশন নয়, কোনো মাত্রা বা মেয়াদ দেওয়া হয় না। সম্ভাব্য কারণ মানেই নিশ্চিত রোগ নয়। নিশ্চিত হওয়া ও চিকিৎসার জন্য নিবন্ধিত চিকিৎসকের কাছে যান।",
  stepSymptoms: "১ · লক্ষণ", stepQuestions: "২ · প্রশ্ন", stepResult: "৩ · ফলাফল",
  stepUpload: "১ · আপলোড / লিখুন", stepReview: "২ · মান যাচাই", stepCheckResult: "৩ · ফলাফল",
  pickSymptoms: "আপনার লক্ষণ বেছে নিন", describeSymptoms: "অথবা নিজের ভাষায় লিখুন (English / বাংলা / Banglish)",
  describePh: "যেমন: jor kashi matha betha, অথবা ৩ দিন ধরে জ্বর ও কাশি…",
  voiceInput: "🎙 ভয়েসে বলুন", voiceListening: "শুনছি… এখন বলুন", voiceUnsupported: "এই ব্রাউজারে ভয়েস সুবিধা নেই। অনুগ্রহ করে লিখুন।",
  ageGroup: "বয়সের দল", ageChild: "শিশু (১২-এর নিচে)", ageTeen: "কিশোর (১২–১৭)", ageAdult: "প্রাপ্তবয়স্ক (১৮–৫৯)", ageSenior: "প্রবীণ (৬০+)",
  durationDays: "কত দিন ধরে?", severity: "তীব্রতা", sevMild: "হালকা", sevModerate: "মাঝারি", sevSevere: "তীব্র",
  flagPregnant: "গর্ভবতী", flagChronic: "দীর্ঘমেয়াদি রোগ (ডায়াবেটিস, প্রেসার, হাঁপানি…)",
  analyzeBtn: "সম্ভাব্য কারণ দেখুন", clearBtn: "মুছুন", backBtn: "← পেছনে",
  pickAtLeastOne: "অনুগ্রহ করে অন্তত একটি লক্ষণ বেছে নিন বা কেমন লাগছে লিখুন।",
  followUpTitle: "আরও নির্দিষ্ট করতে কয়েকটি প্রশ্ন", followUpSub: "হ্যাঁ বা না উত্তর দিন — এতে শুধু শিক্ষামূলক তালিকা আরও নির্দিষ্ট হবে।",
  yes: "হ্যাঁ", no: "না", seeResult: "ফলাফল দেখুন", skipQuestions: "প্রশ্ন এড়িয়ে যান",
  emergencyTitle: "🚨 জরুরি সতর্কতা — এখনই হাসপাতালে যান বা ৯৯৯-এ কল করুন",
  triageTitle: "এরপর কী করবেন",
  possibleCauses: "সম্ভাব্য কারণ (রোগ নির্ণয় নয়)",
  strengthStrong: "বেশি মিল", strengthModerate: "মাঝারি মিল", strengthPossible: "সম্ভাব্য মিল",
  matchedSymptoms: "মিলে যাওয়া লক্ষণ", testsDoctorMay: "চিকিৎসক যেসব পরীক্ষা দিতে পারেন",
  seeSpecialist: "কোন ডাক্তার দেখাবেন", homeCare: "বাসায় সাধারণ যত্নের তথ্য",
  medicineClasses: "সাধারণত ব্যবহৃত ওষুধের শ্রেণি (শুধু তথ্য — মাত্রা নয়)",
  redFlags: "সতর্ক লক্ষণ — থাকলে দ্রুত চিকিৎসা নিন:",
  findHospitalSpecialty: "এই বিশেষত্বের হাসপাতাল খুঁজুন →",
  uploadTitle: "রিপোর্টের ছবি বা PDF আপলোড করুন",
  uploadPrivacy: "🔒 আপনার ফাইল এই ব্রাউজার ছেড়ে কোথাও যাবে না। লেখা পড়া (OCR) আপনার ডিভাইসেই হয়; সার্ভারে কিছু আপলোড হয় না।",
  dropHere: "রিপোর্টের ছবি/PDF এখানে টেনে আনুন, বা চাপ দিয়ে বেছে নিন",
  fileLimits: "JPG/PNG/PDF, সর্বোচ্চ ১০ MB। PDF-এর প্রথম ৩ পৃষ্ঠা পড়া হয়।",
  readingFile: "রিপোর্ট পড়া হচ্ছে…", ocrProgress: "ছবি থেকে লেখা পড়া হচ্ছে… {n}%",
  extractedText: "পড়া লেখা (সম্পাদনা করা যাবে)", parseBtn: "লেখা থেকে মান শনাক্ত করুন",
  removeFile: "ফাইল সরান", fileTooBig: "ফাইল ১০ MB-এর বড়। ছোট ফাইল বেছে নিন।",
  fileBadType: "অনুগ্রহ করে JPG, PNG বা PDF ফাইল বেছে নিন।",
  ocrFailed: "এই ফাইল থেকে লেখা পড়া যায়নি। নিচে হাতে মান লিখতে পারবেন — হাতে লেখা সবসময় কাজ করে।",
  cdnFailed: "লেখা পড়ার টুল লোড হয়নি (ইন্টারনেট সমস্যা)। নিচে হাতে মান লেখা যাবে।",
  detectedValues: "স্বয়ংক্রিয়ভাবে শনাক্ত: {n}টি মান। যাচাইয়ের আগে প্রতিটি মান আসল রিপোর্টের সঙ্গে মিলিয়ে নিন।",
  noDetected: "কোনো মান স্বয়ংক্রিয়ভাবে শনাক্ত হয়নি। অনুগ্রহ করে হাতে মান লিখুন।",
  autoDetected: "স্বয়ংক্রিয়", manualEntry: "হাতে মান লিখুন",
  urineProtein: "প্রস্রাবে প্রোটিন", urineSugar: "প্রস্রাবে চিনি", heightCm: "উচ্চতা (সেমি)", weightKg: "ওজন (কেজি)",
  checkReportBtn: "রিপোর্ট যাচাই করুন", reportSummary: "{normal}টি স্বাভাবিক · {abnormal}টি সীমার বাইরে · {critical}টি সংকটজনক",
  statusLow: "কম", statusNormal: "স্বাভাবিক", statusHigh: "বেশি", statusCritical: "সংকটজনক — দ্রুত ডাক্তার দেখান",
  refRange: "স্বাভাবিক সীমা", nextSteps: "সম্ভাব্য পরবর্তী ধাপ",
  reportCaution: "ল্যাব, বয়স, লিঙ্গ ও গর্ভাবস্থা অনুযায়ী স্বাভাবিক সীমা বদলায়। এটি রোগ নির্ণয় নয় — পুরো রিপোর্ট ডাক্তারকে দেখান।",
  enterAtLeastOne: "অনুগ্রহ করে অন্তত একটি মান লিখুন।",
  pasteReport: "অথবা রিপোর্টের লেখা এখানে বসান…",
  allDivisions: "সব বিভাগ", allDistricts: "সব জেলা", allTypes: "সরকারি + বেসরকারি",
  govt: "সরকারি", privateH: "বেসরকারি", allSpecialties: "সব বিশেষত্ব",
  searchHospital: "হাসপাতাল বা এলাকা খুঁজুন…", nearMe: "📍 আমার কাছে", locating: "আপনার অবস্থান খোঁজা হচ্ছে…",
  geoDenied: "অবস্থানের অনুমতি পাওয়া যায়নি। বিভাগ/জেলা দিয়ে ছাঁকুন।",
  emergencyDept: "জরুরি বিভাগ", kmAway: "প্রায় {n} কিমি দূরে",
  hospitalNote: "বাস্তব হাসপাতালের নাম ও আনুমানিক এলাকাসহ ডেমো তালিকা। যাওয়ার আগে ঠিকানা, সেবা ও জরুরি বিভাগ আছে কি না যাচাই করুন।",
  noHospitals: "কোনো হাসপাতাল মেলেনি। অন্য জেলা বা বিশেষত্ব চেষ্টা করুন।",
  addMedicinePh: "যোগ করতে ব্র্যান্ড বা জেনেরিক খুঁজুন… যেমন Napa, Warfarin",
  selectedMedicines: "বেছে নেওয়া ওষুধ", checkInteractionsBtn: "ইন্টারঅ্যাকশন যাচাই করুন",
  pickTwo: "অনুগ্রহ করে অন্তত দুটি ওষুধ যোগ করুন।",
  duplicateWarning: "একই উপাদান দুবার থাকার সতর্কতা",
  duplicateText: "এই ব্র্যান্ডগুলোতে একই জেনেরিক উপাদান ({generic}) আছে। একসঙ্গে খেলে দ্বিগুণ মাত্রা হতে পারে — ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।",
  noWarnings: "আমাদের নিয়মের তালিকায় এই সমন্বয়ে জানা কোনো সতর্কতা পাওয়া যায়নি। এতে নিরাপত্তা নিশ্চিত হয় না — সবসময় ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।",
  severityHigh: "বেশি গুরুতর", severityModerate: "মাঝারি", severityCaution: "সতর্কতা",
  firstAidEmergency: "জরুরি অবস্থায় ৯৯৯ (বাংলাদেশ) কল করুন বা কাছের হাসপাতালে যান।",
  doSteps: "যা করবেন", dontDo: "যা করবেন না", whenHospital: "কখন হাসপাতালে ছুটবেন",
  calcBmi: "BMI ও আদর্শ ওজন", calcWater: "দৈনিক পানি পান (সাধারণ)", calcDue: "গর্ভাবস্থার সম্ভাব্য তারিখ",
  lmpDate: "শেষ মাসিকের প্রথম দিন", calculate: "হিসাব করুন",
  bmiResult: "আপনার BMI {v} — {cat}", idealRange: "আপনার উচ্চতার জন্য স্বাস্থ্যকর ওজনের পরিসর: {min}–{max} কেজি",
  waterResult: "দিনে প্রায় {liters} লিটার (২৫০ মিলির প্রায় {glasses} গ্লাস)। আবহাওয়া, কাজ ও অসুস্থতা অনুযায়ী প্রয়োজন বদলায়।",
  dueResult: "সম্ভাব্য প্রসবের তারিখ: {date} · এখন প্রায় {weeks} সপ্তাহের গর্ভাবস্থা। ডাক্তার ও আলট্রাসনোগ্রাম দিয়ে নিশ্চিত করুন।",
  calcInvalid: "অনুগ্রহ করে সঠিক মান দিন।",
  openTool: "খুলুন →",
});


async function api(path, opts) {
  const res = await fetch(path, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || t("requestFailed"));
  return data;
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.hidden = false;
  setTimeout(() => (el.hidden = true), 2600);
}
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};
const slim = (m) => ({
  id: m.id, brand: m.brand, generic: m.generic, strength: m.strength, form: m.form,
  manufacturer: m.manufacturer, pack: m.pack, packSize: m.packSize, price: m.price,
  unitPrice: m.unitPrice, stripPrice: m.stripPrice, drugClass: m.drugClass,
});
const bookmarks = () => store.get("medsheba-bookmarks", []);
function isBookmarked(id) { return bookmarks().some((m) => m.id === id); }
function toggleBookmark(med) {
  let list = bookmarks();
  if (list.some((m) => m.id === med.id)) { list = list.filter((m) => m.id !== med.id); toast(t("bookmarkRemoved")); }
  else { list.unshift(slim(med)); toast(t("bookmarked")); }
  store.set("medsheba-bookmarks", list.slice(0, 50));
}
function rememberViewed(med) {
  let list = store.get("medsheba-recent", []).filter((m) => m.id !== med.id);
  list.unshift(slim(med));
  store.set("medsheba-recent", list.slice(0, 8));
}
const disclaimer = () => `<div class="notice"><strong>${esc(t("demoNoticeTitle"))}</strong> ${esc(t("demoNotice"))}</div>`;

function medCard(m, cheapestId) {
  return `<article class="card med-card">
    <div class="med-top">
      <div class="tile" aria-hidden="true">${esc(initials(m.brand))}</div>
      <div>
        <h3><a href="#/medicine/${esc(m.id)}">${esc(m.brand)}</a></h3>
        <div class="generic">${esc(t("genericLabel"))}: ${esc(m.generic)} · ${esc(m.strength)} · ${esc(m.form)}</div>
        ${m.drugClass ? `<span class="badge">${esc(m.drugClass)}</span>` : ""}${m.catalog ? ` <span class="badge catalog-badge">${esc(t("catalogBadge"))}</span>` : ""}
        ${cheapestId === m.id ? `<span class="badge cheapest">${esc(t("lowestSample"))}</span>` : ""}
      </div>
      <button class="bookmark ${isBookmarked(m.id) ? "active" : ""}" data-bookmark="${esc(m.id)}" title="${esc(t("bookmark"))}" aria-label="${esc(t("bookmark"))} ${esc(m.brand)}">★</button>
    </div>
    <div class="generic">${esc(t("manufacturerLabel"))}: ${esc(m.manufacturer)} · ${esc(m.packSize || m.pack || "")}</div>
    <div class="price">${hasPrice(m.price) ? taka(m.price) : esc(t("priceNotListed"))} <small>${esc(m.catalog ? t("listedPrice") : t("samplePrice"))}${!m.catalog && hasPrice(m.unitPrice) ? ` · ${esc(t("unitPrice"))} ${taka(m.unitPrice)}` : ""}</small></div>
    <div class="card-actions">
      <a class="btn small" href="#/medicine/${esc(m.id)}">${esc(t("details"))}</a>
      <a class="btn small ghost-dark" href="#/alternates/${esc(m.id)}">${esc(t("alternateBrands"))}</a>
      ${m.catalog ? "" : `<a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(m.generic)}">${esc(t("comparePrices"))}</a>`}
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

async function viewHome() {
  const [stats, classes, popular, newBrands, jobs, videos, articles, healthDays] = await Promise.all([
    api("/api/stats"), api("/api/classes"), api("/api/medicines?sort=popular&limit=9"),
    api("/api/new-brands?limit=7").catch(() => ({ medicines: [] })),
    api("/api/jobs?limit=4").catch(() => ({ jobs: [] })),
    api("/api/videos?limit=4").catch(() => ({ videos: [] })),
    api("/api/articles?limit=3").catch(() => ({ articles: [] })),
    api("/api/health-days").catch(() => ({ healthDays: [] })),
  ]);
  const recent = store.get("medsheba-recent", []);
  app.innerHTML = `
  <section class="hero">
    <h1>${esc(t("heroTitle"))}</h1>
    <p>${esc(t("heroText"))}</p>
    <div class="search-box">
      <form class="search-row" id="heroSearch">
        <input id="heroInput" type="search" placeholder="${esc(t("searchPlaceholder"))}" autocomplete="off" aria-label="${esc(t("search"))}">
        <button class="btn" type="submit">${esc(t("search"))}</button>
      </form>
      <div class="suggest" id="suggest" hidden></div>
    </div>
    <div class="popular">${esc(t("popular"))}
      ${["Napa", "Paracetamol", "Seclo", "Azithromycin", "Metformin", "Salbutamol"].map((q) => `<button data-pop="${q}">${q}</button>`).join("")}
    </div>
  </section>
  <section class="stats">
    <div class="stat"><b>${Number(stats.medicines).toLocaleString("en-IN")}</b><span>${esc(t("statMedicines"))}</span></div>
    <div class="stat"><b>${Number(stats.generics).toLocaleString("en-IN")}</b><span>${esc(t("statGenerics"))}</span></div>
    <div class="stat"><b>${Number(stats.manufacturers).toLocaleString("en-IN")}</b><span>${esc(t("statManufacturers"))}</span></div>
    <div class="stat"><b>${stats.classes}</b><span>${esc(t("statClasses"))}</span></div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("healthTools"))}</h2><p>${esc(t("healthToolsSub"))}</p></div></div>
    <div class="grid">
      ${[["#/symptoms","🩺","symptomTitle","symptomSub"],["#/report-checker","🧪","reportTitle","reportSub"],["#/hospitals","🏥","hospitalsTitle","hospitalsSub"],["#/interactions","⚠","interactionsTitle","interactionsSub"],["#/first-aid","⛑","firstAidTitle","firstAidSub"],["#/calculators","🧮","calculatorsTitle","calculatorsSub"]].map(([href,icon,title,sub]) => `
      <article class="card med-card tool-card"><div class="tile" aria-hidden="true">${icon}</div>
        <h3><a href="${href}">${esc(t(title))}</a></h3><p class="generic">${esc(t(sub))}</p>
        <div class="card-actions"><a class="btn small" href="${href}">${esc(t("openTool"))}</a></div></article>`).join("")}
    </div>
  </section>
  ${recent.length ? `<section class="section"><div class="section-head"><div><h2>${esc(t("recentlyViewed"))}</h2><p>${esc(t("recentSub"))}</p></div></div>
    <div class="grid">${recent.slice(0, 3).map((m) => medCard(m)).join("")}</div></section>` : ""}
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("browseClass"))}</h2><p>${esc(t("browseClassSub"))}</p></div><a href="#/classes">${esc(t("allClasses"))}</a></div>
    <div class="chips">${classes.classes.map((c) => `<a class="chip" href="#/class/${encodeURIComponent(c.name)}">${esc(c.name)} <b>${c.medicines}</b></a>`).join("")}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("commonMedicines"))}</h2><p>${esc(t("commonSub"))}</p></div><a href="#/search">${esc(t("viewAll"))}</a></div>
    <div class="grid" id="popularGrid">${popular.medicines.slice(0, 6).map((m) => medCard(m)).join("")}</div>
    ${popular.medicines.length > 6 ? `<button class="btn ghost-dark show-more" id="showMorePopular">${esc(t("showMore"))}</button>` : ""}
  </section>
  <section class="section feature-grid">
    <div class="feature-col">
      <div class="section-head"><div><h2>${esc(t("newBrands"))}</h2><p>${esc(t("newBrandsSub"))}</p></div></div>
      <div class="card feature-list">${newBrands.medicines.map(newBrandRow).join("")}</div>
      <a class="btn ghost-dark view-more-btn" href="#/search?sort=newest">${esc(t("viewMore"))}</a>
    </div>
    <div class="feature-col">
      <div class="section-head"><div><h2>${esc(t("pharmaJobs"))}</h2><p>${esc(t("pharmaJobsSub"))}</p></div></div>
      <div class="card feature-list">${jobs.jobs.map(jobRow).join("")}</div>
      <a class="btn ghost-dark view-more-btn" href="#/jobs">${esc(t("viewMore"))}</a>
    </div>
    <div class="feature-col">
      <div class="section-head"><div><h2>${esc(t("featuredVideos"))}</h2><p>${esc(t("featuredVideosSub"))}</p></div></div>
      <div class="card feature-list">${videos.videos.map(videoRow).join("")}</div>
      <a class="btn ghost-dark view-more-btn" href="#/videos">${esc(t("viewMore"))}</a>
    </div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("featuredArticles"))}</h2><p>${esc(t("featuredArticlesSub"))}</p></div><a href="#/articles">${esc(t("viewAll"))}</a></div>
    <div class="grid">${articles.articles.map(articleCard).join("")}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("healthDays"))}</h2><p>${esc(t("healthDaysSub"))}</p></div><a href="#/health-days">${esc(t("viewAll"))}</a></div>
    <div class="card feature-list">${healthDays.healthDays.slice(0, 5).map(healthDayRow).join("")}</div>
  </section>
  <section class="section">
    <div class="section-head"><div><h2>${esc(t("healthTips"))}</h2><p>${esc(t("healthTipsSub"))}</p></div></div>
    <div class="tips">
      <article class="card tip"><h3>${esc(t("tip1Title"))}</h3><p>${esc(t("tip1"))}</p></article>
      <article class="card tip"><h3>${esc(t("tip2Title"))}</h3><p>${esc(t("tip2"))}</p></article>
      <article class="card tip"><h3>${esc(t("tip3Title"))}</h3><p>${esc(t("tip3"))}</p></article>
    </div>
  </section>
  ${disclaimer()}`;
  bindBookmarks([...popular.medicines, ...recent]);
  bindVideos(videos.videos);
  const moreBtn = document.getElementById("showMorePopular");
  if (moreBtn) moreBtn.onclick = () => {
    document.getElementById("popularGrid").innerHTML = popular.medicines.map((m) => medCard(m)).join("");
    bindBookmarks(popular.medicines);
    moreBtn.remove();
  };
  document.querySelectorAll("[data-pop]").forEach((b) => (b.onclick = () => (location.hash = "#/search?q=" + encodeURIComponent(b.dataset.pop))));
  const input = document.getElementById("heroInput");
  const suggest = document.getElementById("suggest");
  let timer, suggestAbort = null;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      if (q.length < 2) { suggest.hidden = true; return; }
      if (suggestAbort) suggestAbort.abort();
      suggestAbort = new AbortController();
      suggest.setAttribute("aria-busy", "true"); // keep previous results visible while loading
      let suggestions;
      try {
        ({ suggestions } = await api("/api/search/suggest?q=" + encodeURIComponent(q), { signal: suggestAbort.signal }));
      } catch (e) {
        if (e && e.name === "AbortError") return;
        suggest.removeAttribute("aria-busy");
        return;
      }
      suggest.removeAttribute("aria-busy");
      if (input.value.trim() !== q) return; // stale response
      if (!suggestions.length) { suggest.hidden = true; return; }
      const typeLabel = (ty) => t(ty === "Brand" ? "typeBrand" : ty === "Generic" ? "typeGeneric" : "typeManufacturer");
      suggest.innerHTML = suggestions.map((s) =>
        `<button data-type="${esc(s.type)}" data-label="${esc(s.label)}" data-id="${esc(s.medicineId || "")}"><span>${esc(s.label)} <small>${esc(s.sub)}</small></span><small>${esc(typeLabel(s.type))}</small></button>`).join("");
      suggest.hidden = false;
      suggest.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        if (b.dataset.type === "Brand" && b.dataset.id) location.hash = "#/medicine/" + b.dataset.id;
        else if (b.dataset.type === "Generic") location.hash = "#/generic/" + encodeURIComponent(b.dataset.label);
        else location.hash = "#/manufacturer/" + encodeURIComponent(b.dataset.label);
      }));
    }, 250);
  });
  document.getElementById("heroSearch").onsubmit = (e) => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(input.value.trim());
  };
}

async function viewSearch(params) {
  const [stats, classes, manufacturers] = await Promise.all([api("/api/stats"), api("/api/classes"), api("/api/manufacturers")]);
  let page = 1;
  const state = { q: params.get("q") || "", form: "", manufacturer: "", drugClass: "", sort: params.get("sort") || "name" };
  app.innerHTML = `
    <h1 class="page-title">${esc(t("medicinesTitle"))}</h1>
    <p class="muted">${esc(t("medicinesSub"))}</p>
    <form class="toolbar" id="filters">
      <input name="q" type="search" placeholder="${esc(t("filterPlaceholder"))}" value="${esc(state.q)}" aria-label="${esc(t("search"))}">
      <select name="form" aria-label="${esc(t("formLabel"))}"><option value="">${esc(t("allForms"))}</option>${(stats.forms || []).map((f) => `<option value="${esc(f)}">${esc(f)}</option>`).join("")}</select>
      <select name="manufacturer" aria-label="${esc(t("manufacturerLabel"))}"><option value="">${esc(t("allManufacturers"))}</option>${manufacturers.manufacturers.map((m) => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join("")}</select>
      <select name="drugClass" aria-label="${esc(t("drugClassLabel"))}"><option value="">${esc(t("allClassesOpt"))}</option>${classes.classes.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join("")}</select>
      <select name="sort" aria-label="Sort">
        <option value="name" ${state.sort === "name" ? "selected" : ""}>${esc(t("sortName"))}</option><option value="newest" ${state.sort === "newest" ? "selected" : ""}>${esc(t("sortNewest"))}</option><option value="price-asc">${esc(t("sortPriceAsc"))}</option>
        <option value="price-desc">${esc(t("sortPriceDesc"))}</option><option value="popular">${esc(t("sortPopular"))}</option>
      </select>
      <button class="btn" type="submit">${esc(t("search"))}</button>
    </form>
    <p class="muted" id="resultCount"></p>
    <div class="grid" id="results"></div>
    <button class="btn ghost-dark show-more" id="moreBtn" hidden>${esc(t("showMore"))}</button>
    ${disclaimer()}`;
  const results = document.getElementById("results");
  const moreBtn = document.getElementById("moreBtn");
  let all = [];
  async function load(reset) {
    if (reset) { page = 1; all = []; }
    const qs = new URLSearchParams({ search: state.q, form: state.form, manufacturer: state.manufacturer, drugClass: state.drugClass, sort: state.sort, page, limit: 12 });
    const data = await api("/api/medicines?" + qs);
    all = all.concat(data.medicines);
    document.getElementById("resultCount").textContent = t("foundCount", { n: data.total });
    results.innerHTML = all.length ? all.map((m) => medCard(m)).join("") : `<div class="card empty">${esc(t("noMatch"))}</div>`;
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

function altTable(alternatives, cheapestId, currentId) {
  return `<div class="table-wrap"><table>
    <thead><tr><th>${esc(t("brandCol"))}</th><th>${esc(t("strengthFormCol"))}</th><th>${esc(t("manufacturerCol"))}</th><th>${esc(t("unitPrice"))}</th><th>${esc(t("stripPrice"))}</th><th>${esc(t("packPrice"))}</th></tr></thead>
    <tbody>${alternatives.map((m) => `<tr class="${m.id === cheapestId ? "cheapest-row" : ""}${m.id === currentId ? " current-row" : ""}">
      <td><a href="#/medicine/${esc(m.id)}"><strong>${esc(m.brand)}</strong></a>
        ${m.id === cheapestId ? `<span class="badge cheapest">${esc(t("lowest"))}</span>` : ""}
        ${m.id === currentId ? `<span class="badge">${esc(t("currentBrand"))}</span>` : ""}</td>
      <td>${esc(m.strength)} · ${esc(m.form)}</td><td>${esc(m.manufacturer)}</td>
      <td>${hasPrice(m.unitPrice) ? "<strong>" + taka(m.unitPrice) + "</strong>" : "—"}</td>
      <td>${hasPrice(m.stripPrice) ? taka(m.stripPrice) : "—"}</td>
      <td>${hasPrice(m.price) ? "<strong>" + taka(m.price) + "</strong>" : "—"}<br><small class="muted">${esc(m.packSize || m.pack || (m.catalog ? t("catalogBadge") : ""))}</small></td></tr>`).join("")}</tbody></table></div>`;
}

const detailSection = (title, body) => body ? `<section class="detail-section"><h2>${esc(title)}</h2>${body}</section>` : "";
const para = (text) => text ? `<p>${esc(text)}</p>` : "";

async function viewCatalogMedicine(id) {
  const data = await api("/api/catalog/" + encodeURIComponent(id));
  const m = data.medicine;
  rememberViewed(m);
  const mono = data.monograph;
  const monoBody = mono ? `
    ${detailSection(t("indications"), Array.isArray(mono.indications) && mono.indications.length ? `<ul class="bullet-list">${mono.indications.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : para(mono.indication))}
    ${detailSection(t("pharmacology"), para(bnOr(mono, "pharmacology", mono.pharmacology)))}
    ${detailSection(t("dosageAdmin"), para(lang === "bn" && mono.bn && mono.bn.dosage ? mono.bn.dosage : mono.dosageAdult) + `<p class="muted">${esc(t("dosageNote"))}</p>`)}
    ${detailSection(t("interaction"), para(bnOr(mono, "interactions", mono.interactions)))}
    ${detailSection(t("contraindications"), para(bnOr(mono, "contraindications", mono.contraindications)))}
    ${detailSection(t("sideEffects"), para(bnOr(mono, "sideEffects", mono.sideEffects)))}
    ${detailSection(t("pregnancyLactation"), para(bnOr(mono, "pregnancy", mono.pregnancyLactation || mono.pregnancy)))}
    ${detailSection(t("precautionsWarnings"), para(bnOr(mono, "precautions", mono.precautions)))}
    ${detailSection(t("storage"), para(bnOr(mono, "storage", mono.storage)))}` : "";
  app.innerHTML = `
    <p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/search">${esc(t("navMedicines"))}</a> / ${esc(m.brand)}</p>
    <div class="detail-grid"><div>
      <article class="card">
        <div class="med-top"><div class="tile">${esc(initials(m.brand))}</div>
          <div><h1 style="margin:0">${esc(m.brand)}</h1>
          <div class="generic">${esc(t("genericLabel"))}: ${esc(m.generic)} · ${esc(m.strength)}</div>
          <div class="generic">${esc(t("manufacturerLabel"))}: ${esc(m.manufacturer)}</div>
          <span class="badge">${esc(m.form)}</span> ${m.drugClass ? `<span class="badge">${esc(m.drugClass)}</span>` : ""} <span class="badge catalog-badge">${esc(t("catalogBadge"))}</span></div>
          <button class="bookmark ${isBookmarked(m.id) ? "active" : ""}" id="bmBtn" aria-label="${esc(t("bookmark"))} ${esc(m.brand)}">★</button>
        </div>
        ${m.safetyNote ? `<p class="notice">${esc(m.safetyNote)}</p>` : ""}
        ${mono ? `<h2>${esc(t("catalogMonograph"))} — ${esc(mono.generic)}</h2>${monoBody}` : ""}
        <p class="muted" style="font-size:13px;margin-top:16px">${esc(t("catalogSourceNote"))} <a href="#/references">${esc(t("seeReferences"))}</a></p>
      </article>
      <section class="section" id="alternatives">
        <div class="section-head"><div><h2>${esc(t("alternativesTitle"))}</h2><p>${esc(t("alternatesCount", { n: data.alternativesTotal }))} · ${esc(m.generic)}</p></div></div>
        ${altTable(data.alternatives, data.cheapestId, m.id)}
      </section>
    </div>
    <aside class="card price-card">
      <div class="price-rows"><div class="price-row main"><span>${esc(t("listedPrice"))}</span><strong>${hasPrice(m.price) ? taka(m.price) : esc(t("priceNotListed"))}</strong></div></div>
      <dl class="kv">
        <dt>${esc(t("brandCol"))}</dt><dd>${esc(m.brand)}</dd>
        <dt>${esc(t("genericLabel"))}</dt><dd>${esc(m.generic)}</dd>
        <dt>${esc(t("strengthLabel"))}</dt><dd>${esc(m.strength)}</dd>
        <dt>${esc(t("formLabel"))}</dt><dd>${esc(m.form)}</dd>
        <dt>${esc(t("companyLabel"))}</dt><dd>${esc(m.manufacturer)}</dd>
      </dl>
      <p class="muted" style="font-size:13px">${esc(t("catalogSourceNote"))}</p>
      ${disclaimer()}
    </aside></div>`;
  document.getElementById("bmBtn").onclick = (e) => { toggleBookmark(m); e.currentTarget.classList.toggle("active", isBookmarked(m.id)); };
}

async function viewMedicine(id) {
  if (String(id).startsWith("cat-")) return viewCatalogMedicine(id);
  const { medicine: m, alternatives, sameClass, cheapestId } = await api("/api/medicines/" + encodeURIComponent(id));
  rememberViewed(m);
  const bnIndication = lang === "bn" && m.bn && m.bn.indication;
  const indicationsBody = bnIndication
    ? para(m.bn.indication)
    : (Array.isArray(m.indications) && m.indications.length
      ? `<ul class="bullet-list">${m.indications.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`
      : para(m.indication));
  const bnDosage = lang === "bn" && m.bn && m.bn.dosage;
  const dosageBody = (bnDosage
    ? para(m.bn.dosage)
    : `${m.dosageAdult ? `<h3>${esc(t("adultDose"))}</h3>${para(m.dosageAdult)}` : ""}${m.dosageChild ? `<h3>${esc(t("childDose"))}</h3>${para(m.dosageChild)}` : ""}`)
    + `<p class="muted">${esc(t("dosageNote"))}</p>`;
  const sideBody = para(bnOr(m, "sideEffects", m.sideEffects))
    + (m.sideEffects || (m.bn && m.bn.sideEffects) ? `<p class="muted">${esc(t("sideEffectNote"))}</p>` : "");
  app.innerHTML = `
    <p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/search">${esc(t("navMedicines"))}</a> / ${esc(m.brand)}</p>
    <div class="detail-grid">
      <div>
        <article class="card">
          <div class="med-top"><div class="tile">${esc(initials(m.brand))}</div>
            <div><h1 style="margin:0">${esc(m.brand)}</h1>
            <div class="generic">${esc(t("genericLabel"))}: <a href="#/generic/${encodeURIComponent(m.generic)}">${esc(m.generic)}</a> · ${esc(m.strength)}</div>
            <div class="generic">${esc(t("manufacturerLabel"))}: <a href="#/manufacturer/${encodeURIComponent(m.manufacturer)}">${esc(m.manufacturer)}</a></div>
            <span class="badge">${esc(m.form)}</span> <span class="badge">${esc(m.drugClass)}</span></div>
            <button class="bookmark ${isBookmarked(m.id) ? "active" : ""}" id="bmBtn" title="${esc(t("bookmark"))}" aria-label="${esc(t("bookmark"))} ${esc(m.brand)}">★</button>
          </div>
          <div class="card-actions">
            <a class="btn small" href="#/alternates/${esc(m.id)}">${esc(t("alternateBrands"))}</a>
            <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(m.generic)}">${esc(t("comparePrices"))}</a>
          </div>
          ${detailSection(t("indications"), indicationsBody)}
          ${detailSection(t("pharmacology"), para(bnOr(m, "pharmacology", m.pharmacology)))}
          ${detailSection(t("dosageAdmin"), dosageBody)}
          ${detailSection(t("interaction"), para(bnOr(m, "interactions", m.interactions)))}
          ${detailSection(t("contraindications"), para(bnOr(m, "contraindications", m.contraindications)))}
          ${detailSection(t("sideEffects"), sideBody)}
          ${detailSection(t("pregnancyLactation"), para(bnOr(m, "pregnancy", m.pregnancyLactation || m.pregnancy)))}
          ${detailSection(t("precautionsWarnings"), para(bnOr(m, "precautions", m.precautions)))}
          ${detailSection(t("storage"), para(bnOr(m, "storage", m.storage)))}
          <p class="muted" style="font-size:13px;margin-top:16px">${esc(t("detailSourceNote"))} <a href="#/references">${esc(t("seeReferences"))}</a></p>
        </article>
        <section class="section" id="alternatives">
          <div class="section-head"><div><h2>${esc(t("alternativesTitle"))}</h2><p>${esc(t("alternativesSub", { generic: m.generic }))}</p></div>
          <a class="btn small" href="#/alternates/${esc(m.id)}">${esc(t("alternateBrands"))}</a></div>
          ${altTable(alternatives, cheapestId, m.id)}
        </section>
        ${sameClass && sameClass.length ? `<section class="section"><div class="section-head"><div><h2>${esc(t("sameClass"))}</h2><p>${esc(m.drugClass)}</p></div></div>
          <div class="grid two">${sameClass.slice(0, 4).map((x) => medCard(x)).join("")}</div></section>` : ""}
      </div>
      <aside class="card price-card">
        <div class="price-rows">
          ${hasPrice(m.unitPrice) ? `<div class="price-row"><span>${esc(t("unitPrice"))}</span><strong>${taka(m.unitPrice)}</strong></div>` : ""}
          ${hasPrice(m.stripPrice) ? `<div class="price-row"><span>${esc(t("stripPrice"))}</span><strong>${taka(m.stripPrice)}</strong></div>` : ""}
          <div class="price-row main"><span>${esc(t("packPrice"))}</span><strong>${taka(m.price)}</strong></div>
        </div>
        <p class="muted" style="margin-top:2px">${esc(t("sampleDemoPrice"))} · ${esc(m.packSize || m.pack || "")}${m.pack && m.packSize && m.pack !== m.packSize ? " · " + esc(m.pack) : ""}</p>
        <dl class="kv">
          <dt>${esc(t("brandCol"))}</dt><dd>${esc(m.brand)}</dd>
          <dt>${esc(t("genericLabel"))}</dt><dd>${esc(m.generic)}</dd>
          <dt>${esc(t("strengthLabel"))}</dt><dd>${esc(m.strength)}</dd>
          <dt>${esc(t("formLabel"))}</dt><dd>${esc(m.form)}</dd>
          <dt>${esc(t("companyLabel"))}</dt><dd>${esc(m.manufacturer)}</dd>
          <dt>${esc(t("drugClassLabel"))}</dt><dd>${esc(m.drugClass)}</dd>
        </dl>
        <div class="card-actions">
          <a class="btn small" href="#/alternates/${esc(m.id)}">${esc(t("alternateBrands"))}</a>
          <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(m.generic)}">${esc(t("compareAllBrands"))}</a>
          <a class="btn small ghost-dark" href="#/generic/${encodeURIComponent(m.generic)}">${esc(t("genericPage"))}</a>
        </div>
        ${disclaimer()}
      </aside>
    </div>`;
  document.getElementById("bmBtn").onclick = (e) => { toggleBookmark(m); e.currentTarget.classList.toggle("active", isBookmarked(m.id)); };
  bindBookmarks(sameClass || []);
}

async function viewAlternates(id) {
  if (String(id).startsWith("cat-")) { location.hash = "#/medicine/" + id; return; }
  const { medicine: m, alternatives, cheapestId } = await api("/api/medicines/" + encodeURIComponent(id));
  const seen = new Set();
  const all = [m, ...(alternatives || [])].filter((x) => x && !seen.has(x.id) && seen.add(x.id));
  let sortMode = "price";
  let query = "";
  const priceOf = (x) => hasPrice(x.unitPrice) ? Number(x.unitPrice) : Number(x.price || 0);
  function render() {
    const q = query.trim().toLowerCase();
    const filtered = all.filter((x) => !q || (x.brand + " " + x.manufacturer).toLowerCase().includes(q));
    const sorter = sortMode === "name"
      ? (a, b) => a.brand.localeCompare(b.brand)
      : (a, b) => priceOf(a) - priceOf(b) || a.brand.localeCompare(b.brand);
    const same = filtered.filter((x) => x.strength === m.strength && x.form === m.form).sort(sorter);
    const other = filtered.filter((x) => !(x.strength === m.strength && x.form === m.form)).sort(sorter);
    const body = document.getElementById("altBody");
    if (!filtered.length) { body.innerHTML = `<div class="card empty">${esc(t("noAlternates"))}</div>`; return; }
    body.innerHTML =
      (same.length ? `<section class="section"><div class="section-head"><div><h2>${esc(t("sameStrengthForm"))}</h2><p>${esc(m.strength)} · ${esc(m.form)}</p></div></div>${altTable(same, cheapestId, m.id)}</section>` : "") +
      (other.length ? `<section class="section"><div class="section-head"><div><h2>${esc(t("otherStrengthForm"))}</h2></div></div>${altTable(other, cheapestId, m.id)}</section>` : "");
  }
  app.innerHTML = `
    <p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/medicine/${esc(m.id)}">${esc(m.brand)}</a> / ${esc(t("alternateBrands"))}</p>
    <h1 class="page-title">${esc(t("alternatesTitle", { generic: m.generic }))}</h1>
    <p class="muted">${esc(t("alternatesSub", { generic: m.generic }))}</p>
    <p class="muted">${esc(t("alternatesFor", { brand: m.brand, strength: m.strength, form: m.form }))} · ${esc(t("alternatesCount", { n: all.length }))}</p>
    <div class="toolbar alt-controls">
      <input id="altFilter" type="search" placeholder="${esc(t("filterAlternates"))}" aria-label="${esc(t("filterAlternates"))}">
      <button class="btn small" id="sortPrice" type="button">${esc(t("sortByPrice"))}</button>
      <button class="btn small ghost-dark" id="sortName" type="button">${esc(t("sortByName"))}</button>
      <a class="btn small ghost-dark" href="#/medicine/${esc(m.id)}">${esc(t("backToMedicine", { brand: m.brand }))}</a>
    </div>
    <div id="altBody"></div>
    ${disclaimer()}`;
  const priceBtn = document.getElementById("sortPrice");
  const nameBtn = document.getElementById("sortName");
  function setSort(mode) {
    sortMode = mode;
    priceBtn.className = "btn small" + (mode === "price" ? "" : " ghost-dark");
    nameBtn.className = "btn small" + (mode === "name" ? "" : " ghost-dark");
    render();
  }
  priceBtn.onclick = () => setSort("price");
  nameBtn.onclick = () => setSort("name");
  document.getElementById("altFilter").addEventListener("input", (e) => { query = e.target.value; render(); });
  render();
}

async function viewGenerics() {
  const { generics } = await api("/api/generics");
  app.innerHTML = `<h1 class="page-title">${esc(t("genericsTitle"))}</h1><p class="muted">${esc(t("genericsSub"))}</p>
    <div class="toolbar"><input id="gSearch" type="search" placeholder="${esc(t("filterGenerics"))}"></div>
    <div class="grid" id="gGrid"></div>${disclaimer()}`;
  const grid = document.getElementById("gGrid");
  const render = (list) => {
    grid.innerHTML = list.length ? list.map((g) => `<article class="card med-card">
      <h3><a href="#/generic/${encodeURIComponent(g.name)}">${esc(g.name)}</a></h3>
      <span class="badge">${esc(g.drugClass)}</span>
      <p class="generic">${esc(bnOr(g, "indication", g.indication))}</p>
      <div class="generic">${esc(t("brandsCount", { n: g.brands }))} · ${(g.forms || []).join(", ")}</div>
      <div class="price">${taka(g.priceMin)} – ${taka(g.priceMax)} <small>${esc(t("sampleRange"))}</small></div>
      <div class="card-actions"><a class="btn small" href="#/generic/${encodeURIComponent(g.name)}">${esc(t("viewBrands"))}</a>
      <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(g.name)}">${esc(t("compare"))}</a></div></article>`).join("")
      : `<div class="card empty">${esc(t("noGenericMatch"))}</div>`;
  };
  render(generics);
  document.getElementById("gSearch").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    render(generics.filter((g) => g.name.toLowerCase().includes(q) || g.drugClass.toLowerCase().includes(q)));
  });
}

async function viewGeneric(name) {
  const g = await api("/api/generics/" + encodeURIComponent(name));
  const firstId = g.medicines && g.medicines.length ? g.medicines[0].id : null;
  app.innerHTML = `<p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/generics">${esc(t("navGenerics"))}</a> / ${esc(g.generic)}</p>
    <h1 class="page-title">${esc(g.generic)}</h1>
    <p><span class="badge">${esc(g.drugClass)}</span></p>
    <article class="card">${para(bnOr(g, "indication", g.indication))}
      ${detailSection(t("pharmacology"), para(bnOr(g, "pharmacology", g.pharmacology)))}
      <h3>${esc(t("dosage"))}</h3>${lang === "bn" && g.bn && g.bn.dosage
        ? para(g.bn.dosage)
        : `<p><strong>${esc(t("adults"))}:</strong> ${esc(g.dosageAdult || "")}</p><p><strong>${esc(t("children"))}:</strong> ${esc(g.dosageChild || "")}</p>`}
      ${detailSection(t("interaction"), para(bnOr(g, "interactions", g.interactions)))}
      ${detailSection(t("contraindications"), para(bnOr(g, "contraindications", g.contraindications)))}
      <h3>${esc(t("sideEffects"))}</h3>${para(bnOr(g, "sideEffects", g.sideEffects))}
      <h3>${esc(t("precautions"))}</h3>${para(bnOr(g, "precautions", g.precautions))}
      <h3>${esc(t("pregnancyLactation"))}</h3>${para(bnOr(g, "pregnancy", g.pregnancyLactation || g.pregnancy))}
      ${detailSection(t("storage"), para(bnOr(g, "storage", g.storage)))}
      <p class="muted">${esc(t("sampleRangeLine"))} ${taka(g.priceMin)} – ${taka(g.priceMax)}</p>
      <div class="card-actions">
        ${firstId ? `<a class="btn small" href="#/alternates/${esc(firstId)}">${esc(t("alternateBrands"))}</a>` : ""}
        <a class="btn small ghost-dark" href="#/compare/${encodeURIComponent(g.generic)}">${esc(t("priceComparison"))}</a>
      </div></article>
    <section class="section"><div class="section-head"><div><h2>${esc(t("brandsOf", { generic: g.generic }))}</h2><p>${esc(t("lowestFirst"))}</p></div>
      ${firstId ? `<a class="btn small" href="#/alternates/${esc(firstId)}">${esc(t("alternateBrands"))}</a>` : ""}</div>
      ${altTable(g.medicines, g.cheapestId)}</section>${disclaimer()}`;
}

async function viewCompare(generic) {
  const data = await api("/api/compare/" + encodeURIComponent(generic));
  const firstId = data.comparison && data.comparison.length ? data.comparison[0].id : null;
  app.innerHTML = `<p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/generics">${esc(t("navGenerics"))}</a> / ${esc(t("compare"))}</p>
    <h1 class="page-title">${esc(t("compareTitle", { generic: data.generic }))}</h1>
    <p class="muted">${esc(t("compareSub"))}</p>
    ${firstId ? `<p><a class="btn small" href="#/alternates/${esc(firstId)}">${esc(t("alternateBrands"))}</a></p>` : ""}
    ${altTable(data.comparison, data.cheapestId)}
    <div class="grid" style="margin-top:18px">${data.comparison.map((m) => medCard(m, data.cheapestId)).join("")}</div>
    ${disclaimer()}`;
  bindBookmarks(data.comparison);
}

async function viewManufacturers() {
  const { manufacturers } = await api("/api/manufacturers");
  app.innerHTML = `<h1 class="page-title">${esc(t("manufacturersTitle"))}</h1><p class="muted">${esc(t("manufacturersSub"))}</p>
    <div class="grid">${manufacturers.map((m) => `<article class="card med-card">
      <div class="med-top"><div class="tile">${esc(initials(m.name))}</div>
      <div><h3><a href="#/manufacturer/${encodeURIComponent(m.name)}">${esc(m.name)}</a></h3>
      <div class="generic">${esc(t("medicinesCount", { n: m.medicines }))} · ${esc(t("genericsCount", { n: m.generics }))}</div></div></div>
      <div class="chips">${(m.classes || []).slice(0, 4).map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
      <div class="card-actions"><a class="btn small" href="#/manufacturer/${encodeURIComponent(m.name)}">${esc(t("viewMedicines"))}</a></div>
    </article>`).join("")}</div>${disclaimer()}`;
}

async function viewManufacturer(name) {
  const data = await api("/api/manufacturers/" + encodeURIComponent(name));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/manufacturers">${esc(t("navManufacturers"))}</a> / ${esc(data.manufacturer)}</p>
    <h1 class="page-title">${esc(data.manufacturer)}</h1>
    <p class="muted">${esc(t("inCatalogue", { n: data.total }))}</p>
    <div class="grid">${data.medicines.map((m) => medCard(m)).join("")}</div>${disclaimer()}`;
  bindBookmarks(data.medicines);
}

async function viewClasses() {
  const { classes } = await api("/api/classes");
  app.innerHTML = `<h1 class="page-title">${esc(t("classesTitle"))}</h1><p class="muted">${esc(t("classesSub"))}</p>
    <div class="grid">${classes.map((c) => `<article class="card med-card">
      <h3><a href="#/class/${encodeURIComponent(c.name)}">${esc(c.name)}</a></h3>
      <p class="generic">${esc(c.description)}</p>
      <div class="generic">${esc(t("medicinesCount", { n: c.medicines }))} · ${esc(t("genericsCount", { n: c.generics }))}</div>
      <div class="card-actions"><a class="btn small" href="#/class/${encodeURIComponent(c.name)}">${esc(t("browse"))}</a></div>
    </article>`).join("")}</div>${disclaimer()}`;
}

async function viewClass(name) {
  const data = await api("/api/classes/" + encodeURIComponent(name));
  app.innerHTML = `<p class="breadcrumb"><a href="#/">${esc(t("navHome"))}</a> / <a href="#/classes">${esc(t("navClasses"))}</a> / ${esc(data.drugClass)}</p>
    <h1 class="page-title">${esc(data.drugClass)}</h1><p class="muted">${esc(data.description)}</p>
    <p class="muted">${esc(t("medicinesCount", { n: data.total }))}</p>
    <div class="grid">${data.medicines.map((m) => medCard(m)).join("")}</div>${disclaimer()}`;
  bindBookmarks(data.medicines);
}

function viewFavorites() {
  const list = bookmarks();
  const recent = store.get("medsheba-recent", []);
  app.innerHTML = `<h1 class="page-title">${esc(t("bookmarksTitle"))}</h1>
    <p class="muted">${esc(t("bookmarksSub"))}</p>
    ${list.length ? `<div class="grid">${list.map((m) => medCard(m)).join("")}</div>` : `<div class="card empty">${esc(t("noBookmarks"))}</div>`}
    ${recent.length ? `<section class="section"><div class="section-head"><div><h2>${esc(t("recentlyViewed"))}</h2></div></div>
      <div class="grid">${recent.map((m) => medCard(m)).join("")}</div></section>` : ""}
    ${disclaimer()}`;
  bindBookmarks([...list, ...recent]);
}


/* ---------- Homepage features: new brands, jobs, videos, articles, health days ---------- */
const L = (item, field) => (lang === "bn" && item[field + "Bn"]) ? item[field + "Bn"] : (item[field + "En"] || item[field] || "");
const MONTHS_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_BN = ["জানু","ফেব্রু","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টে","অক্টো","নভে","ডিসে"];
function monthBadge(launchedAt) {
  const m = String(launchedAt || "").match(/^(\d{4})-(\d{2})$/);
  if (!m) return "";
  const names = lang === "bn" ? MONTHS_BN : MONTHS_EN;
  return names[Number(m[2]) - 1] + " '" + m[1].slice(2);
}
function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function newBrandRow(m) {
  return `<a class="feature-row" href="#/medicine/${esc(m.id)}">
    <span class="feature-main"><strong>${esc(m.brand)}</strong>
    <small>${esc(m.strength)} · ${esc(m.generic)} (${esc(m.form)})</small>
    <small class="muted">${esc(m.manufacturer)}</small></span>
    ${m.launchedAt ? `<span class="badge month-badge">${esc(monthBadge(m.launchedAt))}</span>` : ""}
  </a>`;
}
function jobRow(j) {
  return `<a class="feature-row" href="#/job/${esc(j.id)}">
    <span class="tile small-tile" aria-hidden="true">${esc(initials(j.company))}</span>
    <span class="feature-main"><small class="muted">${esc(j.company)}</small>
    <strong>${esc(L(j, "title"))}</strong>
    <small>${esc(t("deadline"))}: ${esc(fmtDate(j.deadline))} · ${esc(L(j, "location"))}</small></span>
  </a>`;
}
function videoRow(v) {
  return `<button type="button" class="feature-row video-row" data-video="${esc(v.id)}">
    <span class="video-thumb" aria-hidden="true"><span class="play">▶</span><small>${esc(v.duration || "")}</small></span>
    <span class="feature-main"><strong>${esc(L(v, "title"))}</strong>
    <small class="muted">${esc(L(v, "category"))}</small>
    <span class="badge">${esc(t("watchVideo"))}</span></span>
  </button>`;
}
function openVideoModal(v) {
  closeModal();
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.id = "videoModal";
  wrap.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="${esc(L(v, "title"))}">
    <div class="video-hero" aria-hidden="true"><span class="play big">▶</span></div>
    <h2>${esc(L(v, "title"))}</h2>
    <p class="muted">${esc(L(v, "category"))} · ${esc(v.duration || "")}</p>
    <p>${esc(L(v, "description"))}</p>
    <p class="muted">${esc(t("videoNote"))}</p>
    <div class="card-actions">
      <a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.query || L(v, "title"))}" target="_blank" rel="noopener noreferrer">${esc(t("watchOnYoutube"))}</a>
      <button type="button" class="btn ghost-dark" id="modalClose">${esc(t("close"))}</button>
    </div></div>`;
  document.body.appendChild(wrap);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) closeModal(); });
  document.getElementById("modalClose").onclick = closeModal;
}
function closeModal() {
  const el = document.getElementById("videoModal");
  if (el) el.remove();
}
function bindVideos(videos) {
  document.querySelectorAll("[data-video]").forEach((b) => {
    b.onclick = () => { const v = videos.find((x) => x.id === b.dataset.video); if (v) openVideoModal(v); };
  });
}
function articleCard(a) {
  return `<article class="card med-card article-card">
    <span class="badge">${esc(L(a, "category"))}</span>
    <h3><a href="#/article/${esc(a.id)}">${esc(L(a, "title"))}</a></h3>
    <p class="generic">${esc(L(a, "excerpt"))}</p>
    <small class="muted">${esc(fmtDate(a.date))} · ${esc(t("minRead", { n: a.readMins || 3 }))}</small>
    <div class="card-actions"><a class="btn small" href="#/article/${esc(a.id)}">${esc(t("readArticle"))}</a></div>
  </article>`;
}
function healthDayRow(d) {
  const when = d.daysUntil === 0 ? t("today") : t("inDays", { n: d.daysUntil });
  return `<div class="feature-row static">
    <span class="day-badge"><b>${d.day}</b><small>${esc((lang === "bn" ? MONTHS_BN : MONTHS_EN)[d.month - 1])}</small></span>
    <span class="feature-main"><strong>${esc(L(d, "name"))}</strong>
    <small class="muted">${esc(L(d, "note"))}</small></span>
    <span class="badge">${esc(when)}</span>
  </div>`;
}

async function viewJobs() {
  const data = await api("/api/jobs?limit=60");
  const companies = [...new Set(data.jobs.map((j) => j.company))].sort();
  const types = [...new Set(data.jobs.map((j) => j.type))].sort();
  app.innerHTML = `<h1 class="page-title">${esc(t("jobsTitle"))}</h1>
    <p class="muted">${esc(t("jobsSub"))}</p>
    <form class="toolbar" id="jobFilters">
      <input name="q" type="search" placeholder="${esc(t("filterJobs"))}" aria-label="${esc(t("search"))}">
      <select name="company" aria-label="${esc(t("companyLabel"))}"><option value="">${esc(t("allCompanies"))}</option>${companies.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select>
      <select name="type" aria-label="${esc(t("jobType"))}"><option value="">${esc(t("allTypes"))}</option>${types.map((ty) => `<option value="${esc(ty)}">${esc(ty)}</option>`).join("")}</select>
      <button class="btn" type="submit">${esc(t("search"))}</button>
    </form>
    <div class="card feature-list" id="jobList"></div>${disclaimer()}`;
  const list = document.getElementById("jobList");
  async function load() {
    const d = new FormData(document.getElementById("jobFilters"));
    const qs = new URLSearchParams({ search: d.get("q") || "", company: d.get("company") || "", type: d.get("type") || "", limit: 60 });
    const res = await api("/api/jobs?" + qs);
    list.innerHTML = res.jobs.length ? res.jobs.map(jobRow).join("") : `<p class="muted center pad">${esc(t("noJobs"))}</p>`;
  }
  document.getElementById("jobFilters").onsubmit = (e) => { e.preventDefault(); load(); };
  list.innerHTML = data.jobs.map(jobRow).join("");
}

async function viewJob(id) {
  const { job: j } = await api("/api/jobs/" + encodeURIComponent(id));
  app.innerHTML = `<p class="breadcrumb"><a href="#/jobs">${esc(t("backToJobs"))}</a></p>
    <article class="card">
      <div class="med-top"><div class="tile" aria-hidden="true">${esc(initials(j.company))}</div>
      <div><h1 class="page-title" style="margin:0">${esc(L(j, "title"))}</h1>
      <div class="generic">${esc(j.company)}</div></div></div>
      <dl class="kv" style="margin-top:16px">
        <dt>${esc(t("location"))}</dt><dd>${esc(L(j, "location"))}</dd>
        <dt>${esc(t("jobType"))}</dt><dd>${esc(lang === "bn" && j.typeBn ? j.typeBn : j.type)}</dd>
        <dt>${esc(t("deadline"))}</dt><dd>${esc(fmtDate(j.deadline))}</dd>
      </dl>
      <section class="detail-section"><h2>${esc(t("aboutRole"))}</h2><p>${esc(L(j, "description"))}</p></section>
      <section class="detail-section"><h2>${esc(t("requirements"))}</h2><p>${esc(L(j, "requirements"))}</p></section>
      <section class="detail-section"><h2>${esc(t("applyDemo"))}</h2><p class="muted">${esc(t("applyNote"))}</p></section>
    </article>${disclaimer()}`;
}

async function viewVideos() {
  const { videos } = await api("/api/videos?limit=60");
  app.innerHTML = `<h1 class="page-title">${esc(t("videosTitle"))}</h1>
    <p class="muted">${esc(t("videosSub"))}</p>
    <div class="grid">${videos.map((v) => `<article class="card med-card">${videoRow(v)}<p class="generic">${esc(L(v, "description"))}</p></article>`).join("")}</div>
    ${disclaimer()}`;
  bindVideos(videos);
}

async function viewArticles() {
  const data = await api("/api/articles?limit=60");
  const cats = [...new Set(data.articles.map((a) => a.categoryEn))].sort();
  app.innerHTML = `<h1 class="page-title">${esc(t("articlesTitle"))}</h1>
    <p class="muted">${esc(t("articlesSub"))}</p>
    <form class="toolbar" id="articleFilters">
      <select name="category" aria-label="${esc(t("allCategories"))}"><option value="">${esc(t("allCategories"))}</option>${cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select>
      <button class="btn" type="submit">${esc(t("search"))}</button>
    </form>
    <div class="grid" id="articleGrid"></div>${disclaimer()}`;
  const grid = document.getElementById("articleGrid");
  grid.innerHTML = data.articles.map(articleCard).join("");
  document.getElementById("articleFilters").onsubmit = async (e) => {
    e.preventDefault();
    const cat = new FormData(e.target).get("category") || "";
    const res = await api("/api/articles?limit=60" + (cat ? "&category=" + encodeURIComponent(cat) : ""));
    grid.innerHTML = res.articles.length ? res.articles.map(articleCard).join("") : `<div class="card empty">${esc(t("noArticles"))}</div>`;
  };
}

async function viewArticle(id) {
  const { article: a } = await api("/api/articles/" + encodeURIComponent(id));
  const body = (lang === "bn" && Array.isArray(a.bodyBn) && a.bodyBn.length) ? a.bodyBn : (a.bodyEn || []);
  app.innerHTML = `<p class="breadcrumb"><a href="#/articles">${esc(t("backToArticles"))}</a></p>
    <article class="card article-body">
      <span class="badge">${esc(L(a, "category"))}</span>
      <h1 class="page-title" style="margin-top:10px">${esc(L(a, "title"))}</h1>
      <p class="muted">${esc(fmtDate(a.date))} · ${esc(t("minRead", { n: a.readMins || 3 }))}</p>
      <p><strong>${esc(L(a, "excerpt"))}</strong></p>
      ${body.map((para) => `<p>${esc(para)}</p>`).join("")}
    </article>${disclaimer()}`;
}

async function viewHealthDays() {
  const data = await api("/api/health-days");
  const monthNames = lang === "bn" ? MONTHS_BN : MONTHS_EN;
  app.innerHTML = `<h1 class="page-title">${esc(t("healthDaysTitle"))}</h1>
    <p class="muted">${esc(t("healthDaysSub2"))}</p>
    ${data.next ? `<div class="notice"><strong>${esc(t("nextHealthDay"))}:</strong> ${esc(L(data.next, "name"))} — ${esc(fmtDate(data.next.nextDate))} (${esc(data.next.daysUntil === 0 ? t("today") : t("inDays", { n: data.next.daysUntil }))})</div>` : ""}
    <form class="toolbar" id="dayFilters">
      <select name="month" aria-label="${esc(t("allMonths"))}"><option value="">${esc(t("allMonths"))}</option>${monthNames.map((m, i) => `<option value="${i + 1}">${esc(m)}</option>`).join("")}</select>
      <button class="btn" type="submit">${esc(t("search"))}</button>
    </form>
    <div class="card feature-list" id="dayList">${data.healthDays.map(healthDayRow).join("")}</div>
    ${disclaimer()}`;
  document.getElementById("dayFilters").onsubmit = async (e) => {
    e.preventDefault();
    const month = new FormData(e.target).get("month") || "";
    const res = await api("/api/health-days" + (month ? "?month=" + month : ""));
    document.getElementById("dayList").innerHTML = res.healthDays.map(healthDayRow).join("");
  };
}

async function viewAbout() {
  const stats = await api("/api/stats").catch(() => null);
  app.innerHTML = `<h1 class="page-title">${esc(t("aboutTitle"))}</h1>
  <article class="card">
    <p>${esc(t("aboutP1"))}</p>
    ${stats && stats.medicines ? `<p>${esc(t("aboutCount", { n: stats.medicines }))}</p>` : ""}
    <p>${esc(t("aboutP2"))}</p>
    <h3>${esc(t("aboutAdminTitle"))}</h3>
    <p>${esc(t("aboutAdmin"))}</p>
  </article>
  <article class="card" style="margin-top:16px">
    <h2 style="margin-top:0">${esc(t("dataSourcesTitle"))}</h2>
    <h3>${esc(t("dsSeedTitle"))}</h3>
    <p>${esc(t("dsSeed"))}</p>
    <h3>${esc(t("dsBulkTitle"))}</h3>
    <p>${esc(t("dsBulk"))}</p>
    <p>
      <a href="https://ccds.ai/projects/BDMedData" target="_blank" rel="noopener noreferrer">BDMedData — ccds.ai</a><br>
      <a href="https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched" target="_blank" rel="noopener noreferrer">BDMedData dataset — Hugging Face (CC0)</a>
    </p>
    <h3>${esc(t("dsMonoTitle"))}</h3>
    <p>${esc(t("dsMono"))}</p>
    <p>
      <a href="https://open.fda.gov" target="_blank" rel="noopener noreferrer">openFDA</a><br>
      <a href="https://dailymed.nlm.nih.gov" target="_blank" rel="noopener noreferrer">DailyMed (NLM)</a> ·
      <a href="https://www.nlm.nih.gov/research/umls/rxnorm/index.html" target="_blank" rel="noopener noreferrer">RxNorm (NLM)</a>
    </p>
    <p class="muted">${esc(t("dsDisclaimer"))}</p>
    <p><a class="btn small" href="#/references">${esc(t("referencesTitle"))}</a></p>
  </article>${disclaimer()}`;
}

function viewReferences() {
  const sources = [
    { name: "DGDA — Directorate General of Drug Administration", url: "https://dgda.gov.bd", what: "refDgdaWhat", lic: "refDgdaLic" },
    { name: "BDMedData (CC0)", url: "https://ccds.ai/projects/BDMedData", what: "refBdmedWhat", lic: "refBdmedLic" },
    { name: "Bangladesh DGDA Medicines Enriched — Hugging Face (CC0)", url: "https://huggingface.co/datasets/medrxbangladesh/bangladesh-dgda-medicines-enriched", what: "refHfWhat", lic: "refHfLic" },
    { name: "openFDA", url: "https://open.fda.gov", what: "refFdaWhat", lic: "refFdaLic" },
    { name: "DailyMed (NLM)", url: "https://dailymed.nlm.nih.gov", what: "refDailyWhat", lic: "refDailyLic" },
    { name: "RxNorm (NLM)", url: "https://www.nlm.nih.gov/research/umls/rxnorm/", what: "refRxWhat", lic: "refRxLic" },
  ];
  app.innerHTML = `<h1 class="page-title">${esc(t("referencesTitle"))}</h1>
    <p class="muted">${esc(t("referencesSub"))}</p>
    <article class="card" style="margin-bottom:16px">
      <h3 style="margin-top:0">${esc(t("refNoteTitle"))}</h3>
      <p>${esc(t("refNote"))}</p>
      <p class="muted">${esc(t("dsDisclaimer"))}</p>
    </article>
    <div class="grid two">${sources.map((s) => `<article class="card med-card">
      <h3>${esc(s.name)}</h3>
      <p><strong>${esc(t("refProvides"))}:</strong> ${esc(t(s.what))}</p>
      <p class="generic"><strong>${esc(t("refLicense"))}:</strong> ${esc(t(s.lic))}</p>
      <div class="card-actions"><a class="btn small ghost-dark" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(t("refVisit"))} ↗</a></div>
    </article>`).join("")}</div>
    ${disclaimer()}`;
}

function viewAdmin() {
  const token = sessionStorage.getItem("medsheba-token");
  if (!token) {
    app.innerHTML = `<h1 class="page-title">${esc(t("adminLoginTitle"))}</h1>
    <article class="card" style="max-width:460px">
      <form class="form" id="loginForm">
        <label>${esc(t("email"))}<input name="email" type="email" value="admin@medsheba.app" required></label>
        <label>${esc(t("password"))}<input name="password" type="password" value="Admin@123" required></label>
        <button class="btn" type="submit">${esc(t("signIn"))}</button>
        <p class="muted">${esc(t("loginNote"))}</p>
      </form>
    </article>`;
    document.getElementById("loginForm").onsubmit = async (e) => {
      e.preventDefault();
      const d = new FormData(e.target);
      try {
        const data = await api("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: d.get("email"), password: d.get("password") }) });
        sessionStorage.setItem("medsheba-token", data.token);
        toast(t("signedIn"));
        viewAdmin();
      } catch (err) { toast(err.message); }
    };
    return;
  }
  const auth = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
  app.innerHTML = `<h1 class="page-title">${esc(t("adminTitle"))}</h1>
    <p class="muted">${esc(t("adminSub"))}</p>
    <div class="detail-grid">
      <article class="card">
        <h2 style="margin-top:0" id="formTitle">${esc(t("addMedicine"))}</h2>
        <form class="form" id="medForm">
          <input type="hidden" name="id">
          <div class="form-grid">
            <label>${esc(t("fBrand"))}<input name="brand" required></label>
            <label>${esc(t("fGeneric"))}<input name="generic" required></label>
            <label>${esc(t("fStrength"))}<input name="strength" placeholder="500 mg"></label>
            <label>${esc(t("fForm"))}<select name="form"><option>Tablet</option><option>Capsule</option><option>Syrup</option><option>Injection</option><option>Cream</option><option>Inhaler</option><option>Powder</option></select></label>
            <label>${esc(t("fManufacturer"))}<input name="manufacturer" required></label>
            <label>${esc(t("fPack"))}<input name="pack" placeholder="10 x 10 tablets"></label>
            <label>${esc(t("fPackSize"))}<input name="packSize" placeholder="100 tablets"></label>
            <label>${esc(t("fPrice"))}<input name="price" type="number" min="0" step="any" value="100"></label>
            <label>${esc(t("fUnitPrice"))}<input name="unitPrice" type="number" min="0" step="any"></label>
            <label>${esc(t("fStripPrice"))}<input name="stripPrice" type="number" min="0" step="any"></label>
            <label>${esc(t("fDrugClass"))}<input name="drugClass" placeholder="Analgesic & Antipyretic"></label>
          </div>
          <label>${esc(t("fIndication"))}<textarea name="indication" rows="2"></textarea></label>
          <label>${esc(t("fAdultDosage"))}<textarea name="dosageAdult" rows="2"></textarea></label>
          <label>${esc(t("fChildDosage"))}<textarea name="dosageChild" rows="2"></textarea></label>
          <label>${esc(t("fSideEffects"))}<textarea name="sideEffects" rows="2"></textarea></label>
          <label>${esc(t("fPrecautions"))}<textarea name="precautions" rows="2"></textarea></label>
          <label>${esc(t("fPregnancy"))}<textarea name="pregnancy" rows="2"></textarea></label>
          <label>${esc(t("fStorage"))}<input name="storage"></label>
          <div class="card-actions">
            <button class="btn" type="submit">${esc(t("saveMedicine"))}</button>
            <button class="btn ghost-dark" type="button" id="clearBtn">${esc(t("clear"))}</button>
            <button class="btn ghost-dark" type="button" id="resetBtn">${esc(t("resetData"))}</button>
            <button class="btn danger" type="button" id="logoutBtn">${esc(t("signOut"))}</button>
          </div>
        </form>
      </article>
      <article class="card">
        <h2 style="margin-top:0">${esc(t("catalogue"))}</h2>
        <div class="toolbar" style="margin:0 0 12px"><input id="adminSearch" type="search" placeholder="${esc(t("filter"))}"></div>
        <div id="adminList" class="muted">${esc(t("loadingDots"))}</div>
        <h3>${esc(t("auditLog"))}</h3><div id="auditList" class="muted">${esc(t("noChanges"))}</div>
      </article>
    </div>
    <article class="card admin-content">
      <h2 style="margin-top:0">${lang === "bn" ? "হোমপেজ কনটেন্ট — চাকরি / প্রবন্ধ / ভিডিও" : "Homepage content — jobs / articles / videos"}</h2>
      <form class="form" id="contentForm">
        <div class="form-grid">
          <label>${lang === "bn" ? "ধরন" : "Type"}<select name="kind"><option value="jobs">Jobs</option><option value="articles">Articles</option><option value="videos">Videos</option></select></label>
          <label>${lang === "bn" ? "কোম্পানি / বিভাগ" : "Company / category"}<input name="extra"></label>
          <label>Title (English)<input name="titleEn" required></label>
          <label>শিরোনাম (বাংলা)<input name="titleBn"></label>
        </div>
        <label>${lang === "bn" ? "বিবরণ" : "Description"}<textarea name="description" rows="3"></textarea></label>
        <div class="card-actions"><button class="btn" type="submit">${lang === "bn" ? "যোগ করুন" : "Add content"}</button></div>
      </form>
      <div id="contentList" class="muted" style="margin-top:14px">${esc(t("loadingDots"))}</div>
    </article>`;
  let meds = [];
  async function loadList() {
    const data = await api("/api/medicines?limit=500&sort=name");
    meds = data.medicines;
    renderList("");
    const audit = await api("/api/admin/audit", { headers: auth }).catch(() => ({ audit: [] }));
    document.getElementById("auditList").innerHTML = audit.audit.length
      ? audit.audit.slice(0, 8).map((a) => `<div>${esc(a.action)} — ${esc(a.detail)} <small>(${esc(a.by)})</small></div>`).join("")
      : esc(t("noChanges"));
  }
  function renderList(q) {
    const list = meds.filter((m) => (m.brand + m.generic + m.manufacturer).toLowerCase().includes(q.toLowerCase()));
    document.getElementById("adminList").innerHTML = list.slice(0, 30).map((m) =>
      `<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">
        <span><strong>${esc(m.brand)}</strong> <small>${esc(m.generic)} · ${taka(m.price)}</small></span>
        <span><button class="btn small ghost-dark" data-edit="${esc(m.id)}">${esc(t("edit"))}</button>
        <button class="btn small danger" data-del="${esc(m.id)}">${esc(t("delete"))}</button></span></div>`).join("") || esc(t("noMedicines"));
    document.querySelectorAll("[data-edit]").forEach((b) => (b.onclick = () => {
      const m = meds.find((x) => x.id === b.dataset.edit);
      const form = document.getElementById("medForm");
      Object.keys(m).forEach((k) => {
        if (form.elements[k] && (typeof m[k] === "string" || typeof m[k] === "number")) form.elements[k].value = m[k];
      });
      document.getElementById("formTitle").textContent = t("editMedicine", { brand: m.brand });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    document.querySelectorAll("[data-del]").forEach((b) => (b.onclick = async () => {
      if (!confirm(t("deleteConfirm"))) return;
      await api("/api/medicines/" + b.dataset.del, { method: "DELETE", headers: auth });
      toast(t("deleted")); loadList();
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
      toast(t("saved"));
      e.target.reset();
      document.getElementById("formTitle").textContent = t("addMedicine");
      loadList();
    } catch (err) { toast(err.message); }
  };
  document.getElementById("clearBtn").onclick = () => { document.getElementById("medForm").reset(); document.getElementById("formTitle").textContent = t("addMedicine"); };
  document.getElementById("resetBtn").onclick = async () => { await api("/api/admin/reset", { method: "POST", headers: auth }); toast(t("dataReset")); loadList(); };
  document.getElementById("logoutBtn").onclick = () => { sessionStorage.removeItem("medsheba-token"); viewAdmin(); };
  async function loadContent() {
    const el = document.getElementById("contentList");
    if (!el) return;
    const [jobs, articles, videos] = await Promise.all([
      api("/api/jobs?limit=60").catch(() => ({ jobs: [] })),
      api("/api/articles?limit=60").catch(() => ({ articles: [] })),
      api("/api/videos?limit=60").catch(() => ({ videos: [] })),
    ]);
    const rows = [
      ...jobs.jobs.map((j) => ["jobs", j.id, "💼 " + j.company + " — " + j.titleEn]),
      ...articles.articles.map((a) => ["articles", a.id, "📰 " + a.titleEn]),
      ...videos.videos.map((v) => ["videos", v.id, "▶ " + v.titleEn]),
    ];
    el.innerHTML = rows.map(([kind, id, label]) =>
      `<div style="display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--border)">
        <span>${esc(label)}</span>
        <button class="btn small danger" data-content-del="${esc(kind)}:${esc(id)}">${esc(t("delete"))}</button></div>`).join("") || esc(t("noMedicines"));
    el.querySelectorAll("[data-content-del]").forEach((b) => (b.onclick = async () => {
      const [kind, id] = b.dataset.contentDel.split(":");
      if (!confirm(t("deleteConfirm"))) return;
      await api("/api/" + kind + "/" + id, { method: "DELETE", headers: auth });
      toast(t("deleted")); loadContent();
    }));
  }
  document.getElementById("contentForm").onsubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target).entries());
    const kind = d.kind;
    const payload = kind === "jobs"
      ? { company: d.extra || "Demo Company", titleEn: d.titleEn, titleBn: d.titleBn, locationEn: "Dhaka", locationBn: "ঢাকা", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10), descriptionEn: d.description, descriptionBn: d.description, requirementsEn: "", requirementsBn: "" }
      : kind === "articles"
        ? { categoryEn: d.extra || "Health", categoryBn: d.extra || "স্বাস্থ্য", titleEn: d.titleEn, titleBn: d.titleBn, excerptEn: d.description, excerptBn: d.description, bodyEn: [d.description], bodyBn: [d.description], date: new Date().toISOString().slice(0, 10), readMins: 3 }
        : { categoryEn: d.extra || "Health awareness", categoryBn: d.extra || "স্বাস্থ্য সচেতনতা", titleEn: d.titleEn, titleBn: d.titleBn, descriptionEn: d.description, descriptionBn: d.description, duration: "3:00", query: d.titleEn };
    try {
      await api("/api/" + kind, { method: "POST", headers: auth, body: JSON.stringify(payload) });
      toast(t("saved")); e.target.reset(); loadContent();
    } catch (err) { toast(err.message); }
  };
  loadList();
  loadContent();
}


/* ---------- Safe health tools ---------- */
const safetyBox = () => `<div class="notice safety"><strong>${esc(t("safetyTitle"))}:</strong> ${esc(t("safetyText"))}</div>`;
const stepsBar = (labels, active) => `<div class="steps" aria-label="steps">${labels.map((s, i) =>
  `<span class="step ${i === active ? "active" : i < active ? "done" : ""}">${esc(s)}</span>`).join('<span class="step-arrow">›</span>')}</div>`;
const scrollToEl = (el) => { if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); };
const skeleton = (n = 3) => `<div class="grid">${Array.from({ length: n }, () => '<div class="card skeleton" aria-hidden="true"></div>').join("")}</div>`;

async function viewSymptoms() {
  const data = await api("/api/symptoms");
  const selected = new Set();
  const answers = {};
  let stage = 0, lastResult = null;
  const cats = [...new Set(data.symptoms.map((s) => s.categoryEn))];
  const symName = (id) => { const s = data.symptoms.find((x) => x.id === id); return s ? L(s, "name") : id; };
  app.innerHTML = `
    <h1 class="page-title">${esc(t("symptomTitle"))}</h1>
    <p class="muted">${esc(t("symptomSub"))}</p>
    ${safetyBox()}
    <div id="symSteps">${stepsBar([t("stepSymptoms"), t("stepQuestions"), t("stepResult")], 0)}</div>
    <section class="card" id="symForm">
      <h2 style="margin-top:0">${esc(t("pickSymptoms"))}</h2>
      ${cats.map((cat) => `<h3 class="sym-cat">${esc(lang === "bn" ? (data.symptoms.find((s) => s.categoryEn === cat) || {}).categoryBn || cat : cat)}</h3>
        <div class="chips">${data.symptoms.filter((s) => s.categoryEn === cat).map((s) =>
          `<button type="button" class="chip sym-chip" data-sym="${esc(s.id)}" aria-pressed="false">${esc(L(s, "name"))}</button>`).join("")}</div>`).join("")}
      <label class="field-label" for="symText">${esc(t("describeSymptoms"))}</label>
      <div class="voice-row">
        <textarea id="symText" rows="2" placeholder="${esc(t("describePh"))}"></textarea>
        <button type="button" class="btn ghost-dark" id="voiceBtn">${esc(t("voiceInput"))}</button>
      </div>
      <p class="muted" id="voiceMsg" hidden></p>
      <div class="form-grid" style="margin-top:14px">
        <label class="field-label">${esc(t("ageGroup"))}
          <select id="symAge"><option value="adult">${esc(t("ageAdult"))}</option><option value="child">${esc(t("ageChild"))}</option><option value="teen">${esc(t("ageTeen"))}</option><option value="senior">${esc(t("ageSenior"))}</option></select></label>
        <label class="field-label">${esc(t("durationDays"))}
          <input id="symDays" type="number" min="0" max="365" inputmode="numeric" placeholder="3"></label>
        <label class="field-label">${esc(t("severity"))}
          <select id="symSev"><option value="mild">${esc(t("sevMild"))}</option><option value="moderate" selected>${esc(t("sevModerate"))}</option><option value="severe">${esc(t("sevSevere"))}</option></select></label>
        <div class="flag-row">
          <label><input type="checkbox" id="flagPreg"> ${esc(t("flagPregnant"))}</label>
          <label><input type="checkbox" id="flagChronic"> ${esc(t("flagChronic"))}</label>
        </div>
      </div>
      <div class="sticky-actions">
        <button type="button" class="btn" id="symAnalyze">${esc(t("analyzeBtn"))}</button>
        <button type="button" class="btn ghost-dark" id="symClear">${esc(t("clearBtn"))}</button>
      </div>
      <p class="form-error" id="symError" hidden></p>
    </section>
    <section id="symFollow"></section>
    <section id="symResult"></section>
    ${disclaimer()}`;
  const setStage = (n) => { stage = n; document.getElementById("symSteps").innerHTML = stepsBar([t("stepSymptoms"), t("stepQuestions"), t("stepResult")], n); };
  app.querySelectorAll("[data-sym]").forEach((b) => b.onclick = () => {
    const id = b.dataset.sym;
    if (selected.has(id)) selected.delete(id); else selected.add(id);
    b.classList.toggle("selected", selected.has(id));
    b.setAttribute("aria-pressed", selected.has(id) ? "true" : "false");
  });
  document.getElementById("symClear").onclick = () => viewSymptoms();
  const voiceBtn = document.getElementById("voiceBtn");
  voiceBtn.onclick = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const msg = document.getElementById("voiceMsg");
    if (!SR) { msg.textContent = t("voiceUnsupported"); msg.hidden = false; return; }
    const rec = new SR();
    rec.lang = lang === "bn" ? "bn-BD" : "en-US";
    rec.interimResults = false;
    msg.textContent = t("voiceListening"); msg.hidden = false;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      const box = document.getElementById("symText");
      box.value = (box.value ? box.value + " " : "") + text;
      msg.hidden = true;
    };
    rec.onerror = () => { msg.textContent = t("voiceUnsupported"); };
    rec.onend = () => { if (msg.textContent === t("voiceListening")) msg.hidden = true; };
    try { rec.start(); } catch { msg.textContent = t("voiceUnsupported"); msg.hidden = false; }
  };
  async function analyze(withAnswers) {
    const text = document.getElementById("symText").value.trim();
    const err = document.getElementById("symError");
    if (!selected.size && !text) { err.textContent = t("pickAtLeastOne"); err.hidden = false; return null; }
    err.hidden = true;
    const btn = document.getElementById("symAnalyze");
    btn.disabled = true;
    try {
      return await api("/api/symptoms/analyze", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symptoms: [...selected], text,
          ageGroup: document.getElementById("symAge").value,
          durationDays: Number(document.getElementById("symDays").value) || undefined,
          severity: document.getElementById("symSev").value,
          answers: withAnswers ? answers : {},
          flags: { pregnant: document.getElementById("flagPreg").checked, chronic: document.getElementById("flagChronic").checked },
        }),
      });
    } finally { btn.disabled = false; }
  }
  function renderResult(r) {
    setStage(2);
    const strengthLabel = (s) => t(s === "strong" ? "strengthStrong" : s === "moderate" ? "strengthModerate" : "strengthPossible");
    const el = document.getElementById("symResult");
    el.innerHTML = `
      ${r.emergency ? `<div class="emergency-banner" role="alert"><strong>${esc(t("emergencyTitle"))}</strong>
        <ul>${(lang === "bn" ? r.emergencyReasonsBn : r.emergencyReasonsEn).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
      <div class="triage triage-${r.triage.level}"><strong>${esc(t("triageTitle"))}: ${esc(L(r.triage, "label"))}</strong>
        <p>${esc(L(r.triage, "advice"))}</p></div>
      ${safetyBox()}
      <h2>${esc(t("possibleCauses"))}</h2>
      <div class="grid two">${r.results.map((c) => `<article class="card med-card">
        <span class="badge">${esc(strengthLabel(c.strength))}</span>
        <h3>${esc(L(c, "name"))}</h3>
        <p class="generic"><strong>${esc(t("matchedSymptoms"))}:</strong> ${c.matched.map((id) => esc(symName(id))).join(", ")}</p>
        <p><strong>${esc(t("testsDoctorMay"))}:</strong></p>
        <ul class="bullet-list">${c.tests.map((x) => `<li><strong>${esc(L(x, "name"))}</strong> — ${esc(L(x, "purpose"))}</li>`).join("")}</ul>
        <p><strong>${esc(t("seeSpecialist"))}:</strong> ${esc(L(c, "specialist"))}</p>
        <p><strong>${esc(t("homeCare"))}:</strong> ${esc(L(c, "home"))}</p>
        <p><strong>${esc(t("medicineClasses"))}:</strong><br>
          ${c.classes.map((cl) => `<a class="chip small-chip" href="#/class/${encodeURIComponent(cl)}">${esc(cl)}</a>`).join(" ")}</p>
        <p><strong>${esc(t("redFlags"))}</strong></p>
        <ul class="bullet-list">${(lang === "bn" ? c.redFlagsBn : c.redFlagsEn).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="card-actions"><a class="btn small" href="#/hospitals?specialty=${encodeURIComponent(c.specialty)}">${esc(t("findHospitalSpecialty"))}</a></div>
      </article>`).join("")}</div>
      <p class="muted">${esc(lang === "bn" ? r.disclaimer.bn : r.disclaimer.en)}</p>`;
    scrollToEl(el);
  }
  document.getElementById("symAnalyze").onclick = async () => {
    const r = await analyze(false);
    if (!r) return;
    lastResult = r;
    const follow = document.getElementById("symFollow");
    document.getElementById("symResult").innerHTML = "";
    if (r.emergency || !r.followUpQuestions.length) { follow.innerHTML = ""; renderResult(r); return; }
    setStage(1);
    follow.innerHTML = `<section class="card">
      <h2 style="margin-top:0">${esc(t("followUpTitle"))}</h2>
      <p class="muted">${esc(t("followUpSub"))}</p>
      ${r.followUpQuestions.map((q) => `<div class="follow-q"><p>${esc(L(q, "q"))}</p>
        <div class="yn-row">
          <button type="button" class="btn small ghost-dark" data-q="${esc(q.id)}" data-v="yes">${esc(t("yes"))}</button>
          <button type="button" class="btn small ghost-dark" data-q="${esc(q.id)}" data-v="no">${esc(t("no"))}</button>
        </div></div>`).join("")}
      <div class="sticky-actions">
        <button type="button" class="btn" id="followDone">${esc(t("seeResult"))}</button>
        <button type="button" class="btn ghost-dark" id="followSkip">${esc(t("skipQuestions"))}</button>
      </div></section>`;
    follow.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => {
      answers[b.dataset.q] = b.dataset.v === "yes";
      follow.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach((x) => x.classList.toggle("selected-btn", x === b));
    });
    document.getElementById("followSkip").onclick = () => { follow.innerHTML = ""; renderResult(lastResult); };
    document.getElementById("followDone").onclick = async () => {
      const r2 = await analyze(true);
      follow.innerHTML = "";
      if (r2) renderResult(r2);
    };
    scrollToEl(follow);
  };
}

/* ---- Lab report checker with client-side OCR/PDF ---- */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}
async function ocrImage(source, onProgress) {
  await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
  const langs = lang === "bn" ? "eng+ben" : "eng";
  try {
    const { data } = await window.Tesseract.recognize(source, langs, {
      logger: (m) => { if (m.status === "recognizing text" && onProgress) onProgress(Math.round(m.progress * 100)); },
    });
    return data.text || "";
  } catch (e) {
    if (langs !== "eng") {
      const { data } = await window.Tesseract.recognize(source, "eng", {
        logger: (m) => { if (m.status === "recognizing text" && onProgress) onProgress(Math.round(m.progress * 100)); },
      });
      return data.text || "";
    }
    throw e;
  }
}
async function extractPdfText(file, onProgress) {
  await loadScript("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js");
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  const buf = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
  const pages = Math.min(3, pdf.numPages);
  let text = "";
  for (let i = 1; i <= pages; i++) {
    const page = await pdf.getPage(i);
    const tc = await page.getTextContent();
    text += tc.items.map((it) => it.str).join(" ") + "\n";
  }
  if (text.trim().length >= 40) return text;
  // Scanned PDF: render pages and OCR them on-device.
  let ocrText = "";
  for (let i = 1; i <= pages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width; canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    ocrText += await ocrImage(canvas, onProgress) + "\n";
  }
  return ocrText;
}

async function viewReportChecker() {
  const data = await api("/api/lab-tests");
  const detected = new Set();
  app.innerHTML = `
    <h1 class="page-title">${esc(t("reportTitle"))}</h1>
    <p class="muted">${esc(t("reportSub"))}</p>
    ${safetyBox()}
    <div id="repSteps">${stepsBar([t("stepUpload"), t("stepReview"), t("stepCheckResult")], 0)}</div>
    <section class="card">
      <h2 style="margin-top:0">${esc(t("uploadTitle"))}</h2>
      <p class="privacy-note">${esc(t("uploadPrivacy"))}</p>
      <div class="dropzone" id="dropzone" tabindex="0" role="button" aria-label="${esc(t("uploadTitle"))}">
        <p><strong>${esc(t("dropHere"))}</strong></p>
        <p class="muted">${esc(t("fileLimits"))}</p>
        <input type="file" id="reportFile" accept="image/jpeg,image/png,.jpg,.jpeg,.png,application/pdf,.pdf" hidden>
      </div>
      <div id="filePreview"></div>
      <div class="progress-wrap" id="ocrProgress" hidden><div class="progress-bar" id="ocrBar"></div><p class="muted" id="ocrLabel"></p></div>
      <p class="form-error" id="fileError" hidden></p>
      <label class="field-label" for="reportText">${esc(t("extractedText"))}</label>
      <textarea id="reportText" rows="5" placeholder="${esc(t("pasteReport"))}"></textarea>
      <div class="card-actions">
        <button type="button" class="btn ghost-dark" id="parseBtn">${esc(t("parseBtn"))}</button>
      </div>
      <p class="muted" id="detectMsg" hidden></p>
    </section>
    <section class="card" style="margin-top:16px">
      <h2 style="margin-top:0">${esc(t("manualEntry"))}</h2>
      <div class="form-grid" id="labFields">
        ${data.tests.map((x) => `<label class="field-label">${esc(L(x, "name"))} <small>(${esc(x.unit)} · ${x.low}–${x.high})</small>
          <span class="input-wrap"><input type="number" step="any" inputmode="decimal" data-lab="${esc(x.key)}">
          <span class="auto-badge" data-auto="${esc(x.key)}" hidden>${esc(t("autoDetected"))}</span></span></label>`).join("")}
        <label class="field-label">${esc(t("urineProtein"))}
          <select data-lab="urine_protein"><option value="">—</option><option>nil</option><option>trace</option><option>+</option><option>++</option><option>+++</option></select></label>
        <label class="field-label">${esc(t("urineSugar"))}
          <select data-lab="urine_sugar"><option value="">—</option><option>nil</option><option>trace</option><option>+</option><option>++</option><option>+++</option></select></label>
        <label class="field-label">${esc(t("heightCm"))}<input type="number" step="any" inputmode="decimal" data-lab="height_cm"></label>
        <label class="field-label">${esc(t("weightKg"))}<input type="number" step="any" inputmode="decimal" data-lab="weight_kg"></label>
      </div>
      <div class="sticky-actions">
        <button type="button" class="btn" id="checkBtn">${esc(t("checkReportBtn"))}</button>
        <button type="button" class="btn ghost-dark" id="repClear">${esc(t("clearBtn"))}</button>
      </div>
      <p class="form-error" id="repError" hidden></p>
    </section>
    <section id="repResult"></section>
    ${disclaimer()}`;
  const setStage = (n) => { document.getElementById("repSteps").innerHTML = stepsBar([t("stepUpload"), t("stepReview"), t("stepCheckResult")], n); };
  const fileInput = document.getElementById("reportFile");
  const drop = document.getElementById("dropzone");
  const fileError = document.getElementById("fileError");
  drop.onclick = () => fileInput.click();
  drop.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } };
  ["dragover", "dragenter"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("dragging"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("dragging"); }));
  drop.addEventListener("drop", (e) => { const f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleFile(f); });
  fileInput.onchange = () => { if (fileInput.files[0]) handleFile(fileInput.files[0]); };
  function showProgress(pct, label) {
    const wrap = document.getElementById("ocrProgress");
    wrap.hidden = false;
    document.getElementById("ocrBar").style.width = (pct || 0) + "%";
    document.getElementById("ocrLabel").textContent = label || t("readingFile");
  }
  function hideProgress() { document.getElementById("ocrProgress").hidden = true; }
  async function handleFile(file) {
    fileError.hidden = true;
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    const isImg = /^image\/(jpeg|png)$/.test(file.type) || /\.(jpe?g|png)$/i.test(file.name);
    if (!isPdf && !isImg) { fileError.textContent = t("fileBadType"); fileError.hidden = false; return; }
    if (file.size > 10 * 1024 * 1024) { fileError.textContent = t("fileTooBig"); fileError.hidden = false; return; }
    const preview = document.getElementById("filePreview");
    const url = isImg ? URL.createObjectURL(file) : "";
    preview.innerHTML = `<div class="file-chip">${url ? `<img src="${url}" alt="">` : "📄"}
      <span>${esc(file.name)}</span>
      <button type="button" class="btn small ghost-dark" id="removeFile">${esc(t("removeFile"))}</button></div>`;
    document.getElementById("removeFile").onclick = () => {
      preview.innerHTML = ""; fileInput.value = "";
      if (url) URL.revokeObjectURL(url);
    };
    showProgress(5, t("readingFile"));
    try {
      const onP = (n) => showProgress(Math.max(5, n), t("ocrProgress", { n }));
      const text = isPdf ? await extractPdfText(file, onP) : await ocrImage(file, onP);
      hideProgress();
      if (!text.trim()) throw new Error("empty");
      document.getElementById("reportText").value = text.trim();
      await parseAndPrefill();
    } catch (e) {
      hideProgress();
      fileError.textContent = /load|script|network/i.test(String(e && e.message)) ? t("cdnFailed") : t("ocrFailed");
      fileError.hidden = false;
    }
  }
  async function parseAndPrefill() {
    const text = document.getElementById("reportText").value.trim();
    const msg = document.getElementById("detectMsg");
    if (!text) { msg.textContent = t("noDetected"); msg.hidden = false; return; }
    const parsed = await api("/api/report-parse", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }),
    });
    detected.clear();
    for (const [key, value] of Object.entries(parsed.values || {})) {
      const input = app.querySelector(`[data-lab="${key}"]`);
      if (input) { input.value = value; detected.add(key); }
    }
    app.querySelectorAll("[data-auto]").forEach((b) => { b.hidden = !detected.has(b.dataset.auto); });
    msg.textContent = detected.size ? t("detectedValues", { n: detected.size }) : t("noDetected");
    msg.hidden = false;
    setStage(1);
    scrollToEl(document.getElementById("labFields"));
  }
  document.getElementById("parseBtn").onclick = parseAndPrefill;
  document.getElementById("repClear").onclick = () => viewReportChecker();
  document.getElementById("checkBtn").onclick = async () => {
    const values = {};
    app.querySelectorAll("[data-lab]").forEach((input) => {
      const v = input.value.trim();
      if (v !== "") values[input.dataset.lab] = input.tagName === "SELECT" ? v : Number(v);
    });
    const err = document.getElementById("repError");
    if (!Object.keys(values).length) { err.textContent = t("enterAtLeastOne"); err.hidden = false; return; }
    err.hidden = true;
    const r = await api("/api/report-check", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ values }),
    });
    setStage(2);
    const statusLabel = (s) => t(s === "low" ? "statusLow" : s === "high" ? "statusHigh" : s === "critical" ? "statusCritical" : "statusNormal");
    const el = document.getElementById("repResult");
    el.innerHTML = `
      <div class="triage triage-${r.urgency >= 3 ? 3 : r.urgency === 2 ? 2 : r.summary.abnormal ? 1 : 0}">
        <strong>${esc(t("reportSummary", r.summary))}</strong>
        <p>${esc(t("reportCaution"))}</p></div>
      ${safetyBox()}
      <div class="grid two">${r.results.map((x) => `<article class="card med-card status-${x.status}">
        <span class="badge status-badge-${x.status}">${esc(statusLabel(x.status))}</span>
        ${detected.has(x.key) ? `<span class="badge">${esc(t("autoDetected"))}</span>` : ""}
        <h3>${esc(L(x, "name"))}: ${esc(x.value)} ${esc(x.unit || "")}</h3>
        ${x.low !== undefined && x.low !== null ? `<p class="generic">${esc(t("refRange"))}: ${x.low}–${x.high} ${esc(x.unit || "")}</p>` : ""}
        <p>${esc(L(x, "explanation"))}</p>
        <p><strong>${esc(t("seeSpecialist"))}:</strong> ${esc(L(x, "specialist"))}</p>
        <p><strong>${esc(t("nextSteps"))}:</strong> ${esc(L(x, "next"))}</p>
        ${x.specialty ? `<div class="card-actions"><a class="btn small" href="#/hospitals?specialty=${encodeURIComponent(x.specialty)}">${esc(t("findHospitalSpecialty"))}</a></div>` : ""}
      </article>`).join("")}</div>
      <p class="muted">${esc(lang === "bn" ? r.disclaimer.bn : r.disclaimer.en)}</p>`;
    scrollToEl(el);
  };
}

async function viewHospitals(params) {
  let coords = null;
  const state = { division: "", district: "", type: "", specialty: params.get("specialty") || "", search: "" };
  app.innerHTML = `
    <h1 class="page-title">${esc(t("hospitalsTitle"))}</h1>
    <p class="muted">${esc(t("hospitalsSub"))}</p>
    <div class="notice">${esc(t("hospitalNote"))}</div>
    <form class="toolbar" id="hospFilters">
      <input id="hospSearch" type="search" placeholder="${esc(t("searchHospital"))}" aria-label="${esc(t("searchHospital"))}">
      <select id="hospDivision"><option value="">${esc(t("allDivisions"))}</option></select>
      <select id="hospDistrict"><option value="">${esc(t("allDistricts"))}</option></select>
      <select id="hospType"><option value="">${esc(t("allTypes"))}</option>
        <option value="govt">${esc(t("govt"))}</option><option value="private">${esc(t("privateH"))}</option></select>
      <select id="hospSpecialty"><option value="">${esc(t("allSpecialties"))}</option></select>
      <button type="button" class="btn ghost-dark" id="nearBtn">${esc(t("nearMe"))}</button>
    </form>
    <p class="muted" id="geoMsg" hidden></p>
    <p class="muted" id="hospCount"></p>
    <div id="hospList">${skeleton()}</div>
    ${disclaimer()}`;
  let metaLoaded = false;
  async function load() {
    const qs = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => { if (v) qs.set(k, v); });
    if (coords) { qs.set("lat", coords.lat); qs.set("lng", coords.lng); }
    const data = await api("/api/hospitals?" + qs.toString());
    if (!metaLoaded) {
      metaLoaded = true;
      const divSel = document.getElementById("hospDivision");
      data.divisions.forEach((d) => divSel.insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`));
      const distSel = document.getElementById("hospDistrict");
      data.districts.forEach((d) => distSel.insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`));
      const specSel = document.getElementById("hospSpecialty");
      data.specialties.forEach((s) => specSel.insertAdjacentHTML("beforeend",
        `<option value="${esc(s.key)}" ${state.specialty === s.key ? "selected" : ""}>${esc(L(s, "name"))}</option>`));
    }
    const specName = (key) => { const s = data.specialties.find((x) => x.key === key); return s ? L(s, "name") : key; };
    document.getElementById("hospCount").textContent = t("foundCount", { n: data.total }).replace(/medicine\(s\)|ওষুধ/, lang === "bn" ? "হাসপাতাল" : "hospital(s)");
    document.getElementById("hospList").innerHTML = data.hospitals.length
      ? `<div class="grid">${data.hospitals.map((h) => `<article class="card med-card">
          <span class="badge">${esc(h.type === "govt" ? t("govt") : t("privateH"))}</span>
          ${h.emergency ? `<span class="badge cheapest">${esc(t("emergencyDept"))}</span>` : ""}
          <h3>${esc(L(h, "name"))}</h3>
          <p class="generic">${esc(L(h, "area"))} · ${esc(h.district)}, ${esc(h.division)}</p>
          ${h.distanceKm !== undefined && h.distanceKm !== null ? `<p class="generic">📍 ${esc(t("kmAway", { n: h.distanceKm }))}</p>` : ""}
          <p>${h.specialties.slice(0, 6).map((s) => `<span class="chip small-chip">${esc(specName(s))}</span>`).join(" ")}</p>
        </article>`).join("")}</div>`
      : `<div class="card empty">${esc(t("noHospitals"))}</div>`;
  }
  let debounce;
  document.getElementById("hospSearch").addEventListener("input", (e) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { state.search = e.target.value.trim(); load(); }, 250);
  });
  [["hospDivision", "division"], ["hospDistrict", "district"], ["hospType", "type"], ["hospSpecialty", "specialty"]]
    .forEach(([id, key]) => { document.getElementById(id).onchange = (e) => { state[key] = e.target.value; load(); }; });
  document.getElementById("nearBtn").onclick = () => {
    const msg = document.getElementById("geoMsg");
    if (!navigator.geolocation) { msg.textContent = t("geoDenied"); msg.hidden = false; return; }
    msg.textContent = t("locating"); msg.hidden = false;
    navigator.geolocation.getCurrentPosition(
      (pos) => { coords = { lat: pos.coords.latitude, lng: pos.coords.longitude }; msg.hidden = true; load(); },
      () => { msg.textContent = t("geoDenied"); msg.hidden = false; },
      { timeout: 8000 }
    );
  };
  await load();
}

async function viewInteractions() {
  const selected = [];
  app.innerHTML = `
    <h1 class="page-title">${esc(t("interactionsTitle"))}</h1>
    <p class="muted">${esc(t("interactionsSub"))}</p>
    ${safetyBox()}
    <section class="card">
      <div class="search-box" style="max-width:none">
        <input id="intSearch" type="search" class="big-input" placeholder="${esc(t("addMedicinePh"))}" autocomplete="off">
        <div class="suggest" id="intSuggest" hidden></div>
      </div>
      <h3>${esc(t("selectedMedicines"))}</h3>
      <div class="chips" id="intSelected"></div>
      <div class="sticky-actions">
        <button type="button" class="btn" id="intCheck">${esc(t("checkInteractionsBtn"))}</button>
        <button type="button" class="btn ghost-dark" id="intClear">${esc(t("clearBtn"))}</button>
      </div>
      <p class="form-error" id="intError" hidden></p>
    </section>
    <section id="intResult"></section>
    ${disclaimer()}`;
  const renderSelected = () => {
    document.getElementById("intSelected").innerHTML = selected.map((m, i) =>
      `<span class="chip selected-chip">${esc(m.brand)} <small>${esc(m.generic)}</small>
       <button type="button" data-remove="${i}" aria-label="Remove ${esc(m.brand)}">×</button></span>`).join("");
    app.querySelectorAll("[data-remove]").forEach((b) => b.onclick = () => { selected.splice(Number(b.dataset.remove), 1); renderSelected(); });
  };
  const input = document.getElementById("intSearch");
  const suggest = document.getElementById("intSuggest");
  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const q = input.value.trim();
      if (q.length < 2) { suggest.hidden = true; return; }
      const data = await api("/api/medicines?search=" + encodeURIComponent(q) + "&limit=8");
      // Also allow free-text generics not in catalogue (e.g. Warfarin, Alcohol).
      const free = { id: "free-" + q.toLowerCase(), brand: q, generic: q, drugClass: "" };
      const items = [...data.medicines, free];
      suggest.innerHTML = items.map((m, i) =>
        `<button data-i="${i}"><span>${esc(m.brand)} <small>${esc(m.generic)} ${esc(m.strength || "")}</small></span><small>+</small></button>`).join("");
      suggest.hidden = false;
      suggest.querySelectorAll("button").forEach((b) => b.onclick = () => {
        const m = items[Number(b.dataset.i)];
        if (!selected.some((x) => x.id === m.id)) selected.push({ id: m.id, brand: m.brand, generic: m.generic, drugClass: m.drugClass || "" });
        input.value = ""; suggest.hidden = true; renderSelected();
      });
    }, 220);
  });
  document.getElementById("intClear").onclick = () => { selected.length = 0; renderSelected(); document.getElementById("intResult").innerHTML = ""; };
  document.getElementById("intCheck").onclick = async () => {
    const err = document.getElementById("intError");
    if (selected.length < 2) { err.textContent = t("pickTwo"); err.hidden = false; return; }
    err.hidden = true;
    const r = await api("/api/interactions/check", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: selected }),
    });
    const sevLabel = (s) => t(s === "high" ? "severityHigh" : s === "moderate" ? "severityModerate" : "severityCaution");
    const el = document.getElementById("intResult");
    el.innerHTML = `
      ${r.duplicates.map((d) => `<div class="emergency-banner warn-banner" role="alert">
        <strong>⚠ ${esc(t("duplicateWarning"))}: ${esc(d.brands.join(" + "))}</strong>
        <p>${esc(t("duplicateText", { generic: d.generic }))}</p></div>`).join("")}
      ${r.warnings.length ? `<div class="grid two">${r.warnings.map((w) => `<article class="card med-card status-${w.severity === "high" ? "critical" : w.severity === "moderate" ? "high" : "low"}">
        <span class="badge">${esc(sevLabel(w.severity))}</span>
        <h3>${esc(L(w, "title"))}</h3>
        <p class="generic">${esc((w.pair || []).join(" + "))}</p>
        <p>${esc(L(w, "info"))}</p>
        <p><strong>${esc(L(w, "advice"))}</strong></p>
      </article>`).join("")}</div>`
      : `<div class="notice">${esc(t("noWarnings"))}</div>`}
      ${safetyBox()}
      <p class="muted">${esc(lang === "bn" ? r.disclaimer.bn : r.disclaimer.en)}</p>`;
    scrollToEl(el);
  };
}

async function viewFirstAid() {
  const data = await api("/api/first-aid");
  app.innerHTML = `
    <h1 class="page-title">${esc(t("firstAidTitle"))}</h1>
    <p class="muted">${esc(t("firstAidSub"))}</p>
    <div class="emergency-banner" role="alert"><strong>🚨 ${esc(t("firstAidEmergency"))}</strong></div>
    <div class="grid two">${data.topics.map((x) => `<article class="card med-card">
      <h3>${esc(x.icon || "⛑")} ${esc(L(x, "title"))}</h3>
      <p><strong>${esc(t("doSteps"))}:</strong></p>
      <ol class="bullet-list">${(lang === "bn" ? x.stepsBn : x.stepsEn).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      <p><strong>${esc(t("dontDo"))}:</strong></p>
      <ul class="bullet-list">${(lang === "bn" ? x.dontBn : x.dontEn).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <p><strong>${esc(t("whenHospital"))}:</strong> ${esc(L(x, "hospital"))}</p>
    </article>`).join("")}</div>
    ${safetyBox()}${disclaimer()}`;
}

function viewCalculators() {
  app.innerHTML = `
    <h1 class="page-title">${esc(t("calculatorsTitle"))}</h1>
    <p class="muted">${esc(t("calculatorsSub"))}</p>
    ${safetyBox()}
    <div class="grid two">
      <section class="card">
        <h2 style="margin-top:0">${esc(t("calcBmi"))} · ${esc(t("calcWater"))}</h2>
        <div class="form-grid">
          <label class="field-label">${esc(t("heightCm"))}<input id="calcHeight" type="number" step="any" inputmode="decimal" placeholder="170"></label>
          <label class="field-label">${esc(t("weightKg"))}<input id="calcWeight" type="number" step="any" inputmode="decimal" placeholder="65"></label>
        </div>
        <div class="card-actions"><button type="button" class="btn" id="calcBtn">${esc(t("calculate"))}</button></div>
        <div id="calcOut"></div>
      </section>
      <section class="card">
        <h2 style="margin-top:0">${esc(t("calcDue"))}</h2>
        <label class="field-label">${esc(t("lmpDate"))}<input id="calcLmp" type="date"></label>
        <div class="card-actions"><button type="button" class="btn" id="dueBtn">${esc(t("calculate"))}</button></div>
        <div id="dueOut"></div>
      </section>
    </div>
    ${disclaimer()}`;
  document.getElementById("calcBtn").onclick = async () => {
    const r = await api("/api/calculators", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ heightCm: Number(document.getElementById("calcHeight").value), weightKg: Number(document.getElementById("calcWeight").value) }),
    });
    const out = document.getElementById("calcOut");
    if (!r.bmi) { out.innerHTML = `<p class="form-error">${esc(t("calcInvalid"))}</p>`; return; }
    out.innerHTML = `<p><strong>${esc(t("bmiResult", { v: r.bmi.value, cat: L(r.bmi, "category") }))}</strong></p>
      ${r.idealWeight ? `<p>${esc(t("idealRange", { min: r.idealWeight.minKg, max: r.idealWeight.maxKg }))}</p>` : ""}
      ${r.waterIntake ? `<p>${esc(t("waterResult", { liters: r.waterIntake.liters, glasses: r.waterIntake.glasses }))}</p>` : ""}`;
  };
  document.getElementById("dueBtn").onclick = async () => {
    const lmp = document.getElementById("calcLmp").value;
    const r = await api("/api/calculators", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lmp }),
    });
    const out = document.getElementById("dueOut");
    if (!r.dueDate) { out.innerHTML = `<p class="form-error">${esc(t("calcInvalid"))}</p>`; return; }
    out.innerHTML = `<p><strong>${esc(t("dueResult", { date: fmtDate(r.dueDate.dueISO), weeks: r.dueDate.weeksPregnant }))}</strong></p>`;
  };
}


async function router() {
  const hash = location.hash.slice(1) || "/";
  const [pathPart, queryPart] = hash.split("?");
  const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
  const params = new URLSearchParams(queryPart || "");
  window.scrollTo(0, 0);
  app.classList.remove("view-in"); void app.offsetWidth; app.classList.add("view-in");
  try {
    if (!parts.length) return await viewHome();
    if (parts[0] === "search") return await viewSearch(params);
    if (parts[0] === "medicine") return await viewMedicine(parts[1]);
    if (parts[0] === "alternates") return await viewAlternates(parts[1]);
    if (parts[0] === "generics") return await viewGenerics();
    if (parts[0] === "generic") return await viewGeneric(parts.slice(1).join("/"));
    if (parts[0] === "compare") return await viewCompare(parts.slice(1).join("/"));
    if (parts[0] === "manufacturers") return await viewManufacturers();
    if (parts[0] === "manufacturer") return await viewManufacturer(parts.slice(1).join("/"));
    if (parts[0] === "classes") return await viewClasses();
    if (parts[0] === "class") return await viewClass(parts.slice(1).join("/"));
    if (parts[0] === "jobs") return await viewJobs();
    if (parts[0] === "job") return await viewJob(parts[1]);
    if (parts[0] === "videos") return await viewVideos();
    if (parts[0] === "articles") return await viewArticles();
    if (parts[0] === "article") return await viewArticle(parts[1]);
    if (parts[0] === "health-days") return await viewHealthDays();
    if (parts[0] === "symptoms") return await viewSymptoms();
    if (parts[0] === "report-checker") return await viewReportChecker();
    if (parts[0] === "hospitals") return await viewHospitals(params);
    if (parts[0] === "interactions") return await viewInteractions();
    if (parts[0] === "first-aid") return await viewFirstAid();
    if (parts[0] === "calculators") return viewCalculators();
    if (parts[0] === "favorites") return viewFavorites();
    if (parts[0] === "about") return await viewAbout();
    if (parts[0] === "references") return viewReferences();
    if (parts[0] === "admin") return viewAdmin();
    app.innerHTML = `<div class="card empty" style="margin-top:30px">${esc(t("pageNotFound"))} <a href="#/">${esc(t("goHome"))}</a></div>`;
  } catch (err) {
    app.innerHTML = `<div class="card empty" style="margin-top:30px">${esc(err.message)}. <a href="#/">${esc(t("goHome"))}</a></div>`;
  }
}

const savedTheme = localStorage.getItem("medsheba-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
document.getElementById("themeBtn").onclick = () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("medsheba-theme", next);
};
document.querySelectorAll(".lang-btn").forEach((b) => { b.onclick = () => setLang(b.dataset.lang); });
applyLang();

// Header: More dropdown + mobile drawer + active link
(function initHeader() {
  const moreBtn = document.getElementById("moreBtn");
  const moreMenu = document.getElementById("moreMenu");
  const burger = document.getElementById("burgerBtn");
  const drawer = document.getElementById("mobileDrawer");
  function closeMore() { if (moreMenu) { moreMenu.hidden = true; moreBtn.setAttribute("aria-expanded", "false"); } }
  if (moreBtn && moreMenu) {
    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = moreMenu.hidden;
      moreMenu.hidden = !open;
      moreBtn.setAttribute("aria-expanded", String(open));
    });
    moreMenu.addEventListener("click", () => closeMore());
    document.addEventListener("click", (e) => { if (!moreMenu.contains(e.target)) closeMore(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMore(); closeDrawer(); } });
  }
  function closeDrawer() {
    if (drawer) { drawer.classList.remove("open"); drawer.hidden = true; burger.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); }
  }
  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      requestAnimationFrame(() => drawer.classList.toggle("open", open));
      burger.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("drawer-open", open);
    });
    drawer.addEventListener("click", (e) => { if (e.target.closest("a") || e.target.id === "drawerBackdrop") closeDrawer(); });
  }
  function markActive() {
    const hash = location.hash || "#/";
    document.querySelectorAll(".main-nav a, .more-menu a, .mobile-drawer a").forEach((a) => {
      const href = a.getAttribute("href");
      a.classList.toggle("active", href === hash || (href !== "#/" && hash.startsWith(href)));
    });
  }
  window.addEventListener("hashchange", markActive);
  markActive();
})();

window.addEventListener("hashchange", router);
router();
