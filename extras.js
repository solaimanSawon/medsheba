'use strict';

/**
 * MedSheba extras — educational information only.
 * This file does not diagnose, prescribe, or give dose advice.
 * Always ask a doctor or pharmacist before starting, stopping,
 * or combining medicines. In an emergency in Bangladesh, call 999.
 *
 * এই ফাইলটি শুধু শিক্ষামূলক তথ্যের জন্য। এটি রোগ নির্ণয় বা
 * ওষুধের মাত্রা সম্পর্কে পরামর্শ দেয় না। ওষুধ শুরু, বন্ধ বা
 * একসঙ্গে খাওয়ার আগে অবশ্যই ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।
 * বাংলাদেশে জরুরি প্রয়োজনে ৯৯৯ নম্বরে কল করুন।
 */

const INTERACTIONS = [
  {
    id: 'warfarin-nsaid',
    a: ['warfarin'],
    b: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'etoricoxib', 'celecoxib'],
    severity: 'high',
    titleEn: 'Warfarin + NSAID painkiller: bleeding risk',
    titleBn: 'ওয়ারফারিন + এনএসএআইডি ব্যথার ওষুধ: রক্তপাতের ঝুঁকি',
    infoEn: 'Warfarin thins the blood. NSAID painkillers can also increase bleeding, especially in the stomach.',
    infoBn: 'ওয়ারফারিন রক্ত পাতলা করে। এনএসএআইডি ব্যথার ওষুধও রক্তপাতের ঝুঁকি বাড়াতে পারে, বিশেষ করে পেটে।',
    adviceEn: 'Do not combine without asking your doctor or pharmacist. Seek urgent care for unusual bleeding, black stools, or vomiting blood.',
    adviceBn: 'ডাক্তার বা ফার্মাসিস্টকে না জিজ্ঞেস করে একসঙ্গে খাবেন না। অস্বাভাবিক রক্তপাত, কালো পায়খানা বা রক্তবমি হলে জরুরি চিকিৎসা নিন।',
  },
  {
    id: 'warfarin-antibiotic',
    a: ['warfarin'],
    b: ['metronidazole', 'ciprofloxacin'],
    severity: 'high',
    titleEn: 'Warfarin + metronidazole/ciprofloxacin: stronger blood-thinning effect',
    titleBn: 'ওয়ারফারিন + মেট্রোনিডাজল/সিপ্রোফ্লক্সাসিন: রক্ত পাতলা হওয়ার প্রভাব বাড়তে পারে',
    infoEn: 'These antibiotics can increase the effect of warfarin and raise the risk of bleeding.',
    infoBn: 'এই অ্যান্টিবায়োটিকগুলো ওয়ারফারিনের প্রভাব বাড়িয়ে রক্তপাতের ঝুঁকি বাড়াতে পারে।',
    adviceEn: 'Tell the prescriber and pharmacist that you take warfarin. Do not stop either medicine on your own.',
    adviceBn: 'আপনি ওয়ারফারিন খান—এটি প্রেসক্রাইবকারী ও ফার্মাসিস্টকে জানান। নিজে থেকে কোনো ওষুধ বন্ধ করবেন না।',
  },
  {
    id: 'metformin-alcohol',
    a: ['metformin'],
    b: ['alcohol', 'ethanol'],
    severity: 'moderate',
    titleEn: 'Metformin + alcohol: lactic acidosis and low blood sugar risk',
    titleBn: 'মেটফরমিন + অ্যালকোহল: ল্যাকটিক অ্যাসিডোসিস ও সুগার কমে যাওয়ার ঝুঁকি',
    infoEn: 'Heavy alcohol use with metformin can increase a rare but serious problem called lactic acidosis and can disturb blood sugar.',
    infoBn: 'মেটফরমিনের সঙ্গে বেশি অ্যালকোহল খেলে ল্যাকটিক অ্যাসিডোসিস নামের বিরল কিন্তু গুরুতর সমস্যার ঝুঁকি বাড়তে পারে এবং সুগার ওঠানামা করতে পারে।',
    adviceEn: 'Avoid alcohol unless your doctor says otherwise. Seek urgent care for severe tiredness, fast breathing, or stomach pain with vomiting.',
    adviceBn: 'ডাক্তার না বললে অ্যালকোহল এড়িয়ে চলুন। খুব দুর্বল লাগা, দ্রুত শ্বাস বা বমিসহ পেটব্যথা হলে জরুরি চিকিৎসা নিন।',
  },
  {
    id: 'metformin-contrast',
    a: ['metformin'],
    b: ['contrast', 'iodinated contrast', 'contrast dye'],
    severity: 'moderate',
    titleEn: 'Metformin + contrast dye for scans',
    titleBn: 'মেটফরমিন + স্ক্যানের কনট্রাস্ট ডাই',
    infoEn: 'Contrast dye used in some scans can affect the kidneys, which may make metformin less safe for a short time.',
    infoBn: 'কিছু স্ক্যানে ব্যবহৃত কনট্রাস্ট ডাই কিডনিতে প্রভাব ফেলতে পারে, ফলে কিছু সময়ের জন্য মেটফরমিন কম নিরাপদ হতে পারে।',
    adviceEn: 'Before any scan with contrast, tell the scan centre and your doctor that you take metformin and follow their instructions.',
    adviceBn: 'কনট্রাস্ট দিয়ে স্ক্যানের আগে স্ক্যান সেন্টার ও আপনার ডাক্তারকে জানান যে আপনি মেটফরমিন খান এবং তাঁদের নির্দেশ মানুন।',
  },
  {
    id: 'ssri-tramadol',
    a: ['ssri', 'sertraline', 'fluoxetine', 'escitalopram', 'citalopram', 'paroxetine', 'fluvoxamine'],
    b: ['tramadol'],
    severity: 'high',
    titleEn: 'SSRI antidepressant + tramadol: serotonin syndrome and seizure risk',
    titleBn: 'এসএসআরআই অ্যান্টিডিপ্রেস্যান্ট + ট্রামাডল: সেরোটোনিন সিনড্রোম ও খিঁচুনির ঝুঁকি',
    infoEn: 'Combining these can cause too much serotonin activity, with agitation, fever, sweating, tremor, or confusion.',
    infoBn: 'এই দুটি একসঙ্গে খেলে শরীরে সেরোটোনিনের প্রভাব বেশি হয়ে অস্থিরতা, জ্বর, ঘাম, কাঁপুনি বা বিভ্রান্তি হতে পারে।',
    adviceEn: 'Ask your doctor or pharmacist before combining. Seek emergency care for fever, confusion, muscle stiffness, or severe agitation.',
    adviceBn: 'একসঙ্গে খাওয়ার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন। জ্বর, বিভ্রান্তি, পেশি শক্ত হওয়া বা খুব অস্থিরতা হলে জরুরি চিকিৎসা নিন।',
  },
  {
    id: 'ace-potassium',
    a: ['ace inhibitor', 'lisinopril', 'enalapril', 'ramipril', 'perindopril', 'captopril', 'benazepril'],
    b: ['potassium supplement', 'potassium chloride', 'potassium', 'spironolactone'],
    severity: 'high',
    titleEn: 'ACE inhibitor + potassium/spironolactone: high potassium risk',
    titleBn: 'এসিই ইনহিবিটর + পটাশিয়াম/স্পাইরোনোল্যাকটোন: পটাশিয়াম বেড়ে যাওয়ার ঝুঁকি',
    infoEn: 'This combination can raise blood potassium, which can affect the heart rhythm.',
    infoBn: 'এই সংমিশ্রণে রক্তে পটাশিয়াম বেড়ে যেতে পারে, যা হৃদ্‌স্পন্দনে প্রভাব ফেলতে পারে।',
    adviceEn: 'Use only if your doctor advises it and arranges blood tests. Ask a pharmacist before taking potassium supplements or salt substitutes.',
    adviceBn: 'শুধু ডাক্তারের পরামর্শে এবং রক্ত পরীক্ষার ব্যবস্থা থাকলে খান। পটাশিয়াম সাপ্লিমেন্ট বা লবণের বিকল্প নেওয়ার আগে ফার্মাসিস্টকে জিজ্ঞেস করুন।',
  },
  {
    id: 'arb-potassium',
    a: ['arb', 'angiotensin receptor blocker', 'losartan', 'valsartan', 'olmesartan', 'telmisartan', 'irbesartan', 'candesartan'],
    b: ['potassium supplement', 'potassium chloride', 'potassium', 'spironolactone'],
    severity: 'moderate',
    titleEn: 'ARB blood-pressure medicine + potassium: high potassium risk',
    titleBn: 'এআরবি প্রেশারের ওষুধ + পটাশিয়াম: পটাশিয়াম বেড়ে যাওয়ার ঝুঁকি',
    infoEn: 'ARBs can raise blood potassium, and extra potassium can add to that effect.',
    infoBn: 'এআরবি জাতীয় ওষুধ রক্তে পটাশিয়াম বাড়াতে পারে, আর বাড়তি পটাশিয়াম সেই প্রভাব আরও বাড়াতে পারে।',
    adviceEn: 'Ask your doctor or pharmacist before taking potassium supplements or salt substitutes, and keep up advised blood tests.',
    adviceBn: 'পটাশিয়াম সাপ্লিমেন্ট বা লবণের বিকল্প নেওয়ার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন এবং পরামর্শমতো রক্ত পরীক্ষা করুন।',
  },
  {
    id: 'antibiotic-absorption-antacid-mineral',
    a: ['tetracycline', 'doxycycline', 'ciprofloxacin', 'levofloxacin', 'moxifloxacin'],
    b: ['antacid', 'aluminium hydroxide', 'magnesium hydroxide', 'iron', 'ferrous', 'calcium', 'calcium carbonate'],
    severity: 'moderate',
    titleEn: 'Certain antibiotics + antacid/iron/calcium: reduced absorption',
    titleBn: 'কিছু অ্যান্টিবায়োটিক + অ্যান্টাসিড/আয়রন/ক্যালসিয়াম: শোষণ কমে যেতে পারে',
    infoEn: 'Antacids and minerals such as iron and calcium can bind these antibiotics in the gut, so less antibiotic is absorbed.',
    infoBn: 'অ্যান্টাসিড এবং আয়রন ও ক্যালসিয়ামের মতো খনিজ এই অ্যান্টিবায়োটিকগুলোর সঙ্গে পেটে যুক্ত হয়ে শোষণ কমিয়ে দিতে পারে।',
    adviceEn: 'Ask your pharmacist how to space these medicines safely. Do not skip the antibiotic without medical advice.',
    adviceBn: 'এই ওষুধগুলো কীভাবে নিরাপদে আলাদা সময়ে খাবেন, ফার্মাসিস্টকে জিজ্ঞেস করুন। চিকিৎসকের পরামর্শ ছাড়া অ্যান্টিবায়োটিক বাদ দেবেন না।',
  },
  {
    id: 'paracetamol-alcohol',
    a: ['paracetamol', 'acetaminophen'],
    b: ['alcohol', 'ethanol'],
    severity: 'caution',
    titleEn: 'Paracetamol + alcohol: liver caution',
    titleBn: 'প্যারাসিটামল + অ্যালকোহল: লিভারের ব্যাপারে সতর্কতা',
    infoEn: 'Regular heavy alcohol use can make the liver more sensitive to paracetamol harm.',
    infoBn: 'নিয়মিত বেশি অ্যালকোহল খেলে লিভার প্যারাসিটামলের ক্ষতির প্রতি বেশি সংবেদনশীল হতে পারে।',
    adviceEn: 'Avoid alcohol while unwell and ask a doctor or pharmacist if you drink regularly or have liver disease. Check other medicines for hidden paracetamol.',
    adviceBn: 'অসুস্থ থাকলে অ্যালকোহল এড়ান। নিয়মিত অ্যালকোহল খেলে বা লিভারের রোগ থাকলে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন। অন্য ওষুধে লুকানো প্যারাসিটামল আছে কি না দেখুন।',
  },
  {
    id: 'nsaid-steroid',
    a: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'etoricoxib', 'celecoxib'],
    b: ['steroid', 'corticosteroid', 'prednisolone', 'prednisone', 'dexamethasone', 'methylprednisolone', 'hydrocortisone'],
    severity: 'moderate',
    titleEn: 'NSAID + steroid: stomach ulcer and bleeding risk',
    titleBn: 'এনএসএআইডি + স্টেরয়েড: পেটে আলসার ও রক্তপাতের ঝুঁকি',
    infoEn: 'Both can irritate the stomach lining, so together they raise the risk of ulcer and bleeding.',
    infoBn: 'দুটোই পেটের ভেতরের আবরণে জ্বালা করতে পারে, তাই একসঙ্গে আলসার ও রক্তপাতের ঝুঁকি বাড়ে।',
    adviceEn: 'Ask your doctor or pharmacist whether stomach protection or a different pain option is needed.',
    adviceBn: 'পেট সুরক্ষার ওষুধ বা অন্য ব্যথার বিকল্প লাগবে কি না, ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।',
  },
  {
    id: 'nsaid-ssri',
    a: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'etoricoxib', 'celecoxib'],
    b: ['ssri', 'sertraline', 'fluoxetine', 'escitalopram', 'citalopram', 'paroxetine', 'fluvoxamine'],
    severity: 'moderate',
    titleEn: 'NSAID + SSRI antidepressant: bleeding risk',
    titleBn: 'এনএসএআইডি + এসএসআরআই অ্যান্টিডিপ্রেস্যান্ট: রক্তপাতের ঝুঁকি',
    infoEn: 'SSRIs can affect how blood clots, and NSAIDs can irritate the stomach, so bleeding risk can increase.',
    infoBn: 'এসএসআরআই রক্ত জমাট বাঁধায় প্রভাব ফেলতে পারে এবং এনএসএআইডি পেটে জ্বালা করতে পারে, তাই রক্তপাতের ঝুঁকি বাড়তে পারে।',
    adviceEn: 'Ask your doctor or pharmacist about safer pain relief. Seek care for black stools, vomiting blood, or unusual bruising.',
    adviceBn: 'নিরাপদ ব্যথানাশক সম্পর্কে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন। কালো পায়খানা, রক্তবমি বা অস্বাভাবিক কালশিটে হলে চিকিৎসা নিন।',
  },
  {
    id: 'aspirin-ibuprofen',
    a: ['aspirin'],
    b: ['ibuprofen'],
    severity: 'moderate',
    titleEn: 'Aspirin + ibuprofen: stomach and heart-protection concerns',
    titleBn: 'অ্যাসপিরিন + আইবুপ্রোফেন: পেট ও হৃদ্‌সুরক্ষা নিয়ে উদ্বেগ',
    infoEn: 'Ibuprofen can interfere with the heart-protective effect of aspirin taken for that purpose, and both can irritate the stomach.',
    infoBn: 'হৃদ্‌সুরক্ষার জন্য খাওয়া অ্যাসপিরিনের প্রভাবে আইবুপ্রোফেন বাধা দিতে পারে এবং দুটোই পেটে জ্বালা করতে পারে।',
    adviceEn: 'Ask your doctor or pharmacist before using ibuprofen if you take aspirin regularly. Do not stop aspirin on your own.',
    adviceBn: 'নিয়মিত অ্যাসপিরিন খেলে আইবুপ্রোফেন খাওয়ার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন। নিজে থেকে অ্যাসপিরিন বন্ধ করবেন না।',
  },
  {
    id: 'clopidogrel-omeprazole',
    a: ['clopidogrel'],
    b: ['omeprazole', 'esomeprazole'],
    severity: 'moderate',
    titleEn: 'Clopidogrel + omeprazole: clopidogrel may work less well',
    titleBn: 'ক্লোপিডোগ্রেল + ওমেপ্রাজল: ক্লোপিডোগ্রেলের কাজ কমতে পারে',
    infoEn: 'Omeprazole can reduce how well the body activates clopidogrel, a medicine that helps prevent clots.',
    infoBn: 'ওমেপ্রাজল শরীরে ক্লোপিডোগ্রেল সক্রিয় হওয়ার প্রক্রিয়া কমিয়ে দিতে পারে; ক্লোপিডোগ্রেল রক্ত জমাট প্রতিরোধে সাহায্য করে।',
    adviceEn: 'Ask your doctor or pharmacist whether a different stomach medicine is better for you. Do not stop clopidogrel on your own.',
    adviceBn: 'আপনার জন্য অন্য পেটের ওষুধ ভালো হবে কি না, ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন। নিজে থেকে ক্লোপিডোগ্রেল বন্ধ করবেন না।',
  },
  {
    id: 'statin-macrolide',
    a: ['statin', 'atorvastatin', 'simvastatin', 'rosuvastatin'],
    b: ['clarithromycin', 'erythromycin'],
    severity: 'high',
    titleEn: 'Statin + clarithromycin/erythromycin: muscle harm risk',
    titleBn: 'স্ট্যাটিন + ক্ল্যারিথ্রোমাইসিন/এরিথ্রোমাইসিন: পেশির ক্ষতির ঝুঁকি',
    infoEn: 'These antibiotics can raise statin levels in the body, increasing the risk of muscle pain or serious muscle damage.',
    infoBn: 'এই অ্যান্টিবায়োটিকগুলো শরীরে স্ট্যাটিনের মাত্রা বাড়িয়ে পেশিব্যথা বা গুরুতর পেশিক্ষতির ঝুঁকি বাড়াতে পারে।',
    adviceEn: 'Tell the prescriber and pharmacist about your statin. Seek urgent care for severe muscle pain, weakness, or dark urine.',
    adviceBn: 'আপনার স্ট্যাটিনের কথা প্রেসক্রাইবকারী ও ফার্মাসিস্টকে জানান। তীব্র পেশিব্যথা, দুর্বলতা বা গাঢ় প্রস্রাব হলে জরুরি চিকিৎসা নিন।',
  },
  {
    id: 'beta-blocker-salbutamol',
    a: ['beta blocker', 'atenolol', 'metoprolol', 'bisoprolol', 'propranolol', 'carvedilol', 'nebivolol'],
    b: ['salbutamol', 'albuterol'],
    severity: 'caution',
    titleEn: 'Beta blocker + salbutamol: inhaler may work less well',
    titleBn: 'বিটা ব্লকার + সালবিউটামল: ইনহেলারের কাজ কমতে পারে',
    infoEn: 'Beta blockers can narrow airways in some people and may reduce how well salbutamol opens them.',
    infoBn: 'বিটা ব্লকার কারও কারও শ্বাসনালি সংকুচিত করতে পারে এবং সালবিউটামলের শ্বাসনালি খোলার কাজ কমাতে পারে।',
    adviceEn: 'Tell your doctor if you have asthma or wheezing. Do not stop either medicine suddenly without medical advice.',
    adviceBn: 'হাঁপানি বা বুকে শোঁ শোঁ শব্দ থাকলে ডাক্তারকে জানান। চিকিৎসকের পরামর্শ ছাড়া হঠাৎ কোনো ওষুধ বন্ধ করবেন না।',
  },
  {
    id: 'diabetes-medicine-alcohol',
    a: ['insulin', 'sulfonylurea', 'glimepiride', 'gliclazide', 'glibenclamide', 'glipizide'],
    b: ['alcohol', 'ethanol'],
    severity: 'high',
    titleEn: 'Insulin/sulfonylurea + alcohol: low blood sugar risk',
    titleBn: 'ইনসুলিন/সালফোনাইলইউরিয়া + অ্যালকোহল: সুগার কমে যাওয়ার ঝুঁকি',
    infoEn: 'Alcohol can lower blood sugar, sometimes hours later, and can hide warning signs of low blood sugar.',
    infoBn: 'অ্যালকোহল রক্তে সুগার কমাতে পারে, কখনো কয়েক ঘণ্টা পরে, এবং সুগার কমার লক্ষণ আড়াল করতে পারে।',
    adviceEn: 'Avoid alcohol unless your doctor advises it is safe for you. Ask your care team what to do if you feel shaky, sweaty, or confused.',
    adviceBn: 'ডাক্তার আপনার জন্য নিরাপদ না বললে অ্যালকোহল এড়ান। কাঁপুনি, ঘাম বা বিভ্রান্তি লাগলে কী করবেন, আপনার চিকিৎসা দলকে জিজ্ঞেস করুন।',
  },
  {
    id: 'sedative-alcohol-opioid',
    a: ['sedative', 'benzodiazepine', 'diazepam', 'clonazepam', 'lorazepam', 'alprazolam', 'bromazepam'],
    b: ['alcohol', 'ethanol', 'opioid', 'morphine', 'codeine', 'tramadol', 'pethidine', 'oxycodone', 'fentanyl'],
    severity: 'high',
    titleEn: 'Sedative + alcohol/opioid: dangerous sleepiness and slowed breathing',
    titleBn: 'ঘুমের/শান্ত করার ওষুধ + অ্যালকোহল/ওপিওয়েড: বিপজ্জনক ঘুমঘুম ভাব ও ধীর শ্বাস',
    infoEn: 'These combinations can cause extreme sleepiness, slowed or stopped breathing, and loss of consciousness.',
    infoBn: 'এই সংমিশ্রণে অতিরিক্ত ঘুমঘুম ভাব, শ্বাস ধীর হওয়া বা বন্ধ হওয়া এবং অজ্ঞান হওয়ার ঝুঁকি থাকে।',
    adviceEn: 'Do not combine unless a doctor who knows all your medicines advises it. Call 999 for slow breathing or if the person cannot be woken.',
    adviceBn: 'আপনার সব ওষুধ জানেন এমন ডাক্তার না বললে একসঙ্গে খাবেন না। শ্বাস ধীর হলে বা ব্যক্তিকে জাগানো না গেলে ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'methotrexate-nsaid',
    a: ['methotrexate'],
    b: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'etoricoxib', 'celecoxib'],
    severity: 'high',
    titleEn: 'Methotrexate + NSAID: methotrexate harm risk',
    titleBn: 'মেথোট্রেক্সেট + এনএসএআইডি: মেথোট্রেক্সেটের ক্ষতির ঝুঁকি',
    infoEn: 'NSAIDs can reduce how the body clears methotrexate, raising the risk of harm to blood, liver, kidneys, and mouth or gut lining.',
    infoBn: 'এনএসএআইডি শরীর থেকে মেথোট্রেক্সেট বের হওয়া কমাতে পারে, ফলে রক্ত, লিভার, কিডনি এবং মুখ বা অন্ত্রের আবরণের ক্ষতির ঝুঁকি বাড়ে।',
    adviceEn: 'Ask the specialist team or pharmacist before taking any NSAID painkiller. Seek urgent care for mouth ulcers, severe diarrhoea, or unusual bleeding.',
    adviceBn: 'কোনো এনএসএআইডি ব্যথার ওষুধ খাওয়ার আগে বিশেষজ্ঞ দল বা ফার্মাসিস্টকে জিজ্ঞেস করুন। মুখে ঘা, তীব্র ডায়রিয়া বা অস্বাভাবিক রক্তপাত হলে জরুরি চিকিৎসা নিন।',
  },
  {
    id: 'digoxin-diuretic',
    a: ['digoxin'],
    b: ['diuretic', 'furosemide', 'hydrochlorothiazide', 'thiazide'],
    severity: 'moderate',
    titleEn: 'Digoxin + diuretic: potassium and digoxin harm risk',
    titleBn: 'ডিগক্সিন + ডাইইউরেটিক: পটাশিয়াম ও ডিগক্সিনের ক্ষতির ঝুঁকি',
    infoEn: 'Some diuretics lower potassium and magnesium, which can make digoxin side effects and heart-rhythm problems more likely.',
    infoBn: 'কিছু ডাইইউরেটিক পটাশিয়াম ও ম্যাগনেসিয়াম কমায়, ফলে ডিগক্সিনের পার্শ্বপ্রতিক্রিয়া ও হৃদ্‌স্পন্দনের সমস্যার সম্ভাবনা বাড়তে পারে।',
    adviceEn: 'Keep advised blood tests and ask your doctor or pharmacist about nausea, vision changes, or a very slow or irregular pulse.',
    adviceBn: 'পরামর্শমতো রক্ত পরীক্ষা করুন এবং বমি ভাব, চোখে দেখার বদল বা খুব ধীর/অনিয়মিত নাড়ি হলে ডাক্তার বা ফার্মাসিস্টকে জানান।',
  },
  {
    id: 'levothyroxine-mineral',
    a: ['levothyroxine', 'thyroxine'],
    b: ['iron', 'ferrous', 'calcium', 'calcium carbonate', 'antacid'],
    severity: 'moderate',
    titleEn: 'Levothyroxine + iron/calcium/antacid: reduced absorption',
    titleBn: 'লেভোথাইরক্সিন + আয়রন/ক্যালসিয়াম/অ্যান্টাসিড: শোষণ কমে যেতে পারে',
    infoEn: 'Iron, calcium, and antacids can bind levothyroxine in the gut, so less thyroid medicine is absorbed.',
    infoBn: 'আয়রন, ক্যালসিয়াম ও অ্যান্টাসিড পেটে লেভোথাইরক্সিনের সঙ্গে যুক্ত হয়ে থাইরয়েডের ওষুধের শোষণ কমাতে পারে।',
    adviceEn: 'Ask your pharmacist how to space these medicines safely and keep thyroid blood tests as advised.',
    adviceBn: 'এই ওষুধগুলো কীভাবে নিরাপদে আলাদা সময়ে খাবেন, ফার্মাসিস্টকে জিজ্ঞেস করুন এবং পরামর্শমতো থাইরয়েড পরীক্ষা করুন।',
  },
  {
    id: 'sedating-antihistamine-alcohol',
    a: ['sedating antihistamine', 'chlorpheniramine', 'hydroxyzine', 'promethazine', 'diphenhydramine', 'cyproheptadine'],
    b: ['alcohol', 'ethanol'],
    severity: 'caution',
    titleEn: 'Sedating antihistamine + alcohol: extra sleepiness',
    titleBn: 'ঘুমঘুম ভাব আনে এমন অ্যান্টিহিস্টামিন + অ্যালকোহল: বাড়তি ঘুমঘুম ভাব',
    infoEn: 'Alcohol can add to sleepiness and slow reactions, making driving or operating machinery unsafe.',
    infoBn: 'অ্যালকোহল ঘুমঘুম ভাব বাড়াতে ও প্রতিক্রিয়া ধীর করতে পারে, ফলে গাড়ি চালানো বা যন্ত্র চালানো অনিরাপদ হতে পারে।',
    adviceEn: 'Avoid alcohol and do not drive if you feel sleepy. Ask a pharmacist about a less sedating option if needed.',
    adviceBn: 'অ্যালকোহল এড়ান এবং ঘুমঘুম লাগলে গাড়ি চালাবেন না। দরকার হলে কম ঘুম আনে এমন বিকল্প সম্পর্কে ফার্মাসিস্টকে জিজ্ঞেস করুন।',
  },
  {
    id: 'antifungal-warfarin-statin',
    a: ['antifungal', 'fluconazole', 'ketoconazole', 'itraconazole', 'voriconazole'],
    b: ['warfarin', 'statin', 'atorvastatin', 'simvastatin', 'rosuvastatin'],
    severity: 'high',
    titleEn: 'Azole antifungal + warfarin/statin: stronger medicine effects',
    titleBn: 'অ্যাজোল অ্যান্টিফাঙ্গাল + ওয়ারফারিন/স্ট্যাটিন: ওষুধের প্রভাব বেড়ে যেতে পারে',
    infoEn: 'Fluconazole, ketoconazole, and similar antifungals can raise levels or effects of warfarin and some statins, increasing bleeding or muscle-harm risk.',
    infoBn: 'ফ্লুকোনাজল, কেটোকোনাজল ও এ ধরনের অ্যান্টিফাঙ্গাল ওয়ারফারিন এবং কিছু স্ট্যাটিনের মাত্রা বা প্রভাব বাড়িয়ে রক্তপাত বা পেশিক্ষতির ঝুঁকি বাড়াতে পারে।',
    adviceEn: 'Tell the prescriber and pharmacist about all your medicines before starting an antifungal. Do not stop prescribed medicines on your own.',
    adviceBn: 'অ্যান্টিফাঙ্গাল শুরু করার আগে আপনার সব ওষুধের কথা প্রেসক্রাইবকারী ও ফার্মাসিস্টকে জানান। নিজে থেকে প্রেসক্রাইব করা ওষুধ বন্ধ করবেন না।',
  },
  {
    id: 'nitrate-sildenafil',
    a: ['nitrate', 'glyceryl trinitrate', 'nitroglycerin', 'isosorbide mononitrate', 'isosorbide dinitrate'],
    b: ['sildenafil', 'tadalafil', 'vardenafil'],
    severity: 'high',
    titleEn: 'Nitrate heart medicine + sildenafil-type medicine: dangerous low blood pressure',
    titleBn: 'নাইট্রেট হৃদ্‌রোগের ওষুধ + সিলডেনাফিল জাতীয় ওষুধ: বিপজ্জনকভাবে প্রেশার কমে যাওয়া',
    infoEn: 'Together these can cause a sudden, severe drop in blood pressure, fainting, or heart problems.',
    infoBn: 'একসঙ্গে এগুলো হঠাৎ তীব্রভাবে রক্তচাপ কমিয়ে অজ্ঞান হওয়া বা হৃদ্‌সমস্যা ঘটাতে পারে।',
    adviceEn: 'Never combine without explicit advice from a doctor who knows your heart medicines. Call 999 for chest pain, fainting, or severe dizziness.',
    adviceBn: 'আপনার হৃদ্‌রোগের ওষুধ জানেন এমন ডাক্তারের স্পষ্ট পরামর্শ ছাড়া কখনো একসঙ্গে খাবেন না। বুকব্যথা, অজ্ঞান হওয়া বা তীব্র মাথা ঘোরা হলে ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'potassium-trimethoprim',
    a: ['potassium supplement', 'potassium chloride', 'potassium'],
    b: ['trimethoprim', 'co-trimoxazole', 'cotrimoxazole'],
    severity: 'moderate',
    titleEn: 'Potassium + trimethoprim: high potassium risk',
    titleBn: 'পটাশিয়াম + ট্রাইমেথোপ্রিম: পটাশিয়াম বেড়ে যাওয়ার ঝুঁকি',
    infoEn: 'Trimethoprim can raise blood potassium, and potassium supplements can add to that effect, especially with kidney problems.',
    infoBn: 'ট্রাইমেথোপ্রিম রক্তে পটাশিয়াম বাড়াতে পারে, আর পটাশিয়াম সাপ্লিমেন্ট সেই প্রভাব বাড়াতে পারে, বিশেষ করে কিডনির সমস্যা থাকলে।',
    adviceEn: 'Ask your doctor or pharmacist before taking potassium supplements or salt substitutes with this antibiotic.',
    adviceBn: 'এই অ্যান্টিবায়োটিকের সঙ্গে পটাশিয়াম সাপ্লিমেন্ট বা লবণের বিকল্প নেওয়ার আগে ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।',
  },
];

const DUPLICATE_CLASS_RULES = [
  {
    id: 'duplicate-nsaid-class',
    keywords: ['nsaid', 'aspirin', 'ibuprofen', 'diclofenac', 'naproxen', 'ketorolac', 'etoricoxib', 'celecoxib'],
    severity: 'caution',
    titleEn: 'More than one NSAID painkiller',
    titleBn: 'একটির বেশি এনএসএআইডি ব্যথার ওষুধ',
    infoEn: 'Taking two NSAID painkillers together usually adds side effects such as stomach irritation and bleeding without adding much benefit.',
    infoBn: 'দুটি এনএসএআইডি ব্যথার ওষুধ একসঙ্গে খেলে সাধারণত তেমন বাড়তি উপকার ছাড়াই পেটে জ্বালা ও রক্তপাতের মতো পার্শ্বপ্রতিক্রিয়া বাড়ে।',
    adviceEn: 'Ask a doctor or pharmacist which single option, if any, is suitable for you.',
    adviceBn: 'আপনার জন্য কোন একটি বিকল্প উপযুক্ত হবে কি না, ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন।',
  },
  {
    id: 'duplicate-antihistamine-class',
    keywords: ['antihistamine', 'cetirizine', 'levocetirizine', 'fexofenadine', 'loratadine', 'desloratadine', 'chlorpheniramine', 'hydroxyzine', 'promethazine', 'diphenhydramine', 'cyproheptadine', 'bilastine', 'rupatadine'],
    severity: 'caution',
    titleEn: 'More than one antihistamine',
    titleBn: 'একটির বেশি অ্যান্টিহিস্টামিন',
    infoEn: 'Taking two antihistamines together can add sleepiness, dry mouth, and other side effects.',
    infoBn: 'দুটি অ্যান্টিহিস্টামিন একসঙ্গে খেলে ঘুমঘুম ভাব, মুখ শুকানো ও অন্যান্য পার্শ্বপ্রতিক্রিয়া বাড়তে পারে।',
    adviceEn: 'Ask a doctor or pharmacist whether you need both, especially if either makes you sleepy.',
    adviceBn: 'দুটোই দরকার কি না ডাক্তার বা ফার্মাসিস্টকে জিজ্ঞেস করুন, বিশেষ করে কোনোটিতে ঘুমঘুম লাগলে।',
  },
];

function normalizeText(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/\s+/g, ' ').trim();
}

function itemName(item) {
  if (typeof item === 'string') return item.trim();
  if (!item || typeof item !== 'object') return '';
  return String(item.brand || item.generic || item.name || '').trim();
}

function itemSearchText(item) {
  if (typeof item === 'string') return normalizeText(item);
  if (!item || typeof item !== 'object') return '';
  return normalizeText([item.brand, item.generic, item.drugClass, item.class, item.name].filter(Boolean).join(' '));
}

function matchesAny(text, keywords) {
  if (!text) return false;
  const haystack = ` ${text.replace(/[-/]/g, ' ')} `;
  return keywords.some((keyword) => {
    const needle = normalizeText(keyword).replace(/[-/]/g, ' ')
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Word-boundary match (allowing a plural "s") so short keywords
    // like "arb" do not match inside "carbamazepine", and "statin"
    // does not match inside "nystatin".
    return new RegExp(`(?<![a-z0-9])${needle}s?(?![a-z0-9])`).test(haystack);
  });
}

function normalizeGenericPart(part) {
  return normalizeText(part)
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*(?:mg|mcg|g|ml|iu|%|units?)\b/g, ' ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function genericParts(item) {
  let raw = '';
  if (typeof item === 'string') raw = item;
  else if (item && typeof item === 'object') raw = item.generic || item.brand || item.name || '';
  return String(raw)
    .split('+')
    .map(normalizeGenericPart)
    .filter(Boolean);
}

/**
 * Educational interaction check only — not a substitute for a
 * doctor or pharmacist. Items may be strings or
 * { brand, generic, drugClass } objects.
 */
function checkInteractions(items) {
  const list = Array.isArray(items) ? items.filter((item) => itemName(item) || itemSearchText(item)) : [];
  const names = list.map(itemName);
  const texts = list.map(itemSearchText);
  const warnings = [];
  const seenWarnings = new Set();

  function addWarning(rule, i, j) {
    const pair = [names[i] || texts[i], names[j] || texts[j]];
    const key = [rule.id, pair.slice().sort().join('|').toLowerCase()].join('::');
    if (seenWarnings.has(key)) return;
    seenWarnings.add(key);
    const { keywords, ...publicRule } = rule;
    warnings.push({ ...publicRule, pair });
  }

  for (let i = 0; i < list.length; i += 1) {
    for (let j = i + 1; j < list.length; j += 1) {
      for (const rule of INTERACTIONS) {
        const forward = matchesAny(texts[i], rule.a) && matchesAny(texts[j], rule.b);
        const reverse = matchesAny(texts[i], rule.b) && matchesAny(texts[j], rule.a);
        if (forward || reverse) addWarning(rule, i, j);
      }
      for (const rule of DUPLICATE_CLASS_RULES) {
        if (matchesAny(texts[i], rule.keywords) && matchesAny(texts[j], rule.keywords)) {
          addWarning(rule, i, j);
        }
      }
    }
  }

  const byGeneric = new Map();
  list.forEach((item, index) => {
    const uniqueParts = [...new Set(genericParts(item))];
    for (const generic of uniqueParts) {
      if (!byGeneric.has(generic)) byGeneric.set(generic, new Map());
      byGeneric.get(generic).set(index, names[index] || generic);
    }
  });

  const duplicates = [];
  for (const [generic, brandByIndex] of byGeneric.entries()) {
    if (brandByIndex.size >= 2) {
      duplicates.push({ generic, brands: [...brandByIndex.values()] });
    }
  }
  duplicates.sort((x, y) => x.generic.localeCompare(y.generic));

  return { warnings, duplicates };
}

const FIRST_AID = [
  {
    id: 'burns',
    titleEn: 'Burns',
    titleBn: 'পোড়া',
    icon: '🔥',
    stepsEn: [
      'Move away from the heat source and make sure the area is safe.',
      'Cool the burn under cool (not cold) running water for at least 20 minutes.',
      'Remove rings, watches, or tight clothing near the burn if they come off easily.',
      'Cover loosely with a clean, non-fluffy cloth or cling film.',
      'Keep the person warm and watch for signs of shock.',
      'Call 999 or go to hospital for large, deep, facial, hand, joint, or genital burns, or burns in children.',
    ],
    stepsBn: [
      'তাপের উৎস থেকে সরে যান এবং জায়গাটি নিরাপদ কি না নিশ্চিত করুন।',
      'ঠান্ডা নয়, এমন শীতল প্রবাহমান পানিতে অন্তত ২০ মিনিট পোড়া জায়গা ঠান্ডা করুন।',
      'সহজে খোলা গেলে পোড়া জায়গার কাছের আংটি, ঘড়ি বা আঁটসাঁট কাপড় খুলে ফেলুন।',
      'পরিষ্কার, আঁশ ছাড়ে না এমন কাপড় বা ক্লিং ফিল্ম দিয়ে ঢিলেঢালাভাবে ঢেকে দিন।',
      'ব্যক্তিকে উষ্ণ রাখুন এবং শকের লক্ষণ আছে কি না খেয়াল করুন।',
      'বড়, গভীর, মুখে, হাতে, জোড়ায় বা গোপনাঙ্গে পোড়া হলে, অথবা শিশুর পোড়া হলে ৯৯৯ নম্বরে কল করুন বা হাসপাতালে যান।',
    ],
    dontEn: [
      'Do not use ice, butter, toothpaste, or home pastes on the burn.',
      'Do not break blisters or peel off stuck clothing.',
      'Do not delay cooling while searching for creams.',
    ],
    dontBn: [
      'পোড়া জায়গায় বরফ, মাখন, টুথপেস্ট বা ঘরোয়া প্রলেপ দেবেন না।',
      'ফোসকা ফাটাবেন না বা লেগে থাকা কাপড় টেনে তুলবেন না।',
      'ক্রিম খুঁজতে গিয়ে ঠান্ডা করা দেরি করবেন না।',
    ],
    hospitalEn: 'Call 999 now for burns larger than the person’s palm, deep or white/charred burns, breathing difficulty, or if the person is a baby, elderly, or unwell.',
    hospitalBn: 'পোড়া ব্যক্তির হাতের তালুর চেয়ে বড় হলে, গভীর বা সাদা/পুড়ে কালো হলে, শ্বাসকষ্ট হলে, অথবা ব্যক্তি শিশু, বয়স্ক বা অসুস্থ হলে এখনই ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'cuts-bleeding',
    titleEn: 'Cuts and bleeding',
    titleBn: 'কাটা ও রক্তপাত',
    icon: '🩹',
    stepsEn: [
      'Press firmly on the wound with a clean cloth or bandage.',
      'Keep pressing without lifting to check; add more cloth on top if blood soaks through.',
      'Raise the injured part above heart level if possible.',
      'If an object is stuck in the wound, press around it, not on it.',
      'Once bleeding slows, cover with a clean dressing and keep the person still and warm.',
      'Call 999 for heavy bleeding, spurting blood, or bleeding that does not stop.',
    ],
    stepsBn: [
      'পরিষ্কার কাপড় বা ব্যান্ডেজ দিয়ে ক্ষতের ওপর জোরে চাপ দিন।',
      'দেখার জন্য তুলে না ফেলে চাপ ধরে রাখুন; রক্ত ভিজে গেলে ওপরে আরও কাপড় দিন।',
      'সম্ভব হলে আহত অংশ হৃদ্‌যন্ত্রের চেয়ে উঁচুতে তুলুন।',
      'ক্ষতে কিছু গেঁথে থাকলে সেটির ওপর নয়, চারপাশে চাপ দিন।',
      'রক্তপাত কমলে পরিষ্কার ড্রেসিং দিয়ে ঢেকে ব্যক্তিকে স্থির ও উষ্ণ রাখুন।',
      'বেশি রক্তপাত, ফিনকি দিয়ে রক্ত বের হওয়া বা রক্তপাত না থামলে ৯৯৯ নম্বরে কল করুন।',
    ],
    dontEn: [
      'Do not remove a stuck object from the wound.',
      'Do not apply a tight tourniquet unless trained and bleeding is life-threatening.',
      'Do not wash a deep wound aggressively while it is bleeding heavily.',
    ],
    dontBn: [
      'ক্ষতে গেঁথে থাকা বস্তু তুলবেন না।',
      'প্রশিক্ষণ না থাকলে এবং রক্তপাত প্রাণঘাতী না হলে শক্ত টুর্নিকেট বাঁধবেন না।',
      'বেশি রক্তপাতের সময় গভীর ক্ষত জোরে ধুবেন না।',
    ],
    hospitalEn: 'Call 999 now for heavy or spurting bleeding, a deep or gaping cut, numbness, pale/cold skin, confusion, or signs of shock.',
    hospitalBn: 'বেশি বা ফিনকি দিয়ে রক্তপাত, গভীর বা ফাঁক হয়ে থাকা কাটা, অবশ ভাব, ফ্যাকাশে/ঠান্ডা ত্বক, বিভ্রান্তি বা শকের লক্ষণ থাকলে এখনই ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'choking',
    titleEn: 'Choking',
    titleBn: 'গলায় কিছু আটকে যাওয়া',
    icon: '🫁',
    stepsEn: [
      'Ask, “Are you choking?” Encourage coughing if the person can cough or speak.',
      'If coughing is weak or silent, give up to 5 firm back blows between the shoulder blades.',
      'If still choking, give up to 5 abdominal thrusts (Heimlich manoeuvre) if trained.',
      'Alternate back blows and abdominal thrusts while the person remains conscious.',
      'Call 999 early, or ask someone else to call while you help.',
      'If the person becomes unconscious, start CPR if trained and follow the 999 operator’s instructions.',
    ],
    stepsBn: [
      'জিজ্ঞেস করুন, “গলায় কিছু আটকেছে?” ব্যক্তি কাশতে বা কথা বলতে পারলে কাশতে উৎসাহ দিন।',
      'কাশি দুর্বল বা শব্দহীন হলে দুই কাঁধের হাড়ের মাঝে সর্বোচ্চ ৫টি জোরালো পিঠে আঘাত দিন।',
      'তবু আটকে থাকলে প্রশিক্ষণ থাকলে সর্বোচ্চ ৫টি পেটে চাপ (হাইমলিক পদ্ধতি) দিন।',
      'ব্যক্তি সচেতন থাকলে পিঠে আঘাত ও পেটে চাপ পর্যায়ক্রমে দিন।',
      'আগেভাগে ৯৯৯ নম্বরে কল করুন, অথবা আপনি সাহায্য করার সময় অন্য কাউকে কল করতে বলুন।',
      'ব্যক্তি অজ্ঞান হলে প্রশিক্ষণ থাকলে সিপিআর শুরু করুন এবং ৯৯৯ অপারেটরের নির্দেশ মানুন।',
    ],
    dontEn: [
      'Do not do a blind finger sweep in the mouth.',
      'Do not give food or drink.',
      'Do not slap the back while the person is coughing effectively.',
    ],
    dontBn: [
      'মুখের ভেতর আন্দাজে আঙুল ঢুকিয়ে খুঁজবেন না।',
      'খাবার বা পানীয় দেবেন না।',
      'ব্যক্তি কার্যকরভাবে কাশতে পারলে পিঠে আঘাত করবেন না।',
    ],
    hospitalEn: 'Call 999 now if the person cannot breathe, speak, or cough effectively, turns blue, or becomes unconscious. Get checked after any choking episode.',
    hospitalBn: 'ব্যক্তি শ্বাস নিতে, কথা বলতে বা কার্যকরভাবে কাশতে না পারলে, নীল হয়ে গেলে বা অজ্ঞান হলে এখনই ৯৯৯ নম্বরে কল করুন। গলায় আটকানোর ঘটনার পর পরীক্ষা করিয়ে নিন।',
  },
  {
    id: 'fainting',
    titleEn: 'Fainting',
    titleBn: 'অজ্ঞান হয়ে যাওয়া / মূর্ছা',
    icon: '😵',
    stepsEn: [
      'Lay the person flat on their back in a safe place.',
      'Raise their legs slightly if there is no injury and breathing is normal.',
      'Loosen tight clothing and give fresh air.',
      'Check breathing and responsiveness; call 999 if not breathing normally.',
      'If vomiting or still unconscious but breathing, roll them onto their side (recovery position).',
      'When they recover, help them sit up slowly and rest; seek medical advice about the cause.',
    ],
    stepsBn: [
      'নিরাপদ জায়গায় ব্যক্তিকে চিত করে শুইয়ে দিন।',
      'আঘাত না থাকলে এবং শ্বাস স্বাভাবিক থাকলে পা সামান্য উঁচু করুন।',
      'আঁটসাঁট কাপড় ঢিলা করুন এবং খোলা বাতাসের ব্যবস্থা করুন।',
      'শ্বাস ও সাড়া আছে কি না দেখুন; স্বাভাবিক শ্বাস না থাকলে ৯৯৯ নম্বরে কল করুন।',
      'বমি হলে বা অজ্ঞান থাকলেও শ্বাস চললে পাশ ফিরিয়ে শোয়ান (রিকভারি পজিশন)।',
      'জ্ঞান ফিরলে ধীরে বসতে সাহায্য করুন ও বিশ্রাম নিতে দিন; কারণ সম্পর্কে চিকিৎসকের পরামর্শ নিন।',
    ],
    dontEn: [
      'Do not give food or drink until fully recovered.',
      'Do not slap, shake hard, or splash lots of water on the face.',
      'Do not let them stand or walk immediately after recovering.',
    ],
    dontBn: [
      'পুরোপুরি সেরে না ওঠা পর্যন্ত খাবার বা পানীয় দেবেন না।',
      'চড় মারবেন না, জোরে ঝাঁকাবেন না বা মুখে অনেক পানি ছিটাবেন না।',
      'জ্ঞান ফেরার সঙ্গে সঙ্গে দাঁড়াতে বা হাঁটতে দেবেন না।',
    ],
    hospitalEn: 'Call 999 now for chest pain, breathing difficulty, seizure, repeated fainting, fainting during exercise, pregnancy with fainting, or no recovery within a minute.',
    hospitalBn: 'বুকব্যথা, শ্বাসকষ্ট, খিঁচুনি, বারবার অজ্ঞান হওয়া, ব্যায়ামের সময় অজ্ঞান হওয়া, গর্ভাবস্থায় অজ্ঞান হওয়া বা এক মিনিটে জ্ঞান না ফিরলে এখনই ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'snake-bite',
    titleEn: 'Snake bite',
    titleBn: 'সাপে কামড়',
    icon: '🐍',
    stepsEn: [
      'Move the person away from the snake and keep them calm and still.',
      'Call 999 and arrange fast transport to hospital.',
      'Immobilise the bitten limb with a splint or sling and keep it still.',
      'Remove rings, watches, or tight items near the bite before swelling starts.',
      'Note the time of the bite and, only if safe, the snake’s appearance; do not try to catch it.',
      'Watch breathing and responsiveness until help arrives.',
    ],
    stepsBn: [
      'ব্যক্তিকে সাপ থেকে দূরে সরান এবং শান্ত ও স্থির রাখুন।',
      '৯৯৯ নম্বরে কল করুন এবং দ্রুত হাসপাতালে নেওয়ার ব্যবস্থা করুন।',
      'কামড়ানো অঙ্গ স্প্লিন্ট বা স্লিং দিয়ে স্থির করে রাখুন।',
      'ফোলা শুরু হওয়ার আগে কামড়ের কাছের আংটি, ঘড়ি বা আঁটসাঁট জিনিস খুলে ফেলুন।',
      'কামড়ের সময় লিখে রাখুন এবং শুধু নিরাপদ হলে সাপের চেহারা মনে রাখুন; ধরতে যাবেন না।',
      'সাহায্য না আসা পর্যন্ত শ্বাস ও সাড়া খেয়াল করুন।',
    ],
    dontEn: [
      'Do not cut the wound, suck out venom, or apply herbs or chemicals.',
      'Do not apply a tight tourniquet.',
      'Do not give alcohol or let the person walk or run.',
    ],
    dontBn: [
      'ক্ষত কাটবেন না, বিষ চুষে বের করবেন না বা ভেষজ/রাসায়নিক লাগাবেন না।',
      'শক্ত টুর্নিকেট বাঁধবেন না।',
      'অ্যালকোহল দেবেন না এবং ব্যক্তিকে হাঁটতে বা দৌড়াতে দেবেন না।',
    ],
    hospitalEn: 'Call 999 and go to hospital immediately for every suspected snake bite, even if pain is mild, because symptoms can worsen later.',
    hospitalBn: 'সাপে কামড়ের সন্দেহ হলেই ব্যথা কম থাকলেও ৯৯৯ নম্বরে কল করে সঙ্গে সঙ্গে হাসপাতালে যান, কারণ লক্ষণ পরে বাড়তে পারে।',
  },
  {
    id: 'electric-shock',
    titleEn: 'Electric shock',
    titleBn: 'বিদ্যুৎস্পৃষ্ট হওয়া',
    icon: '⚡',
    stepsEn: [
      'Switch off the power at the mains if safe; do not touch the person while they are connected to electricity.',
      'If you cannot switch off, use a dry non-metal object to separate the person only if it is safe.',
      'Call 999 immediately.',
      'Check breathing and responsiveness; start CPR if trained and the person is not breathing normally.',
      'Cover burns loosely with a clean, non-fluffy cloth.',
      'Keep the person warm and still until help arrives, even if they seem recovered.',
    ],
    stepsBn: [
      'নিরাপদ হলে মেইন থেকে বিদ্যুৎ বন্ধ করুন; বিদ্যুতের সঙ্গে যুক্ত থাকা অবস্থায় ব্যক্তিকে ছোঁবেন না।',
      'বন্ধ করা না গেলে শুধু নিরাপদ হলেই শুকনো, ধাতু নয় এমন বস্তু দিয়ে ব্যক্তিকে আলাদা করুন।',
      'সঙ্গে সঙ্গে ৯৯৯ নম্বরে কল করুন।',
      'শ্বাস ও সাড়া দেখুন; স্বাভাবিক শ্বাস না থাকলে প্রশিক্ষণ থাকলে সিপিআর শুরু করুন।',
      'পোড়া জায়গা পরিষ্কার, আঁশ ছাড়ে না এমন কাপড় দিয়ে ঢিলেঢালাভাবে ঢাকুন।',
      'সেরে উঠেছে মনে হলেও সাহায্য না আসা পর্যন্ত ব্যক্তিকে উষ্ণ ও স্থির রাখুন।',
    ],
    dontEn: [
      'Do not touch the person or a metal object while power may still be on.',
      'Do not use water near live electricity.',
      'Do not assume the person is fine just because they are awake.',
    ],
    dontBn: [
      'বিদ্যুৎ চালু থাকতে পারে এমন অবস্থায় ব্যক্তি বা ধাতব বস্তু ছোঁবেন না।',
      'চালু বিদ্যুতের কাছে পানি ব্যবহার করবেন না।',
      'ব্যক্তি জেগে আছে বলেই তিনি ঠিক আছেন ধরে নেবেন না।',
    ],
    hospitalEn: 'Call 999 now for every significant electric shock, burns, chest pain, breathing difficulty, confusion, or loss of consciousness.',
    hospitalBn: 'উল্লেখযোগ্য বিদ্যুৎস্পৃষ্ট হওয়া, পোড়া, বুকব্যথা, শ্বাসকষ্ট, বিভ্রান্তি বা অজ্ঞান হলে এখনই ৯৯৯ নম্বরে কল করুন।',
  },
  {
    id: 'drowning',
    titleEn: 'Drowning',
    titleBn: 'পানিতে ডুবে যাওয়া',
    icon: '🌊',
    stepsEn: [
      'Call 999 and shout for help; do not enter dangerous water unless trained and safe.',
      'Reach or throw a rope, branch, or floating object to the person if possible.',
      'Once out of water, check responsiveness and breathing.',
      'If not breathing normally, start CPR if trained and follow the 999 operator’s instructions.',
      'If breathing but unconscious, place them on their side and keep the airway clear.',
      'Keep them warm and get hospital assessment even if they seem to recover.',
    ],
    stepsBn: [
      '৯৯৯ নম্বরে কল করুন ও সাহায্যের জন্য ডাকুন; প্রশিক্ষণ ও নিরাপত্তা না থাকলে বিপজ্জনক পানিতে নামবেন না।',
      'সম্ভব হলে দড়ি, ডাল বা ভাসমান বস্তু ব্যক্তির দিকে বাড়িয়ে বা ছুড়ে দিন।',
      'পানি থেকে তোলার পর সাড়া ও শ্বাস আছে কি না দেখুন।',
      'স্বাভাবিক শ্বাস না থাকলে প্রশিক্ষণ থাকলে সিপিআর শুরু করুন এবং ৯৯৯ অপারেটরের নির্দেশ মানুন।',
      'শ্বাস চললেও অজ্ঞান থাকলে পাশ ফিরিয়ে শোয়ান এবং শ্বাসনালি খোলা রাখুন।',
      'ব্যক্তিকে উষ্ণ রাখুন এবং সেরে উঠেছে মনে হলেও হাসপাতালে পরীক্ষা করান।',
    ],
    dontEn: [
      'Do not risk becoming a second victim in deep or fast water.',
      'Do not delay CPR to try to drain water from the lungs.',
      'Do not leave the person alone after rescue.',
    ],
    dontBn: [
      'গভীর বা স্রোতের পানিতে নিজে দ্বিতীয় শিকার হওয়ার ঝুঁকি নেবেন না।',
      'ফুসফুস থেকে পানি বের করার চেষ্টায় সিপিআর দেরি করবেন না।',
      'উদ্ধারের পর ব্যক্তিকে একা রেখে যাবেন না।',
    ],
    hospitalEn: 'Call 999 now for anyone rescued from drowning, especially with coughing, breathing difficulty, chest pain, confusion, or unconsciousness.',
    hospitalBn: 'পানিতে ডোবা থেকে উদ্ধার পাওয়া যেকোনো ব্যক্তির জন্য এখনই ৯৯৯ নম্বরে কল করুন, বিশেষ করে কাশি, শ্বাসকষ্ট, বুকব্যথা, বিভ্রান্তি বা অজ্ঞান ভাব থাকলে।',
  },
  {
    id: 'heat-stroke',
    titleEn: 'Heat stroke',
    titleBn: 'হিট স্ট্রোক / তাপজনিত অসুস্থতা',
    icon: '🌡️',
    stepsEn: [
      'Move the person to a cool, shaded place and call 999.',
      'Loosen or remove excess clothing.',
      'Cool rapidly with wet cloths, fanning, or cool water over the body if available.',
      'Apply cool wet cloths to the neck, armpits, and groin.',
      'If fully conscious and able to swallow, give small sips of cool water.',
      'Watch breathing and responsiveness until help arrives.',
    ],
    stepsBn: [
      'ব্যক্তিকে ঠান্ডা, ছায়াযুক্ত জায়গায় নিন এবং ৯৯৯ নম্বরে কল করুন।',
      'বাড়তি কাপড় ঢিলা করুন বা খুলে ফেলুন।',
      'ভেজা কাপড়, বাতাস করা বা শরীরে শীতল পানি দিয়ে দ্রুত ঠান্ডা করুন, যদি পাওয়া যায়।',
      'ঘাড়, বগল ও কুঁচকিতে ঠান্ডা ভেজা কাপড় দিন।',
      'পুরোপুরি সচেতন থাকলে এবং গিলতে পারলে অল্প অল্প করে শীতল পানি খেতে দিন।',
      'সাহায্য না আসা পর্যন্ত শ্বাস ও সাড়া খেয়াল করুন।',
    ],
    dontEn: [
      'Do not give fluids if the person is confused, vomiting, or unconscious.',
      'Do not use very cold ice baths unless instructed by emergency professionals.',
      'Do not delay cooling while waiting for transport.',
    ],
    dontBn: [
      'ব্যক্তি বিভ্রান্ত, বমি করছেন বা অজ্ঞান থাকলে পানীয় দেবেন না।',
      'জরুরি সেবার পেশাদাররা না বললে খুব ঠান্ডা বরফ-পানিতে ডোবাবেন না।',
      'পরিবহনের অপেক্ষায় ঠান্ডা করা দেরি করবেন না।',
    ],
    hospitalEn: 'Call 999 now for high body temperature with confusion, hot dry skin, seizure, fainting, vomiting, or no improvement with cooling.',
    hospitalBn: 'বিভ্রান্তিসহ শরীরের বেশি তাপমাত্রা, গরম শুকনো ত্বক, খিঁচুনি, অজ্ঞান হওয়া, বমি বা ঠান্ডা করেও উন্নতি না হলে এখনই ৯৯৯ নম্বরে কল করুন।',
  },
];

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

const calculators = {
  bmi(weightKg, heightCm) {
    if (!isFiniteNumber(weightKg) || !isFiniteNumber(heightCm)) return null;
    if (weightKg < 10 || weightKg > 500 || heightCm < 50 || heightCm > 250) return null;
    const heightM = heightCm / 100;
    const value = round1(weightKg / (heightM * heightM));
    let categoryEn;
    let categoryBn;
    if (value < 18.5) {
      categoryEn = 'Underweight';
      categoryBn = 'ওজন কম';
    } else if (value < 25) {
      categoryEn = 'Normal weight';
      categoryBn = 'স্বাভাবিক ওজন';
    } else if (value < 30) {
      categoryEn = 'Overweight';
      categoryBn = 'অতিরিক্ত ওজন';
    } else {
      categoryEn = 'Obese';
      categoryBn = 'স্থূলতা';
    }
    return { value, categoryEn, categoryBn };
  },

  idealWeight(heightCm) {
    if (!isFiniteNumber(heightCm) || heightCm < 50 || heightCm > 250) return null;
    const heightM = heightCm / 100;
    return {
      minKg: round1(18.5 * heightM * heightM),
      maxKg: round1(24.9 * heightM * heightM),
    };
  },

  waterIntake(weightKg) {
    if (!isFiniteNumber(weightKg) || weightKg < 10 || weightKg > 500) return null;
    const liters = round1(weightKg * 0.033);
    const glasses = Math.max(1, Math.round((liters * 1000) / 250));
    return {
      liters,
      glasses,
      noteEn: 'General estimate only. Needs vary with heat, activity, illness, pregnancy, and medical advice.',
      noteBn: 'এটি শুধু সাধারণ ধারণা। গরম, কাজের ধরন, অসুস্থতা, গর্ভাবস্থা ও চিকিৎসকের পরামর্শ অনুযায়ী প্রয়োজন বদলাতে পারে।',
    };
  },

  dueDate(lmpISO, todayISO) {
    const parseISODate = (value) => {
      if (typeof value !== 'string') return null;
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
      if (!match) return null;
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) return null;
      return date;
    };

    const lmp = parseISODate(lmpISO);
    if (!lmp) return null;

    let today;
    if (todayISO === undefined || todayISO === null) {
      const now = new Date();
      today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    } else {
      today = parseISODate(todayISO);
      if (!today) return null;
    }

    const dayMs = 24 * 60 * 60 * 1000;
    const elapsedDays = Math.floor((today.getTime() - lmp.getTime()) / dayMs);
    if (elapsedDays < 0 || elapsedDays > 45 * 7) return null;

    const due = new Date(lmp.getTime() + 280 * dayMs);
    const dueISO = due.toISOString().slice(0, 10);
    return {
      dueISO,
      weeksPregnant: round1(elapsedDays / 7),
    };
  },
};

module.exports = { INTERACTIONS, checkInteractions, FIRST_AID, calculators };
