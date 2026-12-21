// MedSheba homepage content seeds — all original demo content written for this
// project. Job posts are fictional/demo listings (company names are factual
// identifiers), videos link out to YouTube search, articles are own writing,
// and health days are well-known WHO observance dates. Nothing is copied
// from MedEx or any other website.

"use strict";

function daysFromNow(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildJobs() {
  return [
    { id: "job-square-mio", company: "Square Pharmaceuticals", titleEn: "Medical Information Officer", titleBn: "মেডিকেল ইনফরমেশন অফিসার", locationEn: "Dhaka (field based)", locationBn: "ঢাকা (মাঠপর্যায়ে)", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(14), descriptionEn: "Share product information with doctors and pharmacies, keep visit records, and support the sales team with territory updates. Demo listing for this portfolio project.", descriptionBn: "চিকিৎসক ও ফার্মেসিতে পণ্যের তথ্য পৌঁছে দেওয়া, ভিজিটের রেকর্ড রাখা এবং এলাকার হালনাগাদ দিয়ে বিক্রয় দলকে সহায়তা করা। এই পোর্টফোলিও প্রকল্পের ডেমো বিজ্ঞপ্তি।", requirementsEn: "Bachelor degree in any discipline; good Bangla and English communication; willingness to travel within the assigned territory.", requirementsBn: "যেকোনো বিষয়ে স্নাতক; বাংলা ও ইংরেজিতে ভালো যোগাযোগ; নির্ধারিত এলাকায় ভ্রমণে আগ্রহ।" },
    { id: "job-beximco-qa", company: "Beximco Pharmaceuticals", titleEn: "QA Officer / Sr. QA Officer", titleBn: "কিউএ অফিসার / সিনিয়র কিউএ অফিসার", locationEn: "Tongi, Gazipur", locationBn: "টঙ্গী, গাজীপুর", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(11), descriptionEn: "Review batch documentation, support deviation and change-control activities, and help keep production records audit-ready. Demo listing.", descriptionBn: "ব্যাচ নথি পর্যালোচনা, বিচ্যুতি ও পরিবর্তন-নিয়ন্ত্রণে সহায়তা এবং উৎপাদন রেকর্ড অডিটের জন্য প্রস্তুত রাখা। ডেমো বিজ্ঞপ্তি।", requirementsEn: "B.Pharm or M.Pharm; familiarity with GMP documentation; attention to detail.", requirementsBn: "বি.ফার্ম বা এম.ফার্ম; জিএমপি নথির সঙ্গে পরিচিতি; খুঁটিনাটিতে মনোযোগ।" },
    { id: "job-incepta-production", company: "Incepta Pharmaceuticals", titleEn: "Executive — Production", titleBn: "এক্সিকিউটিভ — উৎপাদন", locationEn: "Savar, Dhaka", locationBn: "সাভার, ঢাকা", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(18), descriptionEn: "Supervise a production line shift, monitor output against plan, and coordinate with quality and maintenance teams. Demo listing.", descriptionBn: "উৎপাদন লাইনের শিফট তদারকি, পরিকল্পনার বিপরীতে আউটপুট পর্যবেক্ষণ এবং মান ও রক্ষণাবেক্ষণ দলের সঙ্গে সমন্বয়। ডেমো বিজ্ঞপ্তি।", requirementsEn: "B.Pharm / chemical engineering background; shift-work readiness; basic computer skills.", requirementsBn: "বি.ফার্ম / কেমিক্যাল ইঞ্জিনিয়ারিং পটভূমি; শিফটে কাজের প্রস্তুতি; প্রাথমিক কম্পিউটার দক্ষতা।" },
    { id: "job-renata-regulatory", company: "Renata PLC", titleEn: "Regulatory Affairs Executive", titleBn: "রেগুলেটরি অ্যাফেয়ার্স এক্সিকিউটিভ", locationEn: "Mirpur, Dhaka", locationBn: "মিরপুর, ঢাকা", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(21), descriptionEn: "Prepare registration dossiers, track renewal timelines, and coordinate with the drug administration office. Demo listing.", descriptionBn: "নিবন্ধনের নথি তৈরি, নবায়নের সময়সূচি অনুসরণ এবং ওষুধ প্রশাসনের সঙ্গে সমন্বয়। ডেমো বিজ্ঞপ্তি।", requirementsEn: "B.Pharm; careful documentation habits; English writing skills.", requirementsBn: "বি.ফার্ম; যত্নশীল নথি তৈরির অভ্যাস; ইংরেজি লেখার দক্ষতা।" },
    { id: "job-eskayef-micro", company: "Eskayef Pharmaceuticals", titleEn: "Microbiology Analyst", titleBn: "মাইক্রোবায়োলজি অ্যানালিস্ট", locationEn: "Tongi, Gazipur", locationBn: "টঙ্গী, গাজীপুর", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(9), descriptionEn: "Perform microbial limit and sterility-support tests, record results, and maintain lab logbooks. Demo listing.", descriptionBn: "মাইক্রোবিয়াল লিমিট ও জীবাণুমুক্ততা-সহায়ক পরীক্ষা, ফলাফল রেকর্ড এবং ল্যাব লগবই রক্ষণাবেক্ষণ। ডেমো বিজ্ঞপ্তি।", requirementsEn: "B.Sc/M.Sc in microbiology; aseptic technique awareness.", requirementsBn: "মাইক্রোবায়োলজিতে বি.এসসি/এম.এসসি; অ্যাসেপটিক কৌশল সম্পর্কে ধারণা।" },
    { id: "job-aci-supply", company: "ACI Limited", titleEn: "Supply Chain Officer", titleBn: "সাপ্লাই চেইন অফিসার", locationEn: "Tejgaon, Dhaka", locationBn: "তেজগাঁও, ঢাকা", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(16), descriptionEn: "Follow purchase orders, track inbound raw materials, and update inventory reports for planning. Demo listing.", descriptionBn: "ক্রয়াদেশ অনুসরণ, কাঁচামালের আগমন পর্যবেক্ষণ এবং পরিকল্পনার জন্য মজুত প্রতিবেদন হালনাগাদ। ডেমো বিজ্ঞপ্তি।", requirementsEn: "Bachelor degree; spreadsheet skills; vendor communication experience is a plus.", requirementsBn: "স্নাতক ডিগ্রি; স্প্রেডশিট দক্ষতা; বিক্রেতার সঙ্গে যোগাযোগের অভিজ্ঞতা বাড়তি সুবিধা।" },
    { id: "job-opsonin-pharmacist", company: "Opsonin Pharma", titleEn: "Hospital Pharmacist (Demo)", titleBn: "হাসপাতাল ফার্মাসিস্ট (ডেমো)", locationEn: "Barishal", locationBn: "বরিশাল", type: "Contract", typeBn: "চুক্তিভিত্তিক", deadline: daysFromNow(12), descriptionEn: "Check prescriptions, counsel patients on medicine use, and support ward stock management. Demo listing.", descriptionBn: "প্রেসক্রিপশন যাচাই, রোগীকে ওষুধ ব্যবহারে পরামর্শ এবং ওয়ার্ডের মজুত ব্যবস্থাপনায় সহায়তা। ডেমো বিজ্ঞপ্তি।", requirementsEn: "B.Pharm with registration; patient-counselling mindset.", requirementsBn: "নিবন্ধনসহ বি.ফার্ম; রোগীকে পরামর্শ দেওয়ার মানসিকতা।" },
    { id: "job-healthcare-sales", company: "Healthcare Pharmaceuticals", titleEn: "Territory Sales Executive", titleBn: "টেরিটরি সেলস এক্সিকিউটিভ", locationEn: "Chattogram", locationBn: "চট্টগ্রাম", type: "Full-time", typeBn: "পূর্ণকালীন", deadline: daysFromNow(20), descriptionEn: "Build pharmacy relationships, ensure product availability, and report market feedback weekly. Demo listing.", descriptionBn: "ফার্মেসির সঙ্গে সম্পর্ক গড়া, পণ্যের প্রাপ্যতা নিশ্চিত করা এবং সাপ্তাহিক বাজার প্রতিক্রিয়া জানানো। ডেমো বিজ্ঞপ্তি।", requirementsEn: "Bachelor degree; local area knowledge; target-oriented attitude.", requirementsBn: "স্নাতক ডিগ্রি; স্থানীয় এলাকা সম্পর্কে ধারণা; লক্ষ্যভিত্তিক মনোভাব।" },
  ];
}

function buildVideos() {
  return [
    { id: "video-antibiotic", titleEn: "Why finishing an antibiotic course matters", titleBn: "অ্যান্টিবায়োটিকের কোর্স শেষ করা কেন জরুরি", categoryEn: "Medicine safety", categoryBn: "ওষুধের নিরাপত্তা", duration: "4:32", descriptionEn: "How stopping antibiotics early can bring infection back and feed resistance — and what to do if you miss a dose.", descriptionBn: "মাঝপথে অ্যান্টিবায়োটিক বন্ধ করলে সংক্রমণ ফিরতে পারে ও প্রতিরোধ বাড়তে পারে — ডোজ মিস হলে কী করবেন।", query: "antibiotic course finish resistance awareness" },
    { id: "video-generic", titleEn: "Brand vs generic: what is the difference?", titleBn: "ব্র্যান্ড বনাম জেনেরিক: পার্থক্য কোথায়?", categoryEn: "Medicine basics", categoryBn: "ওষুধের মূল ধারণা", duration: "5:10", descriptionEn: "Same active ingredient, different brand names and prices. How to read a strip and compare generics safely.", descriptionBn: "একই কার্যকর উপাদান, ভিন্ন ব্র্যান্ড নাম ও দাম। স্ট্রিপ পড়ে নিরাপদে জেনেরিক তুলনা করার উপায়।", query: "brand vs generic medicine difference" },
    { id: "video-paracetamol", titleEn: "Paracetamol: safe dose and common mistakes", titleBn: "প্যারাসিটামল: নিরাপদ মাত্রা ও সাধারণ ভুল", categoryEn: "Medicine safety", categoryBn: "ওষুধের নিরাপত্তা", duration: "3:48", descriptionEn: "Maximum daily dose, hidden paracetamol in cold medicines, and why more is not better for fever.", descriptionBn: "দৈনিক সর্বোচ্চ মাত্রা, ঠান্ডার ওষুধে লুকানো প্যারাসিটামল এবং জ্বরে বেশি খাওয়া কেন ভালো নয়।", query: "paracetamol safe dose maximum" },
    { id: "video-inhaler", titleEn: "Using an inhaler the right way", titleBn: "সঠিকভাবে ইনহেলার ব্যবহার", categoryEn: "Asthma care", categoryBn: "অ্যাজমা যত্ন", duration: "6:05", descriptionEn: "Spacer technique, rinsing after preventer inhalers, and signs that asthma control needs a review.", descriptionBn: "স্পেসার কৌশল, প্রিভেন্টার ইনহেলারের পর মুখ ধোয়া এবং অ্যাজমা নিয়ন্ত্রণ পর্যালোচনার লক্ষণ।", query: "how to use inhaler spacer technique asthma" },
    { id: "video-diabetes", titleEn: "Living well with type 2 diabetes", titleBn: "টাইপ ২ ডায়াবেটিস নিয়ে ভালো থাকা", categoryEn: "Chronic care", categoryBn: "দীর্ঘমেয়াদি যত্ন", duration: "7:21", descriptionEn: "Food, walking, foot care and regular checks that sit alongside diabetes medicines.", descriptionBn: "ডায়াবেটিসের ওষুধের পাশাপাশি খাবার, হাঁটা, পায়ের যত্ন ও নিয়মিত পরীক্ষা।", query: "type 2 diabetes lifestyle management tips" },
    { id: "video-storage", titleEn: "Storing medicines at home safely", titleBn: "বাসায় ওষুধ নিরাপদে সংরক্ষণ", categoryEn: "Medicine basics", categoryBn: "ওষুধের মূল ধারণা", duration: "2:57", descriptionEn: "Heat, humidity, expiry dates and keeping medicines away from children — a quick home checklist.", descriptionBn: "তাপ, আর্দ্রতা, মেয়াদ এবং শিশুদের নাগালের বাইরে রাখা — বাসার জন্য ছোট চেকলিস্ট।", query: "how to store medicines at home safely expiry" },
  ];
}

function buildArticles() {
  return [
    {
      id: "article-antibiotic-resistance", categoryEn: "Medicine safety", categoryBn: "ওষুধের নিরাপত্তা", date: daysFromNow(-3), readMins: 4,
      titleEn: "Antibiotic resistance starts at the pharmacy counter",
      titleBn: "অ্যান্টিবায়োটিক প্রতিরোধ শুরু হয় ফার্মেসির কাউন্টার থেকে",
      excerptEn: "Buying antibiotics without a prescription feels quick and cheap. The cost shows up later, when the same medicine stops working.",
      excerptBn: "প্রেসক্রিপশন ছাড়া অ্যান্টিবায়োটিক কেনা দ্রুত ও সস্তা মনে হয়। খরচটা পরে বোঝা যায়, যখন একই ওষুধ আর কাজ করে না।",
      bodyEn: [
        "Every time an antibiotic is used, the bacteria that survive are the ones best able to resist it. If the course is too short, the dose too low, or the medicine was never needed, those survivors multiply. Over a whole city, that is how common infections slowly become harder to treat.",
        "In Bangladesh, antibiotics are easy to buy over the counter, and self-medication for cold, fever or loose motion is common. Most colds are viral, so an antibiotic adds cost and side effects without helping recovery. A prescriber's job is to decide whether bacteria are likely and which drug fits.",
        "If you are prescribed an antibiotic, take it exactly as directed and finish the course even if you feel better. Never share leftover tablets with family members, and do not keep half-used strips for the next illness.",
        "Pharmacies also have a role: asking for a prescription, explaining the full course, and suggesting a doctor visit for danger signs protects everyone. Resistance is a shared problem, and so is the solution.",
      ],
      bodyBn: [
        "প্রতিবার অ্যান্টিবায়োটিক ব্যবহার হলে, বেঁচে থাকা ব্যাকটেরিয়াগুলোই হয় যারা সবচেয়ে ভালো প্রতিরোধ করতে পারে। কোর্স খুব ছোট হলে, মাত্রা কম হলে বা ওষুধের দরকারই না থাকলে, সেই বেঁচে যাওয়াগুলো বংশবৃদ্ধি করে। পুরো শহরজুড়ে এভাবেই সাধারণ সংক্রমণ ধীরে ধীরে চিকিৎসা করা কঠিন হয়ে ওঠে।",
        "বাংলাদেশে প্রেসক্রিপশন ছাড়াই অ্যান্টিবায়োটিক কেনা সহজ, আর ঠান্ডা, জ্বর বা পাতলা পায়খানায় নিজে নিজে ওষুধ খাওয়া সাধারণ। বেশিরভাগ ঠান্ডা ভাইরাসজনিত, তাই অ্যান্টিবায়োটিক শুধু খরচ আর পার্শ্বপ্রতিক্রিয়া বাড়ায়, সুস্থ হতে সাহায্য করে না। ব্যাকটেরিয়া হওয়ার সম্ভাবনা আছে কি না এবং কোন ওষুধ মানানসই, তা ঠিক করাই চিকিৎসকের কাজ।",
        "অ্যান্টিবায়োটিক দেওয়া হলে নির্দেশমতোই খান এবং ভালো লাগলেও কোর্স শেষ করুন। বেঁচে যাওয়া ট্যাবলেট পরিবারের কারো সঙ্গে ভাগ করবেন না, আর পরের অসুখের জন্য আধা-ব্যবহৃত স্ট্রিপ রেখে দেবেন না।",
        "ফার্মেসিরও ভূমিকা আছে: প্রেসক্রিপশন চাওয়া, পুরো কোর্স বুঝিয়ে দেওয়া এবং বিপদচিহ্ন থাকলে চিকিৎসকের কাছে যেতে বলা সবার সুরক্ষা। প্রতিরোধ যেমন সবার সমস্যা, সমাধানও সবার।",
      ],
    },
    {
      id: "article-read-strip", categoryEn: "Medicine basics", categoryBn: "ওষুধের মূল ধারণা", date: daysFromNow(-7), readMins: 3,
      titleEn: "How to read a medicine strip in 30 seconds",
      titleBn: "৩০ সেকেন্ডে ওষুধের স্ট্রিপ পড়ার উপায়",
      excerptEn: "Brand name, generic, strength, expiry — four things on every strip tell you most of what you need to know.",
      excerptBn: "ব্র্যান্ড নাম, জেনেরিক, মাত্রা, মেয়াদ — প্রতিটি স্ট্রিপের এই চারটি তথ্যই বেশিরভাগ দরকারি কথা বলে দেয়।",
      bodyEn: [
        "The big name on a strip is the brand. Just below it, usually in smaller print, is the generic name — the actual medicine inside. Two brands with the same generic and strength contain the same active ingredient.",
        "Strength tells you how much medicine is in each tablet, for example 500 mg. A stronger tablet is not automatically better; the right strength depends on the prescription and the person taking it.",
        "Always check the expiry date and the batch number. Expired medicines may lose strength, and damaged or discoloured tablets should not be taken.",
        "Finally, look for the manufacturer's name and any storage instruction. Keeping the strip until the course ends helps if you need to show a doctor exactly what you took.",
      ],
      bodyBn: [
        "স্ট্রিপের বড় নামটি ব্র্যান্ড। তার ঠিক নিচে, সাধারণত ছোট হরফে, থাকে জেনেরিক নাম — ভেতরের আসল ওষুধ। একই জেনেরিক ও মাত্রার দুটি ব্র্যান্ডে একই কার্যকর উপাদান থাকে।",
        "মাত্রা বলে দেয় প্রতিটি ট্যাবলেটে কতটা ওষুধ আছে, যেমন ৫০০ মি.গ্রা.। বেশি মাত্রার ট্যাবলেট মানেই ভালো নয়; সঠিক মাত্রা নির্ভর করে প্রেসক্রিপশন আর যিনি খাচ্ছেন তাঁর ওপর।",
        "সবসময় মেয়াদ শেষের তারিখ ও ব্যাচ নম্বর দেখুন। মেয়াদোত্তীর্ণ ওষুধের কার্যকারিতা কমতে পারে, আর ক্ষতিগ্রস্ত বা রং বদলে যাওয়া ট্যাবলেট খাওয়া উচিত নয়।",
        "শেষে প্রস্তুতকারকের নাম ও সংরক্ষণের নির্দেশ দেখুন। কোর্স শেষ না হওয়া পর্যন্ত স্ট্রিপ রেখে দিলে চিকিৎসককে ঠিক কোন ওষুধ খেয়েছেন তা দেখাতে সুবিধা হয়।",
      ],
    },
    {
      id: "article-blood-pressure", categoryEn: "Chronic care", categoryBn: "দীর্ঘমেয়াদি যত্ন", date: daysFromNow(-12), readMins: 5,
      titleEn: "Blood pressure medicine is a daily habit, not a rescue",
      titleBn: "রক্তচাপের ওষুধ প্রতিদিনের অভ্যাস, জরুরি উদ্ধার নয়",
      excerptEn: "Skipping tablets on 'good' days is one of the most common reasons blood pressure stays uncontrolled.",
      excerptBn: "'ভালো' দিনে ট্যাবলেট বাদ দেওয়া রক্তচাপ অনিয়ন্ত্রিত থাকার সবচেয়ে সাধারণ কারণগুলোর একটি।",
      bodyEn: [
        "High blood pressure usually has no symptoms, so it is tempting to take medicine only when the head aches or a reading looks high. But the damage to the heart, brain and kidneys happens quietly, on ordinary days too.",
        "Most blood-pressure medicines work by keeping a steady level in the body. Taking them at the same time every day, even when you feel perfectly well, is what keeps readings stable.",
        "Home readings help, but technique matters: sit quietly for five minutes, keep feet flat, support the arm, and avoid tea, coffee or smoking just before measuring. Write the numbers down for your doctor.",
        "Never stop or change the dose on your own because of one low reading or a side effect. Tell the prescriber — there is almost always another option that suits you better.",
      ],
      bodyBn: [
        "উচ্চ রক্তচাপে সাধারণত কোনো লক্ষণ থাকে না, তাই মাথা ব্যথা করলে বা মাপ বেশি দেখালে শুধু তখনই ওষুধ খেতে ইচ্ছা করে। কিন্তু হৃদ্‌যন্ত্র, মস্তিষ্ক আর কিডনির ক্ষতি নীরবে হয়, সাধারণ দিনেও।",
        "বেশিরভাগ রক্তচাপের ওষুধ শরীরে স্থির মাত্রা ধরে রেখে কাজ করে। প্রতিদিন একই সময়ে, সম্পূর্ণ ভালো লাগলেও, ওষুধ খাওয়াই মাপ স্থির রাখে।",
        "বাসায় মাপ সাহায্য করে, তবে কৌশল জরুরি: পাঁচ মিনিট চুপ করে বসুন, পা সমতলে রাখুন, হাতকে অবলম্বন দিন এবং মাপার ঠিক আগে চা, কফি বা ধূমপান এড়ান। সংখ্যাগুলো চিকিৎসকের জন্য লিখে রাখুন।",
        "একবার কম মাপ বা পার্শ্বপ্রতিক্রিয়ার কারণে নিজে থেকে ওষুধ বন্ধ বা মাত্রা বদলাবেন না। চিকিৎসককে জানান — প্রায় সবসময়ই আপনার জন্য মানানসই আরেকটি বিকল্প থাকে।",
      ],
    },
    {
      id: "article-child-fever", categoryEn: "Child health", categoryBn: "শিশু স্বাস্থ্য", date: daysFromNow(-16), readMins: 4,
      titleEn: "Fever in children: comfort first, medicine second",
      titleBn: "শিশুর জ্বর: আগে আরাম, তারপর ওষুধ",
      excerptEn: "Fever is a symptom, not the illness. What matters most is how the child looks, drinks and breathes.",
      excerptBn: "জ্বর একটি লক্ষণ, অসুখ নিজে নয়। সবচেয়ে জরুরি শিশুকে কেমন দেখাচ্ছে, সে পান করছে কি না আর শ্বাস কেমন।",
      bodyEn: [
        "A raised temperature helps the body fight infection. Chasing a normal number on the thermometer is less important than keeping the child comfortable, drinking fluids, and resting.",
        "Paracetamol dose for children is based on body weight, not age alone. Use the measuring device that comes with the syrup, and check that no other cold medicine already contains paracetamol.",
        "Light clothing and a comfortably cool room help. Avoid cold-water sponging, alcohol rubs, and wrapping the child in heavy blankets.",
        "Seek care quickly if the child is very sleepy, breathing fast, not drinking, has a rash that does not fade with pressure, or is under three months old with fever.",
      ],
      bodyBn: [
        "বাড়তি তাপমাত্রা শরীরকে সংক্রমণের সঙ্গে লড়তে সাহায্য করে। থার্মোমিটারে স্বাভাবিক সংখ্যা আনার চেয়ে শিশুকে আরামে রাখা, তরল পান করানো আর বিশ্রাম দেওয়া বেশি জরুরি।",
        "শিশুদের প্যারাসিটামলের মাত্রা শরীরের ওজন অনুযায়ী, শুধু বয়স অনুযায়ী নয়। সিরাপের সঙ্গে আসা মাপার যন্ত্র ব্যবহার করুন এবং দেখুন অন্য ঠান্ডার ওষুধে ইতিমধ্যে প্যারাসিটামল আছে কি না।",
        "হালকা পোশাক আর আরামদায়ক ঠান্ডা ঘর সাহায্য করে। ঠান্ডা পানিতে গা মোছা, অ্যালকোহল ঘষা আর ভারী কম্বলে জড়ানো এড়ান।",
        "শিশু খুব ঘুমঘুম হলে, দ্রুত শ্বাস নিলে, পান না করলে, চাপ দিলেও মিলিয়ে না যাওয়া র‍্যাশ থাকলে, বা তিন মাসের কম বয়সে জ্বর হলে দ্রুত চিকিৎসা নিন।",
      ],
    },
    {
      id: "article-diabetes-foot", categoryEn: "Chronic care", categoryBn: "দীর্ঘমেয়াদি যত্ন", date: daysFromNow(-21), readMins: 4,
      titleEn: "Diabetes and your feet: a two-minute daily check",
      titleBn: "ডায়াবেটিস ও আপনার পা: প্রতিদিন দুই মিনিটের পরীক্ষা",
      excerptEn: "Small cuts heal slowly when blood sugar is high. A daily look at your feet prevents big problems.",
      excerptBn: "রক্তে শর্করা বেশি থাকলে ছোট কাটাও ধীরে সারে। প্রতিদিন পায়ের দিকে তাকানো বড় সমস্যা ঠেকায়।",
      bodyEn: [
        "Diabetes can reduce feeling in the feet, so a small stone in the shoe or a tight strap may injure the skin without pain. Checking the top and sole every day catches problems early.",
        "Wash feet daily with lukewarm water, dry carefully between the toes, and moisturise the skin — but not between the toes, where moisture invites fungal infection.",
        "Never walk barefoot outdoors, and shake shoes before putting them on. Cut nails straight across, and let a professional handle corns or thick nails.",
        "Any cut, blister, redness or swelling that is not improving within a day or two deserves medical attention. Early treatment keeps small wounds small.",
      ],
      bodyBn: [
        "ডায়াবেটিস পায়ের অনুভূতি কমিয়ে দিতে পারে, তাই জুতার ভেতরের ছোট পাথর বা টাইট ফিতা ব্যথা ছাড়াই ত্বক ক্ষত করতে পারে। প্রতিদিন পায়ের ওপর ও তলা দেখলে সমস্যা আগেই ধরা পড়ে।",
        "প্রতিদিন হালকা গরম পানিতে পা ধুয়ে, আঙুলের ফাঁক যত্নে শুকিয়ে, ত্বকে ময়েশ্চারাইজার দিন — তবে আঙুলের ফাঁকে নয়, সেখানে আর্দ্রতা ছত্রাক সংক্রমণ ডেকে আনে।",
        "বাইরে কখনো খালি পায়ে হাঁটবেন না, আর জুতা পরার আগে ঝেড়ে নিন। নখ সোজা করে কাটুন, আর কড়া বা মোটা নখ পেশাদারের হাতে ছাড়ুন।",
        "কোনো কাটা, ফোসকা, লালভাব বা ফোলা এক-দুই দিনে না কমলে চিকিৎসা নিন। আগেভাগের চিকিৎসা ছোট ক্ষতকে ছোটই রাখে।",
      ],
    },
    {
      id: "article-expiry", categoryEn: "Medicine basics", categoryBn: "ওষুধের মূল ধারণা", date: daysFromNow(-26), readMins: 3,
      titleEn: "Expired medicine: what to do with old strips",
      titleBn: "মেয়াদোত্তীর্ণ ওষুধ: পুরোনো স্ট্রিপ নিয়ে কী করবেন",
      excerptEn: "A home medicine box audit twice a year keeps expired and unneeded medicines out of reach.",
      excerptBn: "বছরে দুবার বাসার ওষুধের বাক্স পরীক্ষা করলে মেয়াদোত্তীর্ণ ও অপ্রয়োজনীয় ওষুধ নাগালের বাইরে থাকে।",
      bodyEn: [
        "Expiry dates mark the point up to which the manufacturer guarantees full strength and quality. After that, a medicine may simply work less well — a real risk for inhalers, insulin and antibiotics.",
        "Go through the home medicine box twice a year. Separate expired items, medicines without labels, and anything prescribed for someone else. Keep a short list of what remains and why.",
        "Do not flush medicines down the toilet or throw loose tablets where children or animals can reach them. Where take-back options exist, use them; otherwise seal items in a bag with household waste, following local guidance.",
        "Buying only what you need, and finishing prescribed courses, leaves less to throw away. The safest medicine box is a small, labelled, in-date one.",
      ],
      bodyBn: [
        "মেয়াদ শেষের তারিখ সেই সময় পর্যন্ত নির্দেশ করে যতক্ষণ প্রস্তুতকারক পূর্ণ কার্যকারিতা ও মানের নিশ্চয়তা দেয়। তারপর ওষুধ কম কাজ করতে পারে — ইনহেলার, ইনসুলিন ও অ্যান্টিবায়োটিকের ক্ষেত্রে এটি সত্যিকারের ঝুঁকি।",
        "বছরে দুবার বাসার ওষুধের বাক্স দেখুন। মেয়াদোত্তীর্ণ জিনিস, লেবেল ছাড়া ওষুধ এবং অন্য কারো জন্য দেওয়া ওষুধ আলাদা করুন। যা থাকল তার ছোট তালিকা ও কারণ লিখে রাখুন।",
        "ওষুধ টয়লেটে ফেলবেন না বা খোলা ট্যাবলেট এমন জায়গায় ফেলবেন না যেখানে শিশু বা প্রাণী পৌঁছাতে পারে। ফেরত নেওয়ার ব্যবস্থা থাকলে তা ব্যবহার করুন; না হলে স্থানীয় নির্দেশনা মেনে ব্যাগে সিল করে গৃহস্থালি বর্জ্যের সঙ্গে ফেলুন।",
        "শুধু প্রয়োজনমতো কেনা এবং নির্ধারিত কোর্স শেষ করলে ফেলার পরিমাণ কমে। সবচেয়ে নিরাপদ ওষুধের বাক্স হলো ছোট, লেবেলযুক্ত ও মেয়াদের মধ্যে থাকা বাক্স।",
      ],
    },
  ];
}

// Well-known WHO / international observance dates (month/day are factual).
const HEALTH_DAYS = [
  { id: "hd-braille", month: 1, day: 4, nameEn: "World Braille Day", nameBn: "বিশ্ব ব্রেইল দিবস", noteEn: "Awareness of Braille as a means of communication for blind and partially sighted people.", noteBn: "অন্ধ ও আংশিক দৃষ্টিশক্তিসম্পন্ন মানুষের যোগাযোগের মাধ্যম হিসেবে ব্রেইল সম্পর্কে সচেতনতা।" },
  { id: "hd-cancer", month: 2, day: 4, nameEn: "World Cancer Day", nameBn: "বিশ্ব ক্যানসার দিবস", noteEn: "Prevention, early detection and equal access to cancer care.", noteBn: "ক্যানসার প্রতিরোধ, আগেভাগে শনাক্তকরণ ও সমান চিকিৎসা সুবিধা।" },
  { id: "hd-kidney", month: 3, day: 12, nameEn: "World Kidney Day", nameBn: "বিশ্ব কিডনি দিবস", noteEn: "Kidney health awareness; date varies yearly (second Thursday of March), shown approximately.", noteBn: "কিডনির স্বাস্থ্য সম্পর্কে সচেতনতা; তারিখ প্রতি বছর বদলায় (মার্চের দ্বিতীয় বৃহস্পতিবার), আনুমানিক দেখানো হয়েছে।" },
  { id: "hd-tb", month: 3, day: 24, nameEn: "World Tuberculosis Day", nameBn: "বিশ্ব যক্ষ্মা দিবস", noteEn: "Ending TB through testing, treatment and completing the full course.", noteBn: "পরীক্ষা, চিকিৎসা ও পূর্ণ কোর্স শেষ করে যক্ষ্মা নির্মূল।" },
  { id: "hd-health", month: 4, day: 7, nameEn: "World Health Day", nameBn: "বিশ্ব স্বাস্থ্য দিবস", noteEn: "WHO founding anniversary; a yearly global health theme.", noteBn: "WHO প্রতিষ্ঠার বার্ষিকী; প্রতি বছর বৈশ্বিক স্বাস্থ্য প্রতিপাদ্য।" },
  { id: "hd-malaria", month: 4, day: 25, nameEn: "World Malaria Day", nameBn: "বিশ্ব ম্যালেরিয়া দিবস", noteEn: "Mosquito nets, testing and prompt treatment save lives.", noteBn: "মশারি, পরীক্ষা ও দ্রুত চিকিৎসা জীবন বাঁচায়।" },
  { id: "hd-hypertension", month: 5, day: 17, nameEn: "World Hypertension Day", nameBn: "বিশ্ব উচ্চ রক্তচাপ দিবস", noteEn: "Know your numbers: measure blood pressure accurately and regularly.", noteBn: "নিজের মাপ জানুন: সঠিকভাবে ও নিয়মিত রক্তচাপ মাপুন।" },
  { id: "hd-tobacco", month: 5, day: 31, nameEn: "World No Tobacco Day", nameBn: "বিশ্ব তামাকমুক্ত দিবস", noteEn: "Health harms of tobacco and support for quitting.", noteBn: "তামাকের স্বাস্থ্যঝুঁকি ও ছাড়ার সহায়তা।" },
  { id: "hd-blood-donor", month: 6, day: 14, nameEn: "World Blood Donor Day", nameBn: "বিশ্ব রক্তদাতা দিবস", noteEn: "Thanking voluntary blood donors and encouraging regular donation.", noteBn: "স্বেচ্ছায় রক্তদাতাদের ধন্যবাদ ও নিয়মিত রক্তদানে উৎসাহ।" },
  { id: "hd-hepatitis", month: 7, day: 28, nameEn: "World Hepatitis Day", nameBn: "বিশ্ব হেপাটাইটিস দিবস", noteEn: "Testing, vaccination and treatment for viral hepatitis.", noteBn: "ভাইরাল হেপাটাইটিসের পরীক্ষা, টিকা ও চিকিৎসা।" },
  { id: "hd-breastfeeding", month: 8, day: 1, nameEn: "World Breastfeeding Week begins", nameBn: "বিশ্ব স্তন্যদান সপ্তাহ শুরু", noteEn: "1–7 August: protecting and supporting breastfeeding.", noteBn: "১–৭ আগস্ট: স্তন্যদান রক্ষা ও সহায়তা।" },
  { id: "hd-suicide", month: 9, day: 10, nameEn: "World Suicide Prevention Day", nameBn: "বিশ্ব আত্মহত্যা প্রতিরোধ দিবস", noteEn: "Creating hope through action; reach out and listen.", noteBn: "কাজের মাধ্যমে আশা তৈরি; পাশে দাঁড়ান ও শুনুন।" },
  { id: "hd-heart", month: 9, day: 29, nameEn: "World Heart Day", nameBn: "বিশ্ব হৃদ্‌যন্ত্র দিবস", noteEn: "Heart-healthy habits: movement, food, no tobacco, regular checks.", noteBn: "হৃদ্‌বান্ধব অভ্যাস: চলাফেরা, খাবার, তামাক নয়, নিয়মিত পরীক্ষা।" },
  { id: "hd-mental", month: 10, day: 10, nameEn: "World Mental Health Day", nameBn: "বিশ্ব মানসিক স্বাস্থ্য দিবস", noteEn: "Mental health is a universal human right.", noteBn: "মানসিক স্বাস্থ্য সবার মানবাধিকার।" },
  { id: "hd-diabetes", month: 11, day: 14, nameEn: "World Diabetes Day", nameBn: "বিশ্ব ডায়াবেটিস দিবস", noteEn: "Access to diabetes care, education and regular screening.", noteBn: "ডায়াবেটিস যত্ন, শিক্ষা ও নিয়মিত স্ক্রিনিংয়ের সুবিধা।" },
  { id: "hd-antimicrobial", month: 11, day: 18, nameEn: "World AMR Awareness Week begins", nameBn: "বিশ্ব অ্যান্টিমাইক্রোবিয়াল প্রতিরোধ সচেতনতা সপ্তাহ শুরু", noteEn: "18–24 November: use antimicrobials responsibly.", noteBn: "১৮–২৪ নভেম্বর: দায়িত্বশীলভাবে অ্যান্টিমাইক্রোবিয়াল ব্যবহার করুন।" },
  { id: "hd-aids", month: 12, day: 1, nameEn: "World AIDS Day", nameBn: "বিশ্ব এইডস দিবস", noteEn: "HIV testing, treatment and ending stigma.", noteBn: "এইচআইভি পরীক্ষা, চিকিৎসা ও কলঙ্ক দূর করা।" },
  { id: "hd-uhc", month: 12, day: 12, nameEn: "Universal Health Coverage Day", nameBn: "সর্বজনীন স্বাস্থ্য সুরক্ষা দিবস", noteEn: "Quality health services for everyone, without financial hardship.", noteBn: "আর্থিক কষ্ট ছাড়া সবার জন্য মানসম্মত স্বাস্থ্যসেবা।" },
];

module.exports = { buildJobs, buildVideos, buildArticles, HEALTH_DAYS };
