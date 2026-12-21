'use strict';
/*
 * MedSheba health education data and helpers.
 * SAFETY: Educational information only. This module does not provide a
 * definitive diagnosis, personal prescription, dose, or treatment duration.
 * Possible conditions are possibilities to discuss with a qualified clinician.
 * Emergency symptoms should be assessed immediately at the nearest hospital.
 */

function S(id, nameEn, nameBn, categoryEn, categoryBn, keywords) {
  return { id, nameEn, nameBn, categoryEn, categoryBn, keywords };
}

const SYMPTOMS = [
  S('fever', 'Fever', 'জ্বর', 'General', 'সাধারণ', ['fever', 'temperature', 'jor', 'জ্বর', 'গা গরম']),
  S('cough', 'Cough', 'কাশি', 'Respiratory', 'শ্বাসতন্ত্র', ['cough', 'kashi', 'কাশি', 'খুসখুসে কাশি']),
  S('headache', 'Headache', 'মাথাব্যথা', 'Pain', 'ব্যথা', ['headache', 'matha betha', 'matha bethya', 'মাথাব্যথা', 'মাথা ব্যথা']),
  S('chest_pain', 'Chest pain', 'বুকে ব্যথা', 'Pain', 'ব্যথা', ['chest pain', 'buk betha', 'buke betha', 'বুকে ব্যথা', 'বুক ব্যথা']),
  S('breathlessness', 'Breathlessness', 'শ্বাসকষ্ট', 'Respiratory', 'শ্বাসতন্ত্র', ['breathlessness', 'shortness of breath', 'breathing difficulty', 'shash koshto', 'shaskosto', 'শ্বাসকষ্ট', 'দম বন্ধ']),
  S('abdominal_pain', 'Abdominal pain', 'পেটে ব্যথা', 'Digestive', 'পরিপাকতন্ত্র', ['abdominal pain', 'stomach pain', 'pet betha', 'pete betha', 'পেটে ব্যথা', 'পেট ব্যথা']),
  S('vomiting', 'Vomiting', 'বমি', 'Digestive', 'পরিপাকতন্ত্র', ['vomiting', 'vomit', 'bomi', 'বমি', 'বমি বমি ভাব']),
  S('diarrhea', 'Diarrhea', 'পাতলা পায়খানা', 'Digestive', 'পরিপাকতন্ত্র', ['diarrhea', 'diarrhoea', 'loose stool', 'patla paykhana', 'পাতলা পায়খানা', 'ডায়রিয়া']),
  S('weakness', 'Weakness / tiredness', 'দুর্বলতা / ক্লান্তি', 'General', 'সাধারণ', ['weakness', 'tiredness', 'fatigue', 'durbol', 'durbolota', 'দুর্বল', 'ক্লান্তি']),
  S('joint_pain', 'Joint pain', 'গিঁটে ব্যথা', 'Pain', 'ব্যথা', ['joint pain', 'joint ache', 'git betha', 'গিঁটে ব্যথা', 'জয়েন্টে ব্যথা']),
  S('skin_rash', 'Skin rash', 'ত্বকে র‍্যাশ', 'Skin', 'ত্বক', ['skin rash', 'rash', 'red spots', 'rash uthse', 'র‍্যাশ', 'লাল দাগ', 'ফুসকুড়ি']),
  S('frequent_urination', 'Frequent urination', 'ঘন ঘন প্রস্রাব', 'Urinary', 'প্রস্রাব', ['frequent urination', 'urinating often', 'ghono ghono prosrab', 'bar bar prosrab', 'ঘন ঘন প্রস্রাব', 'বারবার প্রস্রাব']),
  S('weight_loss', 'Weight loss', 'ওজন কমে যাওয়া', 'General', 'সাধারণ', ['weight loss', 'losing weight', 'ojon kome', 'ওজন কমে', 'ওজন কমছে']),
  S('body_ache', 'Body ache', 'শরীর ব্যথা', 'Pain', 'ব্যথা', ['body ache', 'body pain', 'shorir betha', 'ga betha', 'শরীর ব্যথা', 'গা ব্যথা']),
  S('sore_throat', 'Sore throat', 'গলা ব্যথা', 'Respiratory', 'শ্বাসতন্ত্র', ['sore throat', 'throat pain', 'gola betha', 'গলা ব্যথা']),
  S('runny_nose', 'Runny nose / sneezing', 'নাক দিয়ে পানি পড়া / হাঁচি', 'Respiratory', 'শ্বাসতন্ত্র', ['runny nose', 'sneezing', 'sneeze', 'hachi', 'nak diye pani', 'হাঁচি', 'নাক দিয়ে পানি', 'সর্দি']),
  S('burning_urination', 'Burning urination', 'প্রস্রাবে জ্বালাপোড়া', 'Urinary', 'প্রস্রাব', ['burning urination', 'burning urine', 'prosrabe jala', 'prosrab e jala', 'প্রস্রাবে জ্বালা', 'প্রস্রাবে জ্বালাপোড়া']),
  S('jaundice', 'Yellow eyes / jaundice', 'চোখ হলুদ / জন্ডিস', 'General', 'সাধারণ', ['jaundice', 'yellow eyes', 'yellow skin', 'chokh holud', 'jondis', 'চোখ হলুদ', 'জন্ডিস']),
  S('swelling_legs', 'Swelling of legs', 'পা ফোলা', 'General', 'সাধারণ', ['swelling legs', 'leg swelling', 'swollen feet', 'pa fola', 'পা ফোলা', 'পা ফুলে']),
  S('palpitations', 'Palpitations', 'বুক ধড়ফড়', 'Heart', 'হৃদ্‌যন্ত্র', ['palpitations', 'heart racing', 'buk dhorfor', 'বুক ধড়ফড়', 'হৃদস্পন্দন বেড়ে']),
  S('dizziness', 'Dizziness', 'মাথা ঘোরা', 'Neurological', 'স্নায়ু', ['dizziness', 'dizzy', 'matha ghora', 'matha ghurche', 'মাথা ঘোরা', 'মাথা ঘুরছে']),
  S('back_pain', 'Back pain', 'কোমর / পিঠে ব্যথা', 'Pain', 'ব্যথা', ['back pain', 'komor betha', 'pithe betha', 'কোমর ব্যথা', 'পিঠে ব্যথা']),
  S('tooth_pain', 'Tooth pain', 'দাঁতে ব্যথা', 'Dental', 'দাঁত', ['tooth pain', 'toothache', 'dat betha', 'date betha', 'দাঁতে ব্যথা', 'দাঁত ব্যথা']),
  S('ear_pain', 'Ear pain', 'কানে ব্যথা', 'Ear, nose and throat', 'কান, নাক ও গলা', ['ear pain', 'earache', 'kan betha', 'kane betha', 'কানে ব্যথা', 'কান ব্যথা']),
  S('eye_redness', 'Eye redness', 'চোখ লাল', 'Eye', 'চোখ', ['eye redness', 'red eye', 'chokh lal', 'চোখ লাল']),
  S('constipation', 'Constipation', 'কোষ্ঠকাঠিন্য', 'Digestive', 'পরিপাকতন্ত্র', ['constipation', 'hard stool', 'koshthokathinno', 'paykhana kosha', 'কোষ্ঠকাঠিন্য', 'পায়খানা কষা']),
  S('acidity', 'Acidity / heartburn', 'অ্যাসিডিটি / বুক জ্বালা', 'Digestive', 'পরিপাকতন্ত্র', ['acidity', 'heartburn', 'acid reflux', 'buk jala', 'gas', 'বুক জ্বালা', 'অ্যাসিডিটি', 'গ্যাস']),
  S('loss_appetite', 'Loss of appetite', 'খিদে কমে যাওয়া', 'General', 'সাধারণ', ['loss of appetite', 'no appetite', 'khida nai', 'khide kom', 'খিদে কম', 'রুচি নেই']),
  S('night_sweats', 'Night sweats', 'রাতে ঘাম', 'General', 'সাধারণ', ['night sweats', 'sweating at night', 'rate gham', 'রাতে ঘাম']),
  S('bleeding', 'Bleeding', 'রক্তপাত', 'General', 'সাধারণ', ['bleeding', 'blood loss', 'rokto porche', 'রক্তপাত', 'রক্ত পড়ছে']),
  S('unconscious', 'Unconscious / fainting', 'অজ্ঞান / মূর্ছা', 'Emergency', 'জরুরি', ['unconscious', 'fainted', 'fainting', 'oggan', 'অজ্ঞান', 'মূর্ছা', 'জ্ঞান হারিয়ে']),
  S('severe_bleeding', 'Severe bleeding', 'প্রচণ্ড রক্তপাত', 'Emergency', 'জরুরি', ['severe bleeding', 'heavy bleeding', 'prochondo rokto', 'অতিরিক্ত রক্তপাত', 'প্রচণ্ড রক্তপাত']),
  S('stroke_sign', 'Face / arm weakness (stroke sign)', 'মুখ / হাত দুর্বল (স্ট্রোকের লক্ষণ)', 'Emergency', 'জরুরি', ['face weakness', 'arm weakness', 'face drooping', 'speech difficulty', 'mukh beke', 'hat durbol', 'মুখ বেঁকে', 'হাত দুর্বল', 'কথা জড়িয়ে']),
  S('sweating_cold', 'Cold sweating', 'ঠান্ডা ঘাম', 'Heart', 'হৃদ্‌যন্ত্র', ['cold sweat', 'cold sweating', 'thanda gham', 'ঠান্ডা ঘাম']),
  S('thirst_excessive', 'Excessive thirst', 'অতিরিক্ত তৃষ্ণা', 'General', 'সাধারণ', ['excessive thirst', 'very thirsty', 'beshi pipasa', 'অতিরিক্ত তৃষ্ণা', 'বেশি পিপাসা']),
  S('hair_loss', 'Hair loss', 'চুল পড়া', 'Skin', 'ত্বক', ['hair loss', 'hair fall', 'chul porche', 'চুল পড়ছে', 'চুল পড়া']),
  S('menstrual_irregularity', 'Menstrual irregularity', 'মাসিকের অনিয়ম', 'Women’s health', 'নারীস্বাস্থ্য', ['irregular period', 'menstrual irregularity', 'period oniyom', 'মাসিকের অনিয়ম', 'পিরিয়ড অনিয়ম']),
  S('itching', 'Itching', 'চুলকানি', 'Skin', 'ত্বক', ['itching', 'itchy', 'chulkani', 'চুলকানি']),
  S('wheezing', 'Wheezing', 'বুকে শাঁ শাঁ শব্দ', 'Respiratory', 'শ্বাসতন্ত্র', ['wheezing', 'wheeze', 'buke sha sha', 'বুকে শাঁ শাঁ', 'শ্বাসে শব্দ']),
];

const SPECIALTIES = [
  { key: 'medicine', nameEn: 'Medicine', nameBn: 'মেডিসিন' },
  { key: 'cardiology', nameEn: 'Cardiology (heart)', nameBn: 'কার্ডিওলজি (হৃদ্‌রোগ)' },
  { key: 'gastro', nameEn: 'Gastroenterology', nameBn: 'গ্যাস্ট্রোএন্টারোলজি' },
  { key: 'nephro', nameEn: 'Nephrology (kidney)', nameBn: 'নেফ্রোলজি (কিডনি)' },
  { key: 'endo', nameEn: 'Endocrinology / diabetes', nameBn: 'এন্ডোক্রিনোলজি / ডায়াবেটিস' },
  { key: 'resp', nameEn: 'Respiratory / chest', nameBn: 'শ্বাসতন্ত্র / বক্ষব্যাধি' },
  { key: 'neuro', nameEn: 'Neurology', nameBn: 'নিউরোলজি (স্নায়ু)' },
  { key: 'derma', nameEn: 'Dermatology (skin)', nameBn: 'ডার্মাটোলজি (ত্বক)' },
  { key: 'ent', nameEn: 'ENT (ear, nose, throat)', nameBn: 'ইএনটি (কান, নাক, গলা)' },
  { key: 'eye', nameEn: 'Ophthalmology (eye)', nameBn: 'চক্ষু' },
  { key: 'dental', nameEn: 'Dental', nameBn: 'ডেন্টাল (দাঁত)' },
  { key: 'gynae', nameEn: 'Gynaecology / obstetrics', nameBn: 'গাইনি / প্রসূতি' },
  { key: 'ortho', nameEn: 'Orthopaedics (bone and joint)', nameBn: 'অর্থোপেডিক (হাড় ও গিঁট)' },
  { key: 'hepatology', nameEn: 'Hepatology (liver)', nameBn: 'হেপাটোলজি (লিভার)' },
  { key: 'infectious', nameEn: 'Infectious diseases', nameBn: 'সংক্রামক রোগ' },
  { key: 'surgery', nameEn: 'General surgery', nameBn: 'জেনারেল সার্জারি' },
  { key: 'pediatrics', nameEn: 'Paediatrics (children)', nameBn: 'শিশু' },
  { key: 'urology', nameEn: 'Urology', nameBn: 'ইউরোলজি' },
];

function T(nameEn, nameBn, purposeEn, purposeBn) {
  return { nameEn, nameBn, purposeEn, purposeBn };
}
function F(id, qEn, qBn, yesBoost, extra) {
  return Object.assign({ id, qEn, qBn, yesBoost: yesBoost || {} }, extra || {});
}

const CONDITIONS = [
  {
    id: 'viral_fever_cold', nameEn: 'Viral fever / common cold (possible)', nameBn: 'ভাইরাল জ্বর / সাধারণ সর্দি (সম্ভাব্য)',
    symptoms: { fever: 2, cough: 2, runny_nose: 3, sore_throat: 2, body_ache: 2, headache: 1, weakness: 1 },
    tests: [T('CBC', 'সিবিসি', 'Blood cell pattern when fever persists', 'জ্বর দীর্ঘস্থায়ী হলে রক্তকণিকার ধরন দেখতে')],
    specialistEn: 'Medicine specialist', specialistBn: 'মেডিসিন বিশেষজ্ঞ', specialty: 'medicine',
    homeEn: 'Rest, drink enough fluids, and monitor temperature. Seek care if fever persists or breathing worsens.',
    homeBn: 'বিশ্রাম নিন, পর্যাপ্ত তরল পান করুন এবং তাপমাত্রা খেয়াল রাখুন। জ্বর থেকে গেলে বা শ্বাসকষ্ট বাড়লে চিকিৎসা নিন।',
    classes: ['Analgesic & Antipyretic', 'Antihistamine', 'Cough & Cold'],
    redFlagsEn: ['Breathlessness', 'Fever lasting several days', 'Severe weakness or confusion'],
    redFlagsBn: ['শ্বাসকষ্ট', 'কয়েক দিন ধরে জ্বর', 'প্রচণ্ড দুর্বলতা বা বিভ্রান্তি'],
    followUps: [
      F('viral_runny', 'Is the nose running or are you sneezing a lot?', 'নাক দিয়ে পানি পড়ছে বা বেশি হাঁচি হচ্ছে কি?', { viral_fever_cold: 3 }),
      F('viral_contact', 'Does someone close to you have a similar cold?', 'কাছের কারও একই ধরনের সর্দি আছে কি?', { viral_fever_cold: 1 }),
    ],
  },
  {
    id: 'dengue', nameEn: 'Dengue (possible)', nameBn: 'ডেঙ্গু (সম্ভাব্য)',
    symptoms: { fever: 3, body_ache: 3, headache: 2, joint_pain: 2, skin_rash: 2, vomiting: 1, weakness: 2, bleeding: 2, abdominal_pain: 1 },
    tests: [T('CBC with platelet count', 'প্লাটিলেটসহ সিবিসি', 'Platelet and blood cell changes', 'প্লাটিলেট ও রক্তকণিকার পরিবর্তন দেখতে'), T('Dengue NS1 / IgM as advised', 'পরামর্শ অনুযায়ী ডেঙ্গু NS1 / IgM', 'Dengue testing at the right stage', 'সঠিক পর্যায়ে ডেঙ্গু পরীক্ষা করতে')],
    specialistEn: 'Medicine / infectious disease specialist', specialistBn: 'মেডিসিন / সংক্রামক রোগ বিশেষজ্ঞ', specialty: 'infectious',
    homeEn: 'Drink fluids, rest, use mosquito protection, and get tested promptly in dengue season. Avoid aspirin or ibuprofen-type painkillers unless a doctor advises them.',
    homeBn: 'তরল পান করুন, বিশ্রাম নিন, মশা থেকে সুরক্ষা নিন এবং ডেঙ্গুর মৌসুমে দ্রুত পরীক্ষা করুন। চিকিৎসকের পরামর্শ ছাড়া অ্যাসপিরিন বা আইবুপ্রোফেন-জাতীয় ব্যথানাশক এড়িয়ে চলুন।',
    classes: ['Analgesic & Antipyretic'],
    redFlagsEn: ['Bleeding from gums or nose', 'Severe abdominal pain or repeated vomiting', 'Extreme sleepiness, cold hands or feet'],
    redFlagsBn: ['মাড়ি বা নাক থেকে রক্তপাত', 'প্রচণ্ড পেটব্যথা বা বারবার বমি', 'অতিরিক্ত ঘুমঘুম ভাব, হাত-পা ঠান্ডা'],
    followUps: [
      F('dengue_behind_eye', 'Is there pain behind the eyes?', 'চোখের পেছনে ব্যথা আছে কি?', { dengue: 2 }),
      F('dengue_bleeding_gums', 'Are the gums bleeding or are there red spots on the skin?', 'মাড়ি থেকে রক্ত পড়ছে বা ত্বকে লাল দাগ আছে কি?', { dengue: 3 }, { triage: 2 }),
      F('dengue_severe_abdomen', 'Is abdominal pain severe or vomiting repeated?', 'পেটব্যথা প্রচণ্ড বা বারবার বমি হচ্ছে কি?', { dengue: 2 }, { triage: 2 }),
    ],
  },
  {
    id: 'typhoid', nameEn: 'Typhoid (possible)', nameBn: 'টাইফয়েড (সম্ভাব্য)',
    symptoms: { fever: 3, headache: 2, abdominal_pain: 2, weakness: 2, loss_appetite: 2, constipation: 1, diarrhea: 1, body_ache: 1 },
    tests: [T('Blood culture as advised', 'পরামর্শ অনুযায়ী ব্লাড কালচার', 'Identifying the infection', 'সংক্রমণ শনাক্ত করতে'), T('CBC', 'সিবিসি', 'General blood picture', 'রক্তের সাধারণ চিত্র দেখতে')],
    specialistEn: 'Medicine / infectious disease specialist', specialistBn: 'মেডিসিন / সংক্রামক রোগ বিশেষজ্ঞ', specialty: 'infectious',
    homeEn: 'Drink safe water and fluids, eat light food, and see a doctor if fever continues. Do not start an antibiotic on your own.',
    homeBn: 'নিরাপদ পানি ও তরল পান করুন, হালকা খাবার খান এবং জ্বর থেকে গেলে চিকিৎসক দেখান। নিজে থেকে অ্যান্টিবায়োটিক শুরু করবেন না।',
    classes: ['Antibiotic', 'Analgesic & Antipyretic'],
    redFlagsEn: ['Severe abdominal pain', 'Blood in stool or vomiting blood', 'Confusion or extreme weakness'],
    redFlagsBn: ['প্রচণ্ড পেটব্যথা', 'পায়খানায় রক্ত বা রক্তবমি', 'বিভ্রান্তি বা প্রচণ্ড দুর্বলতা'],
    followUps: [
      F('typhoid_long_fever', 'Has fever lasted five days or more?', 'জ্বর পাঁচ দিন বা তার বেশি ধরে আছে কি?', { typhoid: 3 }, { triage: 1 }),
      F('typhoid_unsafe_water', 'Have you recently eaten outside food or drunk unsafe water?', 'সম্প্রতি বাইরের খাবার খেয়েছেন বা অনিরাপদ পানি পান করেছেন কি?', { typhoid: 1, food_poisoning: 1 }),
    ],
  },
  {
    id: 'pneumonia', nameEn: 'Pneumonia / chest infection (possible)', nameBn: 'নিউমোনিয়া / বুকের সংক্রমণ (সম্ভাব্য)',
    symptoms: { fever: 2, cough: 2, breathlessness: 3, chest_pain: 2, weakness: 1, wheezing: 1 },
    tests: [T('Chest X-ray as advised', 'পরামর্শ অনুযায়ী বুকের এক্স-রে', 'Looking for chest infection', 'বুকের সংক্রমণ দেখতে'), T('CBC and SpO2', 'সিবিসি ও SpO2', 'Infection and oxygen level', 'সংক্রমণ ও অক্সিজেনের মাত্রা দেখতে')],
    specialistEn: 'Respiratory / medicine specialist', specialistBn: 'শ্বাসতন্ত্র / মেডিসিন বিশেষজ্ঞ', specialty: 'resp',
    homeEn: 'Rest and fluids may help, but breathlessness with fever needs prompt medical assessment.',
    homeBn: 'বিশ্রাম ও তরল সাহায্য করতে পারে, তবে জ্বরের সঙ্গে শ্বাসকষ্ট থাকলে দ্রুত চিকিৎসা মূল্যায়ন দরকার।',
    classes: ['Antibiotic', 'Analgesic & Antipyretic', 'Cough & Cold'],
    redFlagsEn: ['Fast or difficult breathing', 'Blue lips', 'Coughing blood or severe chest pain'],
    redFlagsBn: ['দ্রুত বা কষ্টকর শ্বাস', 'ঠোঁট নীল হয়ে যাওয়া', 'কাশির সঙ্গে রক্ত বা প্রচণ্ড বুকে ব্যথা'],
    followUps: [
      F('pneumonia_fast_breathing', 'Is breathing fast or difficult even at rest?', 'বিশ্রামেও শ্বাস দ্রুত বা কষ্টকর হচ্ছে কি?', { pneumonia: 3 }, { triage: 2 }),
      F('pneumonia_blood_cough', 'Is there blood in the cough?', 'কাশির সঙ্গে রক্ত আছে কি?', { pneumonia: 2 }, { triage: 2 }),
    ],
  },
  {
    id: 'asthma', nameEn: 'Asthma (possible)', nameBn: 'হাঁপানি / অ্যাজমা (সম্ভাব্য)',
    symptoms: { breathlessness: 3, wheezing: 3, cough: 2, chest_pain: 1 },
    tests: [T('Spirometry as advised', 'পরামর্শ অনুযায়ী স্পাইরোমেট্রি', 'Measuring airflow', 'বায়ুপ্রবাহ মাপতে'), T('SpO2', 'SpO2', 'Oxygen level during symptoms', 'লক্ষণের সময় অক্সিজেনের মাত্রা দেখতে')],
    specialistEn: 'Respiratory specialist', specialistBn: 'শ্বাসতন্ত্র বিশেষজ্ঞ', specialty: 'resp',
    homeEn: 'Avoid smoke and known triggers, sit upright during breathlessness, and seek urgent care if speaking becomes difficult.',
    homeBn: 'ধোঁয়া ও পরিচিত উত্তেজক এড়িয়ে চলুন, শ্বাসকষ্টে সোজা হয়ে বসুন এবং কথা বলতে কষ্ট হলে জরুরি চিকিৎসা নিন।',
    classes: ['Asthma & Respiratory', 'Steroid & Urology'],
    redFlagsEn: ['Cannot speak in full sentences', 'Blue lips or extreme breathlessness', 'Usual reliever not helping'],
    redFlagsBn: ['পুরো বাক্যে কথা বলতে না পারা', 'ঠোঁট নীল বা প্রচণ্ড শ্বাসকষ্ট', 'সাধারণ রিলিভারে উপকার না হওয়া'],
    followUps: [
      F('asthma_night', 'Do cough or wheezing worsen at night or early morning?', 'রাতে বা ভোরে কাশি বা শাঁ শাঁ শব্দ বাড়ে কি?', { asthma: 3 }),
      F('asthma_trigger', 'Do dust, smoke, or cold air trigger the symptoms?', 'ধুলা, ধোঁয়া বা ঠান্ডা বাতাসে লক্ষণ বাড়ে কি?', { asthma: 2 }),
      F('asthma_speech', 'Is it hard to speak because of breathlessness?', 'শ্বাসকষ্টের কারণে কথা বলতে কষ্ট হচ্ছে কি?', { asthma: 2 }, { triage: 3 }),
    ],
  },
  {
    id: 'gastritis_gerd', nameEn: 'Gastritis / acidity / GERD (possible)', nameBn: 'গ্যাস্ট্রাইটিস / অ্যাসিডিটি / GERD (সম্ভাব্য)',
    symptoms: { acidity: 3, abdominal_pain: 2, vomiting: 1, loss_appetite: 1, chest_pain: 1 },
    tests: [T('Endoscopy only if advised', 'শুধু পরামর্শ পেলে এন্ডোস্কোপি', 'Checking stomach and food pipe when needed', 'প্রয়োজনে পাকস্থলী ও খাদ্যনালি দেখতে')],
    specialistEn: 'Gastroenterology / medicine specialist', specialistBn: 'গ্যাস্ট্রোএন্টারোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'gastro',
    homeEn: 'Eat smaller regular meals, avoid very spicy or oily food and late heavy meals, and avoid self-medicating for a long time.',
    homeBn: 'অল্প পরিমাণে নিয়মিত খাবার খান, খুব ঝাল বা তৈলাক্ত খাবার ও রাতে ভারী খাবার এড়িয়ে চলুন এবং দীর্ঘদিন নিজে নিজে ওষুধ খাবেন না।',
    classes: ['Acid Reducer (PPI & Antacid)', 'Antiemetic & Gut'],
    redFlagsEn: ['Vomiting blood', 'Black stool', 'Severe pain, weight loss, or difficulty swallowing'],
    redFlagsBn: ['রক্তবমি', 'কালো পায়খানা', 'প্রচণ্ড ব্যথা, ওজন কমা বা গিলতে কষ্ট'],
    followUps: [
      F('gastritis_food', 'Does burning worsen after spicy food or lying down?', 'ঝাল খাবারের পর বা শুয়ে পড়লে বুক জ্বালা বাড়ে কি?', { gastritis_gerd: 3 }),
      F('gastritis_painkiller', 'Do you often take painkillers on an empty stomach?', 'খালি পেটে প্রায়ই ব্যথানাশক খান কি?', { gastritis_gerd: 1, peptic_ulcer: 2 }),
    ],
  },
  {
    id: 'peptic_ulcer', nameEn: 'Peptic ulcer (possible)', nameBn: 'পেপটিক আলসার (সম্ভাব্য)',
    symptoms: { abdominal_pain: 3, acidity: 2, vomiting: 2, loss_appetite: 1, weight_loss: 1, weakness: 1 },
    tests: [T('Endoscopy as advised', 'পরামর্শ অনুযায়ী এন্ডোস্কোপি', 'Directly checking for an ulcer', 'আলসার আছে কি না সরাসরি দেখতে'), T('H. pylori test as advised', 'পরামর্শ অনুযায়ী এইচ. পাইলোরি পরীক্ষা', 'Checking a common ulcer cause', 'আলসারের একটি সাধারণ কারণ দেখতে')],
    specialistEn: 'Gastroenterology specialist', specialistBn: 'গ্যাস্ট্রোএন্টারোলজি বিশেষজ্ঞ', specialty: 'gastro',
    homeEn: 'Avoid alcohol, smoking, and unnecessary painkillers; seek care for persistent upper abdominal pain.',
    homeBn: 'মদ, ধূমপান ও অপ্রয়োজনীয় ব্যথানাশক এড়িয়ে চলুন; পেটের ওপরের ব্যথা থেকে গেলে চিকিৎসা নিন।',
    classes: ['Acid Reducer (PPI & Antacid)', 'Antibiotic'],
    redFlagsEn: ['Vomiting blood or coffee-like material', 'Black tarry stool', 'Sudden severe abdominal pain'],
    redFlagsBn: ['রক্ত বা কফির মতো বমি', 'কালো আলকাতরার মতো পায়খানা', 'হঠাৎ প্রচণ্ড পেটব্যথা'],
    followUps: [
      F('ulcer_black_stool', 'Is the stool black or is there vomiting of blood?', 'পায়খানা কালো বা রক্তবমি হচ্ছে কি?', { peptic_ulcer: 3 }, { triage: 2 }),
      F('ulcer_night_pain', 'Does upper abdominal pain wake you at night?', 'পেটের ওপরের ব্যথায় রাতে ঘুম ভাঙে কি?', { peptic_ulcer: 2 }),
    ],
  },
  {
    id: 'uti', nameEn: 'Urinary tract infection, UTI (possible)', nameBn: 'প্রস্রাবের সংক্রমণ, UTI (সম্ভাব্য)',
    symptoms: { burning_urination: 3, frequent_urination: 3, abdominal_pain: 1, fever: 2, back_pain: 1 },
    tests: [T('Urine routine examination', 'প্রস্রাবের রুটিন পরীক্ষা', 'Cells, protein, sugar, and infection signs', 'কোষ, প্রোটিন, চিনি ও সংক্রমণের লক্ষণ দেখতে'), T('Urine culture as advised', 'পরামর্শ অনুযায়ী ইউরিন কালচার', 'Identifying the germ when needed', 'প্রয়োজনে জীবাণু শনাক্ত করতে')],
    specialistEn: 'Medicine / urology specialist', specialistBn: 'মেডিসিন / ইউরোলজি বিশেষজ্ঞ', specialty: 'urology',
    homeEn: 'Drink enough water unless a doctor has restricted fluids, and get a urine test before starting an antibiotic on your own.',
    homeBn: 'চিকিৎসক তরল কমাতে না বললে পর্যাপ্ত পানি পান করুন এবং নিজে অ্যান্টিবায়োটিক শুরুর আগে প্রস্রাব পরীক্ষা করুন।',
    classes: ['Antibiotic', 'Steroid & Urology'],
    redFlagsEn: ['High fever with flank pain', 'Blood in urine', 'Unable to pass urine or vomiting repeatedly'],
    redFlagsBn: ['কোমরের পাশে ব্যথাসহ বেশি জ্বর', 'প্রস্রাবে রক্ত', 'প্রস্রাব করতে না পারা বা বারবার বমি'],
    followUps: [
      F('uti_flank', 'Is there pain in the side of the back with fever?', 'জ্বরের সঙ্গে কোমরের পাশে ব্যথা আছে কি?', { uti: 2, kidney_problem: 1 }, { triage: 2 }),
      F('uti_blood', 'Is there blood in the urine?', 'প্রস্রাবে রক্ত আছে কি?', { uti: 2 }, { triage: 1 }),
    ],
  },
  {
    id: 'diabetes', nameEn: 'Diabetes / high blood sugar (possible)', nameBn: 'ডায়াবেটিস / রক্তে চিনি বেশি (সম্ভাব্য)',
    symptoms: { frequent_urination: 3, thirst_excessive: 3, weakness: 2, weight_loss: 2, itching: 1, hair_loss: 1 },
    tests: [T('Fasting blood sugar', 'খালি পেটে রক্তের চিনি', 'Blood sugar after fasting', 'খালি পেটে রক্তের চিনি মাপতে'), T('HbA1c', 'HbA1c', 'Average blood sugar over recent months', 'সাম্প্রতিক মাসগুলোর গড় রক্তের চিনি দেখতে')],
    specialistEn: 'Endocrinology / diabetes specialist', specialistBn: 'এন্ডোক্রিনোলজি / ডায়াবেটিস বিশেষজ্ঞ', specialty: 'endo',
    homeEn: 'Reduce sugary drinks and sweets, stay active as able, and confirm with blood tests rather than symptoms alone.',
    homeBn: 'মিষ্টি পানীয় ও মিষ্টি কমান, সাধ্যমতো সক্রিয় থাকুন এবং শুধু লক্ষণ নয়, রক্ত পরীক্ষায় নিশ্চিত হোন।',
    classes: ['Antidiabetic'],
    redFlagsEn: ['Vomiting with abdominal pain and fast breathing', 'Extreme thirst, confusion, or drowsiness', 'Foot wound that is not healing'],
    redFlagsBn: ['পেটব্যথা ও দ্রুত শ্বাসসহ বমি', 'অতিরিক্ত তৃষ্ণা, বিভ্রান্তি বা ঘুমঘুম ভাব', 'পায়ের ক্ষত না শুকানো'],
    followUps: [
      F('diabetes_family', 'Does a close family member have diabetes?', 'কাছের পরিবারের কারও ডায়াবেটিস আছে কি?', { diabetes: 1 }),
      F('diabetes_wound', 'Do cuts or wounds heal slowly?', 'কাটা বা ক্ষত শুকাতে দেরি হয় কি?', { diabetes: 2 }),
      F('diabetes_night_urine', 'Do you wake at night repeatedly to urinate?', 'রাতে বারবার প্রস্রাবের জন্য ঘুম ভাঙে কি?', { diabetes: 2 }),
    ],
  },
  {
    id: 'hypertension', nameEn: 'High blood pressure (possible)', nameBn: 'উচ্চ রক্তচাপ (সম্ভাব্য)',
    symptoms: { headache: 2, dizziness: 2, palpitations: 1, chest_pain: 1, breathlessness: 1, weakness: 1 },
    tests: [T('Repeated blood pressure measurement', 'বারবার রক্তচাপ মাপা', 'Confirming blood pressure over more than one reading', 'একাধিক মাপে রক্তচাপ নিশ্চিত করতে'), T('ECG, creatinine, urine and lipids as advised', 'পরামর্শ অনুযায়ী ইসিজি, ক্রিয়েটিনিন, প্রস্রাব ও লিপিড', 'Checking heart, kidney, and risk factors', 'হৃদ্‌যন্ত্র, কিডনি ও ঝুঁকি দেখতে')],
    specialistEn: 'Medicine / cardiology specialist', specialistBn: 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', specialty: 'cardiology',
    homeEn: 'Reduce added salt, avoid smoking, stay active, and measure blood pressure correctly on repeated occasions.',
    homeBn: 'অতিরিক্ত লবণ কমান, ধূমপান এড়িয়ে চলুন, সক্রিয় থাকুন এবং সঠিকভাবে বারবার রক্তচাপ মাপুন।',
    classes: ['Antihypertensive', 'Cardiac & Cholesterol'],
    redFlagsEn: ['Chest pain or breathlessness', 'Vision change, weakness, or speech difficulty', 'Very high reading with severe headache'],
    redFlagsBn: ['বুকে ব্যথা বা শ্বাসকষ্ট', 'দৃষ্টি বদল, দুর্বলতা বা কথা বলতে কষ্ট', 'প্রচণ্ড মাথাব্যথাসহ খুব বেশি রক্তচাপ'],
    followUps: [
      F('bp_high_reading', 'Has a blood pressure reading been 140/90 or higher?', 'রক্তচাপের মাপ ১৪০/৯০ বা তার বেশি এসেছে কি?', { hypertension: 3 }),
      F('bp_vision', 'Is vision blurred or changed?', 'দৃষ্টি ঝাপসা বা বদলে গেছে কি?', { hypertension: 1 }, { triage: 2 }),
    ],
  },
  {
    id: 'anemia', nameEn: 'Anaemia / low haemoglobin (possible)', nameBn: 'রক্তস্বল্পতা / হিমোগ্লোবিন কম (সম্ভাব্য)',
    symptoms: { weakness: 3, dizziness: 2, breathlessness: 1, palpitations: 1, hair_loss: 1, loss_appetite: 1 },
    tests: [T('CBC with haemoglobin', 'হিমোগ্লোবিনসহ সিবিসি', 'Confirming low haemoglobin', 'হিমোগ্লোবিন কম কি না নিশ্চিত করতে'), T('Iron studies as advised', 'পরামর্শ অনুযায়ী আয়রন পরীক্ষা', 'Looking for iron deficiency', 'আয়রনের ঘাটতি দেখতে')],
    specialistEn: 'Medicine specialist', specialistBn: 'মেডিসিন বিশেষজ্ঞ', specialty: 'medicine',
    homeEn: 'Eat iron-rich foods such as meat, eggs, lentils, and leafy greens, but find the cause with tests instead of only taking supplements.',
    homeBn: 'মাংস, ডিম, ডাল ও শাকসবজির মতো আয়রনসমৃদ্ধ খাবার খান, তবে শুধু সাপ্লিমেন্ট না খেয়ে পরীক্ষায় কারণ খুঁজুন।',
    classes: ['Vitamin & Supplement'],
    redFlagsEn: ['Fainting or severe breathlessness', 'Black stool or visible bleeding', 'Chest pain'],
    redFlagsBn: ['অজ্ঞান হওয়া বা প্রচণ্ড শ্বাসকষ্ট', 'কালো পায়খানা বা চোখে দেখা রক্তপাত', 'বুকে ব্যথা'],
    followUps: [
      F('anemia_pale', 'Do the palms, nails, or inner eyelids look pale?', 'হাতের তালু, নখ বা চোখের ভেতরের পাতা ফ্যাকাশে দেখায় কি?', { anemia: 3 }),
      F('anemia_heavy_period', 'Is menstrual bleeding very heavy?', 'মাসিকের রক্তপাত খুব বেশি হয় কি?', { anemia: 2 }),
      F('anemia_black_stool', 'Is the stool black?', 'পায়খানা কালো হচ্ছে কি?', { anemia: 2, peptic_ulcer: 2 }, { triage: 2 }),
    ],
  },
  {
    id: 'hepatitis_jaundice', nameEn: 'Hepatitis / jaundice (possible)', nameBn: 'হেপাটাইটিস / জন্ডিস (সম্ভাব্য)',
    symptoms: { jaundice: 3, weakness: 2, loss_appetite: 2, vomiting: 2, abdominal_pain: 1, itching: 1, fever: 1 },
    tests: [T('Bilirubin and ALT', 'বিলিরুবিন ও ALT', 'Jaundice level and liver inflammation', 'জন্ডিসের মাত্রা ও লিভারের প্রদাহ দেখতে'), T('Hepatitis virus tests as advised', 'পরামর্শ অনুযায়ী হেপাটাইটিস ভাইরাস পরীক্ষা', 'Identifying the type when needed', 'প্রয়োজনে ধরন শনাক্ত করতে')],
    specialistEn: 'Hepatology / medicine specialist', specialistBn: 'হেপাটোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'hepatology',
    homeEn: 'Rest, drink fluids, avoid alcohol and unnecessary medicines or herbal products, and get liver tests promptly.',
    homeBn: 'বিশ্রাম নিন, তরল পান করুন, মদ ও অপ্রয়োজনীয় ওষুধ বা ভেষজ পণ্য এড়িয়ে চলুন এবং দ্রুত লিভার পরীক্ষা করুন।',
    classes: ['Antiemetic & Gut', 'Vitamin & Supplement'],
    redFlagsEn: ['Confusion or extreme sleepiness', 'Repeated vomiting or inability to drink', 'Bleeding or severe abdominal pain'],
    redFlagsBn: ['বিভ্রান্তি বা অতিরিক্ত ঘুমঘুম ভাব', 'বারবার বমি বা পান করতে না পারা', 'রক্তপাত বা প্রচণ্ড পেটব্যথা'],
    followUps: [
      F('hepatitis_dark_urine', 'Is urine dark yellow and stool pale?', 'প্রস্রাব গাঢ় হলুদ ও পায়খানা ফ্যাকাশে হচ্ছে কি?', { hepatitis_jaundice: 3 }),
      F('hepatitis_confusion', 'Is there confusion or unusual sleepiness?', 'বিভ্রান্তি বা অস্বাভাবিক ঘুমঘুম ভাব আছে কি?', { hepatitis_jaundice: 2 }, { triage: 3 }),
    ],
  },
  {
    id: 'kidney_problem', nameEn: 'Kidney problem (possible)', nameBn: 'কিডনির সমস্যা (সম্ভাব্য)',
    symptoms: { swelling_legs: 3, frequent_urination: 1, weakness: 2, loss_appetite: 1, vomiting: 1, breathlessness: 2, back_pain: 1 },
    tests: [T('Serum creatinine and urea', 'সিরাম ক্রিয়েটিনিন ও ইউরিয়া', 'Kidney function', 'কিডনির কার্যকারিতা দেখতে'), T('Urine protein / routine examination', 'প্রস্রাবে প্রোটিন / রুটিন পরীক্ষা', 'Protein or blood leaking into urine', 'প্রস্রাবে প্রোটিন বা রক্ত যাচ্ছে কি না দেখতে')],
    specialistEn: 'Nephrology specialist', specialistBn: 'নেফ্রোলজি বিশেষজ্ঞ', specialty: 'nephro',
    homeEn: 'Do not take painkillers or herbal products casually, control blood pressure and sugar, and get kidney tests.',
    homeBn: 'যত্রতত্র ব্যথানাশক বা ভেষজ পণ্য খাবেন না, রক্তচাপ ও চিনি নিয়ন্ত্রণে রাখুন এবং কিডনি পরীক্ষা করুন।',
    classes: ['Antihypertensive', 'Steroid & Urology'],
    redFlagsEn: ['Very little or no urine', 'Breathlessness or rapidly increasing swelling', 'Confusion, repeated vomiting, or chest pain'],
    redFlagsBn: ['খুব কম প্রস্রাব বা প্রস্রাব বন্ধ', 'শ্বাসকষ্ট বা দ্রুত ফোলা বাড়া', 'বিভ্রান্তি, বারবার বমি বা বুকে ব্যথা'],
    followUps: [
      F('kidney_less_urine', 'Has urine amount become much less?', 'প্রস্রাবের পরিমাণ অনেক কমে গেছে কি?', { kidney_problem: 3 }, { triage: 2 }),
      F('kidney_foamy', 'Is urine very foamy?', 'প্রস্রাবে বেশি ফেনা হয় কি?', { kidney_problem: 2 }),
      F('kidney_face_swelling', 'Is the face or eyelids swollen in the morning?', 'সকালে মুখ বা চোখের পাতা ফোলে কি?', { kidney_problem: 2 }),
    ],
  },
  {
    id: 'hypothyroid', nameEn: 'Underactive thyroid / hypothyroidism (possible)', nameBn: 'থাইরয়েড কম কাজ করা / হাইপোথাইরয়েড (সম্ভাব্য)',
    symptoms: { weakness: 2, constipation: 2, hair_loss: 2, menstrual_irregularity: 1, joint_pain: 1, dizziness: 1 },
    tests: [T('TSH, with free T4 as advised', 'TSH, পরামর্শ অনুযায়ী ফ্রি T4', 'Thyroid hormone balance', 'থাইরয়েড হরমোনের ভারসাম্য দেখতে')],
    specialistEn: 'Endocrinology specialist', specialistBn: 'এন্ডোক্রিনোলজি বিশেষজ্ঞ', specialty: 'endo',
    homeEn: 'Confirm with a blood test; do not start or stop thyroid medicine without medical advice.',
    homeBn: 'রক্ত পরীক্ষায় নিশ্চিত হোন; চিকিৎসকের পরামর্শ ছাড়া থাইরয়েডের ওষুধ শুরু বা বন্ধ করবেন না।',
    classes: ['Hormone'],
    redFlagsEn: ['Extreme sleepiness or confusion', 'Severe swelling or breathlessness', 'Very slow pulse with fainting'],
    redFlagsBn: ['অতিরিক্ত ঘুমঘুম ভাব বা বিভ্রান্তি', 'প্রচণ্ড ফোলা বা শ্বাসকষ্ট', 'অজ্ঞানসহ খুব ধীর নাড়ি'],
    followUps: [
      F('hypo_cold_weight', 'Do you feel cold easily and has weight increased?', 'সহজে ঠান্ডা লাগে এবং ওজন বেড়েছে কি?', { hypothyroid: 3 }),
      F('hypo_dry_skin', 'Is the skin unusually dry?', 'ত্বক অস্বাভাবিক শুষ্ক হয়ে গেছে কি?', { hypothyroid: 1 }),
    ],
  },
  {
    id: 'hyperthyroid', nameEn: 'Overactive thyroid / hyperthyroidism (possible)', nameBn: 'থাইরয়েড বেশি কাজ করা / হাইপারথাইরয়েড (সম্ভাব্য)',
    symptoms: { palpitations: 3, weight_loss: 3, weakness: 1, hair_loss: 1, menstrual_irregularity: 1, diarrhea: 1, sweating_cold: 1 },
    tests: [T('TSH, with free T4/T3 as advised', 'TSH, পরামর্শ অনুযায়ী ফ্রি T4/T3', 'Thyroid hormone balance', 'থাইরয়েড হরমোনের ভারসাম্য দেখতে'), T('ECG as advised', 'পরামর্শ অনুযায়ী ইসিজি', 'Heart rhythm when palpitations are present', 'বুক ধড়ফড় থাকলে হৃদ্‌স্পন্দনের ছন্দ দেখতে')],
    specialistEn: 'Endocrinology specialist', specialistBn: 'এন্ডোক্রিনোলজি বিশেষজ্ঞ', specialty: 'endo',
    homeEn: 'Avoid excess caffeine and energy drinks, and confirm with thyroid blood tests.',
    homeBn: 'অতিরিক্ত ক্যাফেইন ও এনার্জি ড্রিংক এড়িয়ে চলুন এবং থাইরয়েডের রক্ত পরীক্ষায় নিশ্চিত হোন।',
    classes: ['Hormone', 'Cardiac & Cholesterol'],
    redFlagsEn: ['Chest pain or severe breathlessness', 'Fainting', 'Very fast or irregular heartbeat with weakness'],
    redFlagsBn: ['বুকে ব্যথা বা প্রচণ্ড শ্বাসকষ্ট', 'অজ্ঞান হওয়া', 'দুর্বলতাসহ খুব দ্রুত বা অনিয়মিত হৃদস্পন্দন'],
    followUps: [
      F('hyper_heat_tremor', 'Do you feel hot easily or have hand tremor?', 'সহজে গরম লাগে বা হাত কাঁপে কি?', { hyperthyroid: 3 }),
      F('hyper_appetite_weight', 'Is appetite increased while weight is falling?', 'খিদে বেড়েছে কিন্তু ওজন কমছে কি?', { hyperthyroid: 2 }),
    ],
  },
  {
    id: 'migraine', nameEn: 'Migraine (possible)', nameBn: 'মাইগ্রেন (সম্ভাব্য)',
    symptoms: { headache: 3, vomiting: 2, dizziness: 1, weakness: 1 },
    tests: [T('Brain imaging only if advised', 'শুধু পরামর্শ পেলে মস্তিষ্কের ইমেজিং', 'Checking warning causes when present', 'সতর্ক লক্ষণ থাকলে কারণ দেখতে')],
    specialistEn: 'Neurology / medicine specialist', specialistBn: 'নিউরোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'neuro',
    homeEn: 'Rest in a quiet dark place, drink fluids, keep regular sleep and meals, and note possible triggers.',
    homeBn: 'শান্ত অন্ধকার জায়গায় বিশ্রাম নিন, তরল পান করুন, নিয়মিত ঘুম ও খাবার রাখুন এবং সম্ভাব্য উত্তেজক লিখে রাখুন।',
    classes: ['Analgesic & Antipyretic', 'Antiemetic & Gut', 'Antiepileptic & Nerve'],
    redFlagsEn: ['Sudden worst-ever headache', 'Weakness, speech difficulty, or vision loss', 'Fever with neck stiffness'],
    redFlagsBn: ['হঠাৎ জীবনের সবচেয়ে প্রচণ্ড মাথাব্যথা', 'দুর্বলতা, কথা বলতে কষ্ট বা দৃষ্টি হারানো', 'ঘাড় শক্তসহ জ্বর'],
    followUps: [
      F('migraine_light', 'Do light or sound make the headache worse?', 'আলো বা শব্দে মাথাব্যথা বাড়ে কি?', { migraine: 3 }),
      F('migraine_one_side', 'Is the headache mainly on one side and throbbing?', 'মাথাব্যথা মূলত এক পাশে ও দপদপ করে কি?', { migraine: 2 }),
      F('migraine_worst', 'Was this a sudden worst-ever headache?', 'এটি কি হঠাৎ জীবনের সবচেয়ে প্রচণ্ড মাথাব্যথা ছিল?', { migraine: 0 }, { triage: 3 }),
    ],
  },
  {
    id: 'allergy_hives', nameEn: 'Allergy / hives (possible)', nameBn: 'অ্যালার্জি / আমবাত (সম্ভাব্য)',
    symptoms: { skin_rash: 3, itching: 3, runny_nose: 2, eye_redness: 1, breathlessness: 2, wheezing: 1 },
    tests: [T('Allergy testing only if advised', 'শুধু পরামর্শ পেলে অ্যালার্জি পরীক্ষা', 'Finding a trigger in selected cases', 'নির্বাচিত ক্ষেত্রে উত্তেজক খুঁজতে')],
    specialistEn: 'Dermatology / medicine specialist', specialistBn: 'ডার্মাটোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'derma',
    homeEn: 'Avoid the suspected trigger, do not scratch, and seek emergency care for lip or tongue swelling or breathing difficulty.',
    homeBn: 'সন্দেহজনক উত্তেজক এড়িয়ে চলুন, চুলকাবেন না এবং ঠোঁট বা জিহ্বা ফুললে বা শ্বাসকষ্ট হলে জরুরি চিকিৎসা নিন।',
    classes: ['Antihistamine', 'Topical & Skin', 'Steroid & Urology'],
    redFlagsEn: ['Swelling of lips, tongue, or throat', 'Breathlessness, wheezing, or fainting', 'Blistering or painful skin'],
    redFlagsBn: ['ঠোঁট, জিহ্বা বা গলা ফোলা', 'শ্বাসকষ্ট, শাঁ শাঁ শব্দ বা অজ্ঞান', 'ফোসকা বা ব্যথাযুক্ত ত্বক'],
    followUps: [
      F('allergy_new_trigger', 'Did it start after a new food, medicine, or cosmetic?', 'নতুন খাবার, ওষুধ বা প্রসাধনীর পর শুরু হয়েছে কি?', { allergy_hives: 3 }),
      F('allergy_lip_swelling', 'Are lips or tongue swelling, or is breathing difficult?', 'ঠোঁট বা জিহ্বা ফুলছে, বা শ্বাস নিতে কষ্ট হচ্ছে কি?', { allergy_hives: 2 }, { triage: 3 }),
    ],
  },
  {
    id: 'food_poisoning', nameEn: 'Food poisoning (possible)', nameBn: 'খাবারে বিষক্রিয়া (সম্ভাব্য)',
    symptoms: { vomiting: 3, diarrhea: 3, abdominal_pain: 3, fever: 1, weakness: 2 },
    tests: [T('Stool test only if advised', 'শুধু পরামর্শ পেলে পায়খানা পরীক্ষা', 'Looking for infection when severe or persistent', 'প্রচণ্ড বা দীর্ঘস্থায়ী হলে সংক্রমণ দেখতে')],
    specialistEn: 'Medicine / gastroenterology specialist', specialistBn: 'মেডিসিন / গ্যাস্ট্রোএন্টারোলজি বিশেষজ্ঞ', specialty: 'gastro',
    homeEn: 'Take oral rehydration solution and small sips of fluid; eat light food when vomiting settles.',
    homeBn: 'খাবার স্যালাইন ও অল্প অল্প করে তরল পান করুন; বমি কমলে হালকা খাবার খান।',
    classes: ['Antiemetic & Gut', 'Antibiotic'],
    redFlagsEn: ['Unable to keep fluids down', 'Blood in stool or vomit', 'Very little urine, dizziness, or extreme weakness'],
    redFlagsBn: ['তরল ধরে রাখতে না পারা', 'পায়খানা বা বমিতে রক্ত', 'খুব কম প্রস্রাব, মাথা ঘোরা বা প্রচণ্ড দুর্বলতা'],
    followUps: [
      F('food_others_sick', 'Did others who ate the same food become sick?', 'একই খাবার খেয়ে অন্যরাও অসুস্থ হয়েছে কি?', { food_poisoning: 3 }),
      F('food_recent_meal', 'Did symptoms start within hours of a meal?', 'খাবারের কয়েক ঘণ্টার মধ্যে লক্ষণ শুরু হয়েছে কি?', { food_poisoning: 2 }),
    ],
  },
  {
    id: 'gastroenteritis_dehydration', nameEn: 'Gastroenteritis / dehydration (possible)', nameBn: 'গ্যাস্ট্রোএন্টেরাইটিস / পানিশূন্যতা (সম্ভাব্য)',
    symptoms: { diarrhea: 3, vomiting: 2, abdominal_pain: 2, weakness: 2, fever: 1, dizziness: 2, thirst_excessive: 1 },
    tests: [T('Electrolytes and creatinine if advised', 'পরামর্শ পেলে ইলেক্ট্রোলাইট ও ক্রিয়েটিনিন', 'Salt, water, and kidney effects', 'লবণ, পানি ও কিডনির প্রভাব দেখতে'), T('Stool test if advised', 'পরামর্শ পেলে পায়খানা পরীক্ষা', 'Infection cause when needed', 'প্রয়োজনে সংক্রমণের কারণ দেখতে')],
    specialistEn: 'Medicine / gastroenterology specialist', specialistBn: 'মেডিসিন / গ্যাস্ট্রোএন্টারোলজি বিশেষজ্ঞ', specialty: 'gastro',
    homeEn: 'Use oral rehydration solution after loose stools, continue light food, and watch urine amount.',
    homeBn: 'পাতলা পায়খানার পর খাবার স্যালাইন খান, হালকা খাবার চালিয়ে যান এবং প্রস্রাবের পরিমাণ খেয়াল রাখুন।',
    classes: ['Antiemetic & Gut', 'Antibiotic'],
    redFlagsEn: ['No urine for many hours', 'Blood in stool', 'Sunken eyes, extreme sleepiness, or inability to drink'],
    redFlagsBn: ['অনেক ঘণ্টা প্রস্রাব না হওয়া', 'পায়খানায় রক্ত', 'চোখ বসে যাওয়া, অতিরিক্ত ঘুমঘুম ভাব বা পান করতে না পারা'],
    followUps: [
      F('gastro_less_urine', 'Has urine become much less or very dark?', 'প্রস্রাব অনেক কম বা খুব গাঢ় হয়েছে কি?', { gastroenteritis_dehydration: 3 }, { triage: 2 }),
      F('gastro_blood_stool', 'Is there blood or mucus in the stool?', 'পায়খানায় রক্ত বা শ্লেষ্মা আছে কি?', { gastroenteritis_dehydration: 2 }, { triage: 2 }),
      F('gastro_cannot_drink', 'Are you unable to drink or keep fluids down?', 'পান করতে বা তরল ধরে রাখতে পারছেন না কি?', { gastroenteritis_dehydration: 2 }, { triage: 2 }),
    ],
  },
  {
    id: 'heart_problem_angina', nameEn: 'Heart problem / angina (possible)', nameBn: 'হৃদ্‌রোগ / অ্যানজাইনা (সম্ভাব্য)',
    symptoms: { chest_pain: 3, breathlessness: 3, palpitations: 2, sweating_cold: 3, weakness: 1, dizziness: 1 },
    tests: [T('ECG urgently as advised', 'পরামর্শ অনুযায়ী জরুরি ইসিজি', 'Heart rhythm and strain', 'হৃদ্‌স্পন্দনের ছন্দ ও চাপ দেখতে'), T('Troponin and other heart tests as advised', 'পরামর্শ অনুযায়ী ট্রোপোনিন ও অন্যান্য হৃদ্‌পরীক্ষা', 'Heart muscle injury', 'হৃদ্‌পেশির ক্ষতি দেখতে')],
    specialistEn: 'Cardiology specialist', specialistBn: 'কার্ডিওলজি বিশেষজ্ঞ', specialty: 'cardiology',
    homeEn: 'Stop exertion and seek urgent assessment for chest pain or pressure; do not drive yourself if symptoms are severe.',
    homeBn: 'পরিশ্রম বন্ধ করুন এবং বুকে ব্যথা বা চাপ থাকলে জরুরি মূল্যায়ন নিন; লক্ষণ প্রচণ্ড হলে নিজে গাড়ি চালাবেন না।',
    classes: ['Cardiac & Cholesterol', 'Antihypertensive'],
    redFlagsEn: ['Chest pressure lasting several minutes', 'Pain spreading to arm, jaw, or back', 'Breathlessness, cold sweating, or fainting'],
    redFlagsBn: ['কয়েক মিনিট ধরে বুকে চাপ', 'হাত, চোয়াল বা পিঠে ছড়িয়ে পড়া ব্যথা', 'শ্বাসকষ্ট, ঠান্ডা ঘাম বা অজ্ঞান'],
    followUps: [
      F('heart_exertion', 'Does chest pain come with walking or exertion?', 'হাঁটা বা পরিশ্রমে বুকে ব্যথা আসে কি?', { heart_problem_angina: 3 }, { triage: 2 }),
      F('heart_radiates', 'Does pain spread to the arm, jaw, or back?', 'ব্যথা হাত, চোয়াল বা পিঠে ছড়ায় কি?', { heart_problem_angina: 3 }, { triage: 3 }),
    ],
  },
  {
    id: 'stroke_warning', nameEn: 'Stroke warning signs (possible emergency)', nameBn: 'স্ট্রোকের সতর্ক লক্ষণ (সম্ভাব্য জরুরি অবস্থা)',
    symptoms: { stroke_sign: 3, weakness: 2, dizziness: 2, headache: 2, unconscious: 2 },
    tests: [T('Emergency brain CT/MRI as advised', 'পরামর্শ অনুযায়ী জরুরি মস্তিষ্কের সিটি/এমআরআই', 'Stroke type and location', 'স্ট্রোকের ধরন ও স্থান দেখতে'), T('Blood pressure, sugar, and ECG', 'রক্তচাপ, চিনি ও ইসিজি', 'Important causes and risks', 'গুরুত্বপূর্ণ কারণ ও ঝুঁকি দেখতে')],
    specialistEn: 'Neurology / emergency specialist', specialistBn: 'নিউরোলজি / জরুরি বিভাগের বিশেষজ্ঞ', specialty: 'neuro',
    homeEn: 'Call emergency help or go to hospital immediately; note the time symptoms started and do not give food or drink if swallowing is difficult.',
    homeBn: 'অবিলম্বে জরুরি সাহায্য ডাকুন বা হাসপাতালে যান; লক্ষণ শুরুর সময় লিখে রাখুন এবং গিলতে কষ্ট হলে খাবার বা পানীয় দেবেন না।',
    classes: ['Cardiac & Cholesterol', 'Antihypertensive'],
    redFlagsEn: ['Face drooping', 'Arm or leg weakness on one side', 'Speech difficulty or sudden vision loss'],
    redFlagsBn: ['মুখ বেঁকে যাওয়া', 'এক পাশের হাত বা পা দুর্বল', 'কথা বলতে কষ্ট বা হঠাৎ দৃষ্টি হারানো'],
    followUps: [
      F('stroke_face_arm_speech', 'Is there sudden face drooping, arm weakness, or speech difficulty?', 'হঠাৎ মুখ বেঁকে যাওয়া, হাত দুর্বল বা কথা বলতে কষ্ট হচ্ছে কি?', { stroke_warning: 4 }, { triage: 3, addSymptom: 'stroke_sign' }),
      F('stroke_sudden', 'Did the weakness or speech problem start suddenly?', 'দুর্বলতা বা কথা বলার সমস্যা হঠাৎ শুরু হয়েছে কি?', { stroke_warning: 3 }, { triage: 3 }),
    ],
  },
  {
    id: 'arthritis_joint', nameEn: 'Arthritis / joint problem (possible)', nameBn: 'আর্থ্রাইটিস / গিঁটের সমস্যা (সম্ভাব্য)',
    symptoms: { joint_pain: 3, body_ache: 1, back_pain: 1, weakness: 1, fever: 1 },
    tests: [T('Uric acid, ESR/CRP as advised', 'পরামর্শ অনুযায়ী ইউরিক অ্যাসিড, ESR/CRP', 'Gout or inflammation clues', 'গাউট বা প্রদাহের ইঙ্গিত দেখতে'), T('Joint X-ray as advised', 'পরামর্শ অনুযায়ী গিঁটের এক্স-রে', 'Joint damage or wear', 'গিঁটের ক্ষতি বা ক্ষয় দেখতে')],
    specialistEn: 'Orthopaedics / rheumatology specialist', specialistBn: 'অর্থোপেডিক / রিউমাটোলজি বিশেষজ্ঞ', specialty: 'ortho',
    homeEn: 'Rest a painful swollen joint, use gentle movement when pain settles, and maintain a healthy weight.',
    homeBn: 'ব্যথা ও ফোলা গিঁটে বিশ্রাম দিন, ব্যথা কমলে হালকা নড়াচড়া করুন এবং স্বাস্থ্যকর ওজন রাখুন।',
    classes: ['Analgesic & Antipyretic', 'Vitamin & Supplement', 'Steroid & Urology'],
    redFlagsEn: ['Hot, very swollen joint with fever', 'Unable to bear weight after injury', 'Joint deformity or numbness'],
    redFlagsBn: ['জ্বরসহ গরম ও খুব ফোলা গিঁট', 'আঘাতের পর ভর দিতে না পারা', 'গিঁট বেঁকে যাওয়া বা অবশ ভাব'],
    followUps: [
      F('arthritis_morning_stiff', 'Is there morning stiffness lasting more than 30 minutes?', 'সকালে ৩০ মিনিটের বেশি শক্ত ভাব থাকে কি?', { arthritis_joint: 3 }),
      F('arthritis_hot_joint', 'Is a joint hot, red, and very swollen with fever?', 'জ্বরসহ কোনো গিঁট গরম, লাল ও খুব ফোলা কি?', { arthritis_joint: 2 }, { triage: 2 }),
      F('arthritis_big_toe', 'Did severe pain start suddenly in the big toe?', 'বুড়ো আঙুলে হঠাৎ প্রচণ্ড ব্যথা শুরু হয়েছে কি?', { arthritis_joint: 2 }),
    ],
  },
  {
    id: 'skin_infection_fungal', nameEn: 'Skin infection / fungal infection (possible)', nameBn: 'ত্বকের সংক্রমণ / ছত্রাক সংক্রমণ (সম্ভাব্য)',
    symptoms: { skin_rash: 3, itching: 3, fever: 1, body_ache: 1 },
    tests: [T('Skin scraping or culture only if advised', 'শুধু পরামর্শ পেলে ত্বকের স্ক্র্যাপিং বা কালচার', 'Identifying fungal or bacterial cause', 'ছত্রাক বা ব্যাকটেরিয়ার কারণ শনাক্ত করতে'), T('Blood sugar if infections recur', 'সংক্রমণ বারবার হলে রক্তের চিনি', 'Diabetes can make skin infections recur', 'ডায়াবেটিসে ত্বকের সংক্রমণ বারবার হতে পারে')],
    specialistEn: 'Dermatology specialist', specialistBn: 'ডার্মাটোলজি বিশেষজ্ঞ', specialty: 'derma',
    homeEn: 'Keep the area clean and dry, avoid sharing towels, and avoid mixed steroid creams unless advised.',
    homeBn: 'জায়গাটি পরিষ্কার ও শুষ্ক রাখুন, তোয়ালে ভাগ করে ব্যবহার করবেন না এবং পরামর্শ ছাড়া মিশ্র স্টেরয়েড ক্রিম এড়িয়ে চলুন।',
    classes: ['Antifungal', 'Topical & Skin', 'Antibiotic', 'Antihistamine'],
    redFlagsEn: ['Rapidly spreading redness or pain', 'Fever, pus, or red streaks', 'Face or eye swelling'],
    redFlagsBn: ['দ্রুত ছড়িয়ে পড়া লালভাব বা ব্যথা', 'জ্বর, পুঁজ বা লাল রেখা', 'মুখ বা চোখ ফোলা'],
    followUps: [
      F('skin_ring', 'Is it a ring-shaped itchy patch with a clearer centre?', 'মাঝখান তুলনামূলক পরিষ্কারসহ গোল আকারের চুলকানিযুক্ত দাগ কি?', { skin_infection_fungal: 3 }),
      F('skin_pus_fever', 'Is there pus, increasing pain, or fever?', 'পুঁজ, বাড়তে থাকা ব্যথা বা জ্বর আছে কি?', { skin_infection_fungal: 2 }, { triage: 1 }),
    ],
  },
  {
    id: 'ear_infection', nameEn: 'Ear infection (possible)', nameBn: 'কানের সংক্রমণ (সম্ভাব্য)',
    symptoms: { ear_pain: 3, fever: 2, headache: 1, dizziness: 1, runny_nose: 1 },
    tests: [T('Ear examination', 'কান পরীক্ষা', 'Looking at the ear canal and eardrum', 'কানের নালি ও পর্দা দেখতে'), T('Hearing test if advised', 'পরামর্শ পেলে শ্রবণ পরীক্ষা', 'Hearing loss that persists', 'শ্রবণ কমা থেকে গেলে দেখতে')],
    specialistEn: 'ENT specialist', specialistBn: 'ইএনটি বিশেষজ্ঞ', specialty: 'ent',
    homeEn: 'Keep the ear dry, do not insert sticks or oil, and seek care for discharge or hearing loss.',
    homeBn: 'কান শুষ্ক রাখুন, কাঠি বা তেল ঢোকাবেন না এবং স্রাব বা শ্রবণ কমলে চিকিৎসা নিন।',
    classes: ['Antibiotic', 'Analgesic & Antipyretic', 'Eye & Ear'],
    redFlagsEn: ['Swelling behind the ear', 'Severe dizziness or facial weakness', 'High fever or severe headache'],
    redFlagsBn: ['কানের পেছনে ফোলা', 'প্রচণ্ড মাথা ঘোরা বা মুখের দুর্বলতা', 'বেশি জ্বর বা প্রচণ্ড মাথাব্যথা'],
    followUps: [
      F('ear_discharge', 'Is fluid or pus coming from the ear?', 'কান থেকে তরল বা পুঁজ বের হচ্ছে কি?', { ear_infection: 3 }, { triage: 1 }),
      F('ear_hearing', 'Has hearing reduced in that ear?', 'ওই কানে শোনা কমে গেছে কি?', { ear_infection: 2 }),
    ],
  },
  {
    id: 'dental_problem', nameEn: 'Dental problem (possible)', nameBn: 'দাঁতের সমস্যা (সম্ভাব্য)',
    symptoms: { tooth_pain: 3, headache: 1, fever: 1, ear_pain: 1, bleeding: 1 },
    tests: [T('Dental examination and X-ray as advised', 'পরামর্শ অনুযায়ী দাঁত পরীক্ষা ও এক্স-রে', 'Decay, abscess, or gum problem', 'দাঁত ক্ষয়, ফোড়া বা মাড়ির সমস্যা দেখতে')],
    specialistEn: 'Dentist', specialistBn: 'ডেন্টিস্ট', specialty: 'dental',
    homeEn: 'Rinse gently with warm salt water, avoid very hot or sweet food on that side, and see a dentist for persistent pain.',
    homeBn: 'হালকা গরম লবণপানি দিয়ে আলতো করে কুলি করুন, ওই পাশে খুব গরম বা মিষ্টি খাবার এড়িয়ে চলুন এবং ব্যথা থেকে গেলে ডেন্টিস্ট দেখান।',
    classes: ['Analgesic & Antipyretic', 'Antibiotic'],
    redFlagsEn: ['Face or jaw swelling with fever', 'Difficulty opening mouth, swallowing, or breathing', 'Bleeding that does not stop'],
    redFlagsBn: ['জ্বরসহ মুখ বা চোয়াল ফোলা', 'মুখ খুলতে, গিলতে বা শ্বাস নিতে কষ্ট', 'রক্তপাত না থামা'],
    followUps: [
      F('dental_swelling', 'Is the face or gum swollen?', 'মুখ বা মাড়ি ফুলেছে কি?', { dental_problem: 3 }, { triage: 1 }),
      F('dental_hot_cold', 'Does hot, cold, or sweet food trigger the pain?', 'গরম, ঠান্ডা বা মিষ্টি খাবারে ব্যথা বাড়ে কি?', { dental_problem: 2 }),
    ],
  },
  {
    id: 'appendicitis_warning', nameEn: 'Appendicitis warning (possible)', nameBn: 'অ্যাপেন্ডিসাইটিসের সতর্ক লক্ষণ (সম্ভাব্য)',
    symptoms: { abdominal_pain: 3, vomiting: 2, fever: 2, loss_appetite: 2, constipation: 1, diarrhea: 1 },
    tests: [T('Urgent surgical examination', 'জরুরি সার্জারি পরীক্ষা', 'Assessing appendicitis risk', 'অ্যাপেন্ডিসাইটিসের ঝুঁকি মূল্যায়ন করতে'), T('CBC and ultrasound/CT as advised', 'পরামর্শ অনুযায়ী সিবিসি ও আলট্রাসনোগ্রাম/সিটি', 'Inflammation and appendix imaging', 'প্রদাহ ও অ্যাপেন্ডিক্সের ছবি দেখতে')],
    specialistEn: 'General surgeon / emergency specialist', specialistBn: 'জেনারেল সার্জন / জরুরি বিভাগের বিশেষজ্ঞ', specialty: 'surgery',
    homeEn: 'Seek urgent assessment; avoid heavy food and do not delay if pain is moving to the lower right abdomen.',
    homeBn: 'জরুরি মূল্যায়ন নিন; ভারী খাবার এড়িয়ে চলুন এবং ব্যথা পেটের নিচের ডান দিকে গেলে দেরি করবেন না।',
    classes: ['Antibiotic', 'Antiemetic & Gut'],
    redFlagsEn: ['Severe or worsening lower right abdominal pain', 'Repeated vomiting or high fever', 'Rigid abdomen or fainting'],
    redFlagsBn: ['পেটের নিচের ডান দিকে প্রচণ্ড বা বাড়তে থাকা ব্যথা', 'বারবার বমি বা বেশি জ্বর', 'পেট শক্ত হয়ে যাওয়া বা অজ্ঞান'],
    followUps: [
      F('appendix_right_lower', 'Is pain mainly in the lower right abdomen?', 'ব্যথা মূলত পেটের নিচের ডান দিকে কি?', { appendicitis_warning: 4 }, { triage: 2 }),
      F('appendix_moves', 'Did pain start near the navel and move to the lower right side?', 'ব্যথা নাভির কাছে শুরু হয়ে নিচের ডান দিকে সরে গেছে কি?', { appendicitis_warning: 3 }, { triage: 2 }),
    ],
  },
  {
    id: 'pregnancy_caution', nameEn: 'Pregnancy-related concern (needs assessment)', nameBn: 'গর্ভাবস্থাসংক্রান্ত উদ্বেগ (মূল্যায়ন দরকার)',
    symptoms: { vomiting: 2, weakness: 1, abdominal_pain: 2, bleeding: 3, swelling_legs: 1, headache: 2, dizziness: 1 },
    tests: [T('Pregnancy test if not confirmed', 'নিশ্চিত না হলে গর্ভাবস্থা পরীক্ষা', 'Confirming pregnancy', 'গর্ভাবস্থা নিশ্চিত করতে'), T('Blood pressure, urine protein, CBC and ultrasound as advised', 'পরামর্শ অনুযায়ী রক্তচাপ, প্রস্রাবে প্রোটিন, সিবিসি ও আলট্রাসনোগ্রাম', 'Mother and baby safety checks', 'মা ও শিশুর নিরাপত্তা পরীক্ষা করতে')],
    specialistEn: 'Gynaecology / obstetrics specialist', specialistBn: 'গাইনি / প্রসূতি বিশেষজ্ঞ', specialty: 'gynae',
    homeEn: 'Rest, drink fluids if able, avoid taking new medicines without pregnancy-safe medical advice, and attend antenatal care.',
    homeBn: 'বিশ্রাম নিন, পারলে তরল পান করুন, গর্ভাবস্থায় নিরাপদ চিকিৎসা পরামর্শ ছাড়া নতুন ওষুধ খাবেন না এবং গর্ভকালীন যত্নে যান।',
    classes: ['Vitamin & Supplement'],
    redFlagsEn: ['Vaginal bleeding or severe abdominal pain', 'Severe headache, vision change, or marked swelling', 'Reduced baby movement, leaking fluid, or fits'],
    redFlagsBn: ['যোনিপথে রক্তপাত বা প্রচণ্ড পেটব্যথা', 'প্রচণ্ড মাথাব্যথা, দৃষ্টি বদল বা বেশি ফোলা', 'শিশুর নড়াচড়া কমা, পানি ভাঙা বা খিঁচুনি'],
    followUps: [
      F('pregnancy_bleeding', 'Is there vaginal bleeding or severe abdominal pain?', 'যোনিপথে রক্তপাত বা প্রচণ্ড পেটব্যথা আছে কি?', { pregnancy_caution: 4 }, { triage: 3 }),
      F('pregnancy_headache_swelling', 'Is there severe headache, vision change, or marked swelling?', 'প্রচণ্ড মাথাব্যথা, দৃষ্টি বদল বা বেশি ফোলা আছে কি?', { pregnancy_caution: 3 }, { triage: 2 }),
      F('pregnancy_movement', 'Has baby movement reduced?', 'শিশুর নড়াচড়া কমে গেছে কি?', { pregnancy_caution: 3 }, { triage: 2 }),
    ],
  },
];

function L(key, nameEn, nameBn, unit, low, high, aliases, lowEn, lowBn, highEn, highBn, specialistEn, specialistBn, specialty, nextEn, nextBn, criticalLow, criticalHigh) {
  return { key, nameEn, nameBn, unit, low, high, aliases, lowEn, lowBn, highEn, highBn, specialistEn, specialistBn, specialty, nextEn, nextBn, criticalLow, criticalHigh };
}

const LAB_TESTS = [
  L('hemoglobin', 'Haemoglobin (Hb)', 'হিমোগ্লোবিন (Hb)', 'g/dL', 12, 16.5, ['hemoglobin', 'haemoglobin', 'hgb', 'hb'],
    'Low haemoglobin can mean anaemia and may cause weakness, dizziness, or breathlessness.', 'হিমোগ্লোবিন কম হলে রক্তস্বল্পতা হতে পারে এবং দুর্বলতা, মাথা ঘোরা বা শ্বাসকষ্ট হতে পারে।',
    'High haemoglobin can occur with dehydration, smoking, lung or heart problems, and needs clinical review.', 'হিমোগ্লোবিন বেশি হলে পানিশূন্যতা, ধূমপান, ফুসফুস বা হৃদ্‌রোগের সঙ্গে সম্পর্ক থাকতে পারে এবং চিকিৎসা মূল্যায়ন দরকার।',
    'Medicine specialist', 'মেডিসিন বিশেষজ্ঞ', 'medicine', 'Repeat CBC and look for the cause with a doctor.', 'সিবিসি আবার করে চিকিৎসকের সঙ্গে কারণ খুঁজুন।', 7, 20),
  L('wbc', 'White blood cells (WBC)', 'শ্বেত রক্তকণিকা (WBC)', 'x10^9/L', 4, 11, ['wbc', 'twbc', 'total wbc', 'leucocyte', 'leukocyte'],
    'Low WBC can reduce infection-fighting ability and needs review, especially with fever.', 'WBC কম হলে সংক্রমণের বিরুদ্ধে লড়ার ক্ষমতা কমতে পারে; জ্বর থাকলে বিশেষভাবে মূল্যায়ন দরকার।',
    'High WBC often occurs with infection or inflammation, but stress and some medicines can also raise it.', 'WBC বেশি প্রায়ই সংক্রমণ বা প্রদাহে হয়, তবে চাপ ও কিছু ওষুধেও বাড়তে পারে।',
    'Medicine specialist', 'মেডিসিন বিশেষজ্ঞ', 'medicine', 'Review symptoms and repeat CBC as advised.', 'লক্ষণ মূল্যায়ন করুন এবং পরামর্শ অনুযায়ী সিবিসি আবার করুন।', 2, 30),
  L('platelet', 'Platelet count', 'প্লাটিলেট সংখ্যা', 'x10^9/L', 150, 450, ['platelet', 'platelets', 'plt'],
    'Low platelets can increase bleeding risk; dengue and other illnesses can lower them.', 'প্লাটিলেট কম হলে রক্তপাতের ঝুঁকি বাড়তে পারে; ডেঙ্গুসহ বিভিন্ন রোগে কমতে পারে।',
    'High platelets can occur with inflammation, iron deficiency, or blood disorders and needs review if persistent.', 'প্লাটিলেট বেশি প্রদাহ, আয়রনের ঘাটতি বা রক্তের রোগে হতে পারে; থেকে গেলে মূল্যায়ন দরকার।',
    'Medicine / haematology specialist', 'মেডিসিন / হেমাটোলজি বিশেষজ্ঞ', 'medicine', 'Repeat CBC and seek urgent care for bleeding.', 'সিবিসি আবার করুন এবং রক্তপাত হলে জরুরি চিকিৎসা নিন।', 50, 1000),
  L('esr', 'ESR', 'ESR', 'mm/hr', 0, 20, ['esr', 'erythrocyte sedimentation'],
    'A low ESR is usually not a concern by itself.', 'ESR কম সাধারণত একা উদ্বেগের বিষয় নয়।',
    'High ESR suggests inflammation somewhere in the body but does not identify the cause alone.', 'ESR বেশি শরীরের কোথাও প্রদাহের ইঙ্গিত দিতে পারে, তবে একা কারণ শনাক্ত করে না।',
    'Medicine specialist', 'মেডিসিন বিশেষজ্ঞ', 'medicine', 'Interpret with symptoms and other tests.', 'লক্ষণ ও অন্যান্য পরীক্ষার সঙ্গে মিলিয়ে বুঝুন।', null, 100),
  L('fbs', 'Fasting blood sugar', 'খালি পেটে রক্তের চিনি', 'mmol/L', 3.9, 5.5, ['fbs', 'fasting blood sugar', 'fasting glucose', 'fbg'],
    'Low fasting sugar can cause sweating, shaking, confusion, or fainting.', 'খালি পেটে চিনি কম হলে ঘাম, কাঁপুনি, বিভ্রান্তি বা অজ্ঞান হতে পারে।',
    'High fasting sugar can indicate prediabetes or diabetes and should be confirmed.', 'খালি পেটে চিনি বেশি হলে প্রি-ডায়াবেটিস বা ডায়াবেটিসের ইঙ্গিত হতে পারে এবং নিশ্চিত করা দরকার।',
    'Endocrinology / diabetes specialist', 'এন্ডোক্রিনোলজি / ডায়াবেটিস বিশেষজ্ঞ', 'endo', 'Confirm with repeat fasting sugar or HbA1c as advised.', 'পরামর্শ অনুযায়ী আবার খালি পেটের চিনি বা HbA1c দিয়ে নিশ্চিত করুন।', 2.8, 16.7),
  L('rbs', 'Random blood sugar', 'যেকোনো সময়ের রক্তের চিনি', 'mmol/L', 3.9, 7.8, ['rbs', 'random blood sugar', 'random glucose'],
    'Low random sugar can cause sweating, shaking, confusion, or fainting.', 'রক্তের চিনি কম হলে ঘাম, কাঁপুনি, বিভ্রান্তি বা অজ্ঞান হতে পারে।',
    'High random sugar may indicate diabetes, especially with thirst and frequent urination.', 'রক্তের চিনি বেশি হলে, বিশেষ করে তৃষ্ণা ও ঘন ঘন প্রস্রাব থাকলে, ডায়াবেটিসের ইঙ্গিত হতে পারে।',
    'Endocrinology / diabetes specialist', 'এন্ডোক্রিনোলজি / ডায়াবেটিস বিশেষজ্ঞ', 'endo', 'Confirm with fasting sugar or HbA1c as advised.', 'পরামর্শ অনুযায়ী খালি পেটের চিনি বা HbA1c দিয়ে নিশ্চিত করুন।', 2.8, 16.7),
  L('hba1c', 'HbA1c', 'HbA1c', '%', 4, 5.6, ['hba1c', 'hb a1c', 'glycated hemoglobin', 'glycosylated hemoglobin'],
    'A low HbA1c can occur with some blood conditions and should be interpreted with CBC.', 'কিছু রক্তের অবস্থায় HbA1c কম হতে পারে এবং সিবিসির সঙ্গে মিলিয়ে বুঝতে হয়।',
    'High HbA1c indicates higher average blood sugar over recent months.', 'HbA1c বেশি সাম্প্রতিক মাসগুলোতে গড় রক্তের চিনি বেশি নির্দেশ করে।',
    'Endocrinology / diabetes specialist', 'এন্ডোক্রিনোলজি / ডায়াবেটিস বিশেষজ্ঞ', 'endo', 'Discuss diabetes confirmation and long-term monitoring with a doctor.', 'ডায়াবেটিস নিশ্চিতকরণ ও দীর্ঘমেয়াদি পর্যবেক্ষণ নিয়ে চিকিৎসকের সঙ্গে আলোচনা করুন।', null, 10),
  L('creatinine', 'Serum creatinine', 'সিরাম ক্রিয়েটিনিন', 'mg/dL', 0.6, 1.2, ['creatinine', 's creatinine', 'serum creatinine'],
    'Low creatinine can occur with low muscle mass and is often not serious alone.', 'পেশির পরিমাণ কম হলে ক্রিয়েটিনিন কম হতে পারে এবং একা সাধারণত গুরুতর নয়।',
    'High creatinine can indicate reduced kidney function and needs prompt review.', 'ক্রিয়েটিনিন বেশি কিডনির কার্যকারিতা কমার ইঙ্গিত হতে পারে এবং দ্রুত মূল্যায়ন দরকার।',
    'Nephrology specialist', 'নেফ্রোলজি বিশেষজ্ঞ', 'nephro', 'Repeat kidney tests with urine examination and medicine review.', 'প্রস্রাব পরীক্ষা ও ওষুধ পর্যালোচনাসহ কিডনি পরীক্ষা আবার করুন।', null, 3),
  L('urea', 'Serum urea', 'সিরাম ইউরিয়া', 'mg/dL', 15, 45, ['urea', 'serum urea', 'blood urea', 'bun'],
    'Low urea can occur with low protein intake or liver problems and needs context.', 'প্রোটিন কম খাওয়া বা লিভারের সমস্যায় ইউরিয়া কম হতে পারে; প্রসঙ্গসহ বুঝতে হয়।',
    'High urea can occur with dehydration, kidney problems, or high protein breakdown.', 'পানিশূন্যতা, কিডনির সমস্যা বা প্রোটিন ভাঙন বেশি হলে ইউরিয়া বাড়তে পারে।',
    'Nephrology / medicine specialist', 'নেফ্রোলজি / মেডিসিন বিশেষজ্ঞ', 'nephro', 'Check creatinine, hydration, and urine tests.', 'ক্রিয়েটিনিন, পানির অবস্থা ও প্রস্রাব পরীক্ষা দেখুন।', null, 100),
  L('alt', 'ALT (SGPT)', 'ALT (SGPT)', 'U/L', 7, 40, ['alt', 'sgpt'],
    'Low ALT is usually not a concern by itself.', 'ALT কম সাধারণত একা উদ্বেগের বিষয় নয়।',
    'High ALT suggests liver cell inflammation, which can occur with hepatitis, fatty liver, alcohol, or medicines.', 'ALT বেশি লিভারকোষের প্রদাহের ইঙ্গিত দেয়; হেপাটাইটিস, ফ্যাটি লিভার, মদ বা ওষুধে হতে পারে।',
    'Hepatology / medicine specialist', 'হেপাটোলজি / মেডিসিন বিশেষজ্ঞ', 'hepatology', 'Review medicines and alcohol, and repeat liver tests as advised.', 'ওষুধ ও মদের বিষয় পর্যালোচনা করুন এবং পরামর্শ অনুযায়ী লিভার পরীক্ষা আবার করুন।', null, 400),
  L('bilirubin', 'Total bilirubin', 'মোট বিলিরুবিন', 'mg/dL', 0.2, 1.2, ['bilirubin', 'total bilirubin', 's bilirubin', 'serum bilirubin'],
    'Low bilirubin is usually not a concern.', 'বিলিরুবিন কম সাধারণত উদ্বেগের বিষয় নয়।',
    'High bilirubin causes yellow eyes and skin and can come from liver, bile duct, or blood breakdown problems.', 'বিলিরুবিন বেশি হলে চোখ ও ত্বক হলুদ হয়; লিভার, পিত্তনালি বা রক্ত ভাঙনের সমস্যায় হতে পারে।',
    'Hepatology / medicine specialist', 'হেপাটোলজি / মেডিসিন বিশেষজ্ঞ', 'hepatology', 'Get liver tests and medical review promptly, especially with jaundice.', 'বিশেষ করে জন্ডিস থাকলে দ্রুত লিভার পরীক্ষা ও চিকিৎসা মূল্যায়ন নিন।', null, 8),
  L('cholesterol', 'Total cholesterol', 'মোট কোলেস্টেরল', 'mg/dL', 125, 200, ['total cholesterol', 'cholesterol'],
    'Low total cholesterol is often not a problem alone, but very low values need context.', 'মোট কোলেস্টেরল কম একা প্রায়ই সমস্যা নয়, তবে খুব কম হলে প্রসঙ্গসহ বুঝতে হয়।',
    'High cholesterol increases long-term heart and stroke risk.', 'কোলেস্টেরল বেশি দীর্ঘমেয়াদে হৃদ্‌রোগ ও স্ট্রোকের ঝুঁকি বাড়ায়।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Review full lipid profile, blood pressure, sugar, and lifestyle.', 'সম্পূর্ণ লিপিড প্রোফাইল, রক্তচাপ, চিনি ও জীবনযাপন পর্যালোচনা করুন।', null, 300),
  L('triglyceride', 'Triglycerides', 'ট্রাইগ্লিসারাইড', 'mg/dL', 40, 150, ['triglyceride', 'triglycerides', 'tg'],
    'Low triglycerides are usually not a concern alone.', 'ট্রাইগ্লিসারাইড কম একা সাধারণত উদ্বেগের বিষয় নয়।',
    'High triglycerides increase heart risk and very high levels can inflame the pancreas.', 'ট্রাইগ্লিসারাইড বেশি হৃদ্‌ঝুঁকি বাড়ায় এবং খুব বেশি হলে অগ্ন্যাশয়ে প্রদাহ হতে পারে।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Repeat fasting lipid profile and review sugar and lifestyle.', 'খালি পেটে লিপিড প্রোফাইল আবার করুন এবং চিনি ও জীবনযাপন পর্যালোচনা করুন।', null, 500),
  L('ldl', 'LDL cholesterol', 'LDL কোলেস্টেরল', 'mg/dL', 0, 100, ['ldl', 'ldl cholesterol'],
    'Low LDL is usually favourable and not a concern alone.', 'LDL কম সাধারণত ভালো এবং একা উদ্বেগের বিষয় নয়।',
    'High LDL increases plaque build-up and heart or stroke risk.', 'LDL বেশি ধমনিতে প্লাক জমা এবং হৃদ্‌রোগ বা স্ট্রোকের ঝুঁকি বাড়ায়।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Discuss overall heart risk and lifestyle with a doctor.', 'সামগ্রিক হৃদ্‌ঝুঁকি ও জীবনযাপন নিয়ে চিকিৎসকের সঙ্গে আলোচনা করুন।', null, 190),
  L('hdl', 'HDL cholesterol', 'HDL কোলেস্টেরল', 'mg/dL', 40, 100, ['hdl', 'hdl cholesterol'],
    'Low HDL is linked with higher heart risk.', 'HDL কম হৃদ্‌ঝুঁকি বেশি হওয়ার সঙ্গে সম্পর্কিত।',
    'High HDL is usually favourable, though extremely high values still need context.', 'HDL বেশি সাধারণত ভালো, তবে অত্যন্ত বেশি হলে প্রসঙ্গসহ বুঝতে হয়।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Review full lipid profile and heart risk factors.', 'সম্পূর্ণ লিপিড প্রোফাইল ও হৃদ্‌ঝুঁকির বিষয়গুলো পর্যালোচনা করুন।', 25, null),
  L('tsh', 'TSH', 'TSH', 'mIU/L', 0.4, 4.2, ['tsh', 'thyroid stimulating hormone'],
    'Low TSH can indicate an overactive thyroid.', 'TSH কম থাইরয়েড বেশি কাজ করার ইঙ্গিত হতে পারে।',
    'High TSH can indicate an underactive thyroid.', 'TSH বেশি থাইরয়েড কম কাজ করার ইঙ্গিত হতে পারে।',
    'Endocrinology specialist', 'এন্ডোক্রিনোলজি বিশেষজ্ঞ', 'endo', 'Check free T4 and symptoms with a doctor before treatment decisions.', 'চিকিৎসার সিদ্ধান্তের আগে ফ্রি T4 ও লক্ষণ চিকিৎসকের সঙ্গে দেখুন।', 0.1, 20),
  L('uric_acid', 'Uric acid', 'ইউরিক অ্যাসিড', 'mg/dL', 3.5, 7.2, ['uric acid', 's uric acid', 'serum uric acid'],
    'Low uric acid is usually not a concern alone.', 'ইউরিক অ্যাসিড কম একা সাধারণত উদ্বেগের বিষয় নয়।',
    'High uric acid can cause gout and kidney stones in some people.', 'ইউরিক অ্যাসিড বেশি কিছু মানুষের গাউট ও কিডনিতে পাথর করতে পারে।',
    'Medicine / orthopaedics specialist', 'মেডিসিন / অর্থোপেডিক বিশেষজ্ঞ', 'ortho', 'Review joint symptoms, kidney function, diet, and medicines.', 'গিঁটের লক্ষণ, কিডনির কার্যকারিতা, খাবার ও ওষুধ পর্যালোচনা করুন।', null, 10),
  L('spo2', 'Oxygen saturation (SpO2)', 'অক্সিজেন স্যাচুরেশন (SpO2)', '%', 95, 100, ['spo2', 'oxygen saturation', 'o2 saturation'],
    'Low SpO2 means blood oxygen is reduced and needs urgent assessment, especially with breathlessness.', 'SpO2 কম মানে রক্তে অক্সিজেন কম; বিশেষ করে শ্বাসকষ্ট থাকলে জরুরি মূল্যায়ন দরকার।',
    'SpO2 above the usual range is not expected on room air and may be a device reading issue.', 'সাধারণ বাতাসে SpO2 স্বাভাবিক সীমার ওপরে আশা করা হয় না; যন্ত্রের মাপের সমস্যা হতে পারে।',
    'Respiratory / emergency specialist', 'শ্বাসতন্ত্র / জরুরি বিভাগের বিশেষজ্ঞ', 'resp', 'Recheck with a good finger signal and seek urgent care if low or breathless.', 'ভালো আঙুলের সিগন্যালে আবার মাপুন এবং কম হলে বা শ্বাসকষ্ট থাকলে জরুরি চিকিৎসা নিন।', 90, null),
  L('temperature', 'Body temperature', 'শরীরের তাপমাত্রা', '°C', 36.1, 37.2, ['temperature', 'temp'],
    'Low body temperature can occur with cold exposure, infection, thyroid problems, or measurement error.', 'ঠান্ডা পরিবেশ, সংক্রমণ, থাইরয়েডের সমস্যা বা মাপের ভুলে শরীরের তাপমাত্রা কম হতে পারে।',
    'High temperature indicates fever and needs interpretation with other symptoms.', 'তাপমাত্রা বেশি জ্বর নির্দেশ করে এবং অন্য লক্ষণের সঙ্গে মিলিয়ে বুঝতে হয়।',
    'Medicine specialist', 'মেডিসিন বিশেষজ্ঞ', 'medicine', 'Recheck temperature and seek care for persistent fever or warning signs.', 'তাপমাত্রা আবার মাপুন এবং জ্বর থেকে গেলে বা সতর্ক লক্ষণ থাকলে চিকিৎসা নিন।', 35, 40),
  L('systolic', 'Systolic blood pressure', 'সিস্টোলিক রক্তচাপ', 'mmHg', 90, 120, ['systolic', 'systolic bp'],
    'Low systolic pressure can cause dizziness or fainting, especially on standing.', 'সিস্টোলিক চাপ কম হলে, বিশেষ করে দাঁড়ালে, মাথা ঘোরা বা অজ্ঞান হতে পারে।',
    'High systolic pressure increases heart, kidney, eye, and stroke risk over time.', 'সিস্টোলিক চাপ বেশি সময়ের সঙ্গে হৃদ্‌যন্ত্র, কিডনি, চোখ ও স্ট্রোকের ঝুঁকি বাড়ায়।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Repeat blood pressure correctly and review overall risk.', 'সঠিকভাবে রক্তচাপ আবার মাপুন এবং সামগ্রিক ঝুঁকি পর্যালোচনা করুন।', 80, 180),
  L('diastolic', 'Diastolic blood pressure', 'ডায়াস্টোলিক রক্তচাপ', 'mmHg', 60, 80, ['diastolic', 'diastolic bp'],
    'Low diastolic pressure can cause dizziness in some people.', 'ডায়াস্টোলিক চাপ কম কিছু মানুষের মাথা ঘোরা করতে পারে।',
    'High diastolic pressure increases long-term heart and kidney risk.', 'ডায়াস্টোলিক চাপ বেশি দীর্ঘমেয়াদে হৃদ্‌যন্ত্র ও কিডনির ঝুঁকি বাড়ায়।',
    'Medicine / cardiology specialist', 'মেডিসিন / কার্ডিওলজি বিশেষজ্ঞ', 'cardiology', 'Repeat blood pressure correctly and review overall risk.', 'সঠিকভাবে রক্তচাপ আবার মাপুন এবং সামগ্রিক ঝুঁকি পর্যালোচনা করুন।', 50, 120),
  L('bmi', 'Body mass index (BMI)', 'বডি মাস ইনডেক্স (BMI)', 'kg/m²', 18.5, 24.9, ['bmi', 'body mass index'],
    'Low BMI can indicate undernutrition or an underlying illness.', 'BMI কম অপুষ্টি বা অন্তর্নিহিত রোগের ইঙ্গিত হতে পারে।',
    'High BMI indicates overweight or obesity range and higher metabolic risk.', 'BMI বেশি অতিরিক্ত ওজন বা স্থূলতার সীমা এবং বেশি বিপাকীয় ঝুঁকি নির্দেশ করে।',
    'Medicine / endocrinology specialist', 'মেডিসিন / এন্ডোক্রিনোলজি বিশেষজ্ঞ', 'endo', 'Review diet, activity, blood pressure, sugar, and lipids.', 'খাবার, শারীরিক কাজ, রক্তচাপ, চিনি ও লিপিড পর্যালোচনা করুন।', 16, 40),
];

function toNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(String(value).replace(/,/g, '').trim());
  return Number.isFinite(n) ? n : null;
}
function roundTo(value, places) {
  const f = Math.pow(10, places);
  return Math.round(value * f) / f;
}

function checkReport(valuesObj) {
  const values = Object.assign({}, valuesObj || {});
  const notesEn = [];
  const notesBn = [];

  if (toNumber(values.bmi) === null) {
    const heightCm = toNumber(values.height_cm);
    const weightKg = toNumber(values.weight_kg);
    if (heightCm && weightKg && heightCm > 50 && heightCm < 260) {
      const heightM = heightCm / 100;
      values.bmi = roundTo(weightKg / (heightM * heightM), 1);
      notesEn.push('BMI was calculated from height and weight.');
      notesBn.push('উচ্চতা ও ওজন থেকে BMI হিসাব করা হয়েছে।');
    }
  }

  const results = [];
  for (const test of LAB_TESTS) {
    const value = toNumber(values[test.key]);
    if (value === null) continue;
    let status = 'normal';
    if ((test.criticalLow !== null && value <= test.criticalLow) ||
        (test.criticalHigh !== null && value >= test.criticalHigh)) status = 'critical';
    else if (value < test.low) status = 'low';
    else if (value > test.high) status = 'high';

    let explanationEn;
    let explanationBn;
    if (status === 'normal') {
      explanationEn = 'Within the usual adult reference range used here. Ranges can vary by laboratory, age, sex, and pregnancy.';
      explanationBn = 'এখানে ব্যবহৃত প্রাপ্তবয়স্কদের সাধারণ সীমার মধ্যে আছে। ল্যাব, বয়স, লিঙ্গ ও গর্ভাবস্থা অনুযায়ী সীমা বদলাতে পারে।';
    } else if (value < test.low) {
      explanationEn = test.lowEn;
      explanationBn = test.lowBn;
    } else {
      explanationEn = test.highEn;
      explanationBn = test.highBn;
    }

    results.push({
      key: test.key, nameEn: test.nameEn, nameBn: test.nameBn, value,
      unit: test.unit, low: test.low, high: test.high, status,
      explanationEn, explanationBn,
      specialistEn: test.specialistEn, specialistBn: test.specialistBn,
      specialty: test.specialty, nextEn: test.nextEn, nextBn: test.nextBn,
    });
  }

  const urineFields = [
    { key: 'urine_protein', nameEn: 'Urine protein', nameBn: 'প্রস্রাবে প্রোটিন',
      highEn: 'Protein in urine can occur with kidney problems, urinary infection, fever, or high blood pressure and should be repeated and reviewed.',
      highBn: 'কিডনির সমস্যা, প্রস্রাবের সংক্রমণ, জ্বর বা উচ্চ রক্তচাপে প্রস্রাবে প্রোটিন আসতে পারে; আবার পরীক্ষা করে মূল্যায়ন করা দরকার।',
      specialistEn: 'Nephrology / medicine specialist', specialistBn: 'নেফ্রোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'nephro',
      nextEn: 'Repeat urine protein with creatinine and blood pressure check.', nextBn: 'ক্রিয়েটিনিন ও রক্তচাপ পরীক্ষাসহ প্রস্রাবে প্রোটিন আবার দেখুন।' },
    { key: 'urine_sugar', nameEn: 'Urine sugar', nameBn: 'প্রস্রাবে চিনি',
      highEn: 'Sugar in urine often occurs when blood sugar is high and should be checked with blood sugar tests.',
      highBn: 'রক্তের চিনি বেশি হলে প্রায়ই প্রস্রাবে চিনি আসে; রক্তের চিনি পরীক্ষা করে দেখা দরকার।',
      specialistEn: 'Endocrinology / medicine specialist', specialistBn: 'এন্ডোক্রিনোলজি / মেডিসিন বিশেষজ্ঞ', specialty: 'endo',
      nextEn: 'Check fasting blood sugar or HbA1c.', nextBn: 'খালি পেটে রক্তের চিনি বা HbA1c পরীক্ষা করুন।' },
  ];
  for (const field of urineFields) {
    if (values[field.key] === undefined || values[field.key] === null || values[field.key] === '') continue;
    const raw = String(values[field.key]).trim().toLowerCase();
    const normalValues = ['nil', 'negative', 'neg', 'absent', '0', 'none'];
    const isNormal = normalValues.indexOf(raw) !== -1;
    const strong = raw === '+++' || raw === '3+' || raw === '++++' || raw === '4+';
    results.push({
      key: field.key, nameEn: field.nameEn, nameBn: field.nameBn,
      value: values[field.key], unit: '', low: 'nil', high: 'nil',
      status: isNormal ? 'normal' : 'high',
      explanationEn: isNormal ? 'No protein/sugar was reported in this urine sample.' : field.highEn,
      explanationBn: isNormal ? 'এই প্রস্রাবের নমুনায় প্রোটিন/চিনি পাওয়া যায়নি বলে জানানো হয়েছে।' : field.highBn,
      specialistEn: field.specialistEn, specialistBn: field.specialistBn,
      specialty: field.specialty, nextEn: field.nextEn, nextBn: field.nextBn,
      strongPositive: strong,
    });
  }

  const systolic = toNumber(values.systolic);
  const diastolic = toNumber(values.diastolic);
  if (systolic !== null && diastolic !== null) {
    if (systolic >= 180 || diastolic >= 120) {
      notesEn.push('Blood pressure is in a very high range. Seek urgent assessment, especially with chest pain, breathlessness, weakness, speech difficulty, or vision change.');
      notesBn.push('রক্তচাপ খুব বেশি সীমায় আছে। বিশেষ করে বুকে ব্যথা, শ্বাসকষ্ট, দুর্বলতা, কথা বলতে কষ্ট বা দৃষ্টি বদল থাকলে জরুরি মূল্যায়ন নিন।');
    } else if (systolic >= 140 || diastolic >= 90) {
      notesEn.push('Blood pressure is in the high range on this reading and should be repeated correctly and reviewed.');
      notesBn.push('এই মাপে রক্তচাপ বেশি সীমায় আছে; সঠিকভাবে আবার মেপে মূল্যায়ন করা দরকার।');
    } else if (systolic >= 130 || diastolic >= 80) {
      notesEn.push('Blood pressure is above the ideal range on this reading and should be monitored.');
      notesBn.push('এই মাপে রক্তচাপ আদর্শ সীমার ওপরে আছে; পর্যবেক্ষণ করা দরকার।');
    } else {
      notesEn.push('Blood pressure reading is within the usual range used here.');
      notesBn.push('রক্তচাপের মাপ এখানে ব্যবহৃত সাধারণ সীমার মধ্যে আছে।');
    }
  }

  const summary = {
    total: results.length,
    normal: results.filter((r) => r.status === 'normal').length,
    abnormal: results.filter((r) => r.status !== 'normal').length,
    critical: results.filter((r) => r.status === 'critical').length,
  };

  let urgency = 0;
  if (summary.abnormal > 0) urgency = 1;
  if (summary.critical > 0) urgency = 2;
  const byKey = {};
  results.forEach((r) => { byKey[r.key] = r; });
  if ((byKey.spo2 && byKey.spo2.value < 90) ||
      (systolic !== null && systolic >= 180) ||
      (diastolic !== null && diastolic >= 120) ||
      (byKey.temperature && (byKey.temperature.value >= 40 || byKey.temperature.value <= 35)) ||
      (byKey.fbs && byKey.fbs.value < 2.8) ||
      (byKey.rbs && byKey.rbs.value < 2.8) ||
      (byKey.hemoglobin && byKey.hemoglobin.value < 7) ||
      (byKey.platelet && byKey.platelet.value < 20)) urgency = 3;
  if (results.some((r) => r.strongPositive) && urgency < 1) urgency = 1;

  const urgencyLabels = [
    ['Routine', 'সাধারণ'],
    ['See a doctor soon', 'শীঘ্রই চিকিৎসক দেখান'],
    ['Urgent medical review', 'জরুরি চিকিৎসা মূল্যায়ন'],
    ['Emergency assessment now', 'এখনই জরুরি মূল্যায়ন'],
  ];

  return {
    results, summary, urgency,
    urgencyLabelEn: urgencyLabels[urgency][0],
    urgencyLabelBn: urgencyLabels[urgency][1],
    notesEn, notesBn,
    disclaimerEn: 'Educational only. Reference ranges vary; a clinician should interpret the full report with symptoms and history.',
    disclaimerBn: 'শুধু শিক্ষামূলক। রেফারেন্স সীমা বদলাতে পারে; লক্ষণ ও ইতিহাসসহ পুরো রিপোর্ট চিকিৎসকের মূল্যায়ন করা উচিত।',
  };
}

function cleanOcrNumbers(text) {
  // OCR often reads 0 as O/o when it sits inside a number, e.g. 11,O00.
  let out = String(text || '');
  out = out.replace(/([0-9])[oO](?=[0-9,.\s]|$)/g, '$10');
  out = out.replace(/(^|[^A-Za-z])[oO](?=[0-9])/g, '$10');
  out = out.replace(/([0-9])[oO]([0-9])/g, '$10$2');
  return out;
}

function extractNumberAfterAlias(rest) {
  // Remove parenthetical units/ranges such as (12-16) or (x10^9/L).
  let cleaned = rest.replace(/\([^)]*\)/g, ' ');
  const firstNumberAt = cleaned.search(/[0-9]/);
  if (firstNumberAt === -1) return null;
  const beforeNumber = cleaned.slice(0, firstNumberAt).toLowerCase();
  if (/reference|normal\s*range|ref\.?\s*range|range\s*[:=]?\s*$/.test(beforeNumber)) return null;

  const matches = [];
  const re = /[0-9][0-9,]*(?:\.[0-9]+)?/g;
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    matches.push({ raw: m[0], index: m.index, end: m.index + m[0].length });
  }
  if (!matches.length) return null;

  let chosen = matches[0];
  // If the first two numbers form a reference range, use a later value if
  // present; if there is no later value, this line has no result.
  if (matches.length >= 2) {
    const between = cleaned.slice(matches[0].end, matches[1].index);
    if (/^\s*[-–—]\s*$/.test(between)) {
      if (matches.length >= 3) chosen = matches[2];
      else return null;
    }
  }
  const after = cleaned.slice(chosen.end, chosen.end + 30).toLowerCase();
  return { value: Number(chosen.raw.replace(/,/g, '')), after };
}

function parseReportText(text) {
  const values = {};
  const detected = [];
  const source = cleanOcrNumbers(text);
  const lines = source.split(/\r?\n/);

  const patterns = [
    { key: 'hba1c', re: /\b(?:hb\s*a1c|hba1c|glycated\s+h[ae]moglobin|glycosylated\s+h[ae]moglobin)\b/i },
    { key: 'platelet', re: /\b(?:platelet(?:\s*count)?|plt)\b/i },
    { key: 'hemoglobin', re: /\b(?:h[ae]moglobin|hgb|hb)\b/i },
    { key: 'wbc', re: /\b(?:twbc|total\s+wbc|wbc|total\s+leucocyte|leucocyte\s+count|leukocyte\s+count|tlc)\b/i },
    { key: 'esr', re: /\b(?:esr|erythrocyte\s+sedimentation(?:\s+rate)?)\b/i },
    { key: 'fbs', re: /\b(?:fbs|fbg|fasting\s+blood\s+(?:sugar|glucose)|fasting\s+(?:sugar|glucose)|blood\s+(?:sugar|glucose)\s*\(?\s*fasting|glucose\s*\(?\s*fasting)\b/i },
    { key: 'rbs', re: /\b(?:rbs|random\s+blood\s+(?:sugar|glucose)|random\s+(?:sugar|glucose)|blood\s+(?:sugar|glucose)\s*\(?\s*random)\b/i },
    { key: 'creatinine', re: /\b(?:s\.?\s*creatinine|serum\s+creatinine|creatinine)\b/i },
    { key: 'urea', re: /\b(?:blood\s+urea(?:\s+nitrogen)?|serum\s+urea|s\.?\s*urea|urea|bun)\b/i },
    { key: 'alt', re: /\b(?:alt|sgpt)\b/i },
    // AST/SGOT is intentionally not mapped to ALT.
    { key: 'bilirubin', re: /\b(?:total\s+bilirubin|s\.?\s*bilirubin|serum\s+bilirubin|bilirubin)\b/i },
    { key: 'triglyceride', re: /\b(?:triglycerides?|tg)\b/i },
    { key: 'ldl', re: /\b(?:ldl(?:\s+cholesterol)?)\b/i },
    { key: 'hdl', re: /\b(?:hdl(?:\s+cholesterol)?)\b/i },
    { key: 'cholesterol', re: /\b(?:total\s+cholesterol|cholesterol)\b/i },
    { key: 'tsh', re: /\b(?:tsh|thyroid\s+stimulating\s+hormone)\b/i },
    { key: 'uric_acid', re: /\b(?:s\.?\s*uric\s+acid|serum\s+uric\s+acid|uric\s+acid)\b/i },
    { key: 'spo2', re: /\b(?:spo2|sp\s*o2|oxygen\s+saturation|o2\s+saturation)\b/i },
    { key: 'bmi', re: /\b(?:bmi|body\s+mass\s+index)\b/i },
    { key: 'height_cm', re: /\b(?:height)\b/i },
    { key: 'weight_kg', re: /\b(?:weight)\b/i },
    { key: 'temperature', re: /\b(?:temperature|temp)\b/i },
    { key: 'rbs', re: /\b(?:blood\s+(?:sugar|glucose)|glucose)\b/i },
  ];

  function setValue(key, value) {
    if (value === null || value === undefined || !Number.isFinite(value)) return;
    if (Object.prototype.hasOwnProperty.call(values, key)) return;
    values[key] = value;
    detected.push(key);
  }

  for (const line of lines) {
    const lower = line.toLowerCase();

    // Blood pressure: BP 140/90, Blood Pressure: 140 / 90 mmHg.
    if (!Object.prototype.hasOwnProperty.call(values, 'systolic')) {
      const bp = line.match(/\b(?:bp|blood\s+pressure)\b[^0-9]{0,20}([0-9]{2,3})\s*\/\s*([0-9]{2,3})/i);
      if (bp) {
        setValue('systolic', Number(bp[1]));
        setValue('diastolic', Number(bp[2]));
      }
    }

    for (const pattern of patterns) {
      if (Object.prototype.hasOwnProperty.call(values, pattern.key)) continue;
      // LDL/HDL cholesterol lines must not also become total cholesterol.
      if (pattern.key === 'cholesterol' && /\b(?:ldl|hdl)\b/i.test(line)) continue;
      // A fasting/random label elsewhere on the line decides sugar type.
      if (pattern.key === 'rbs' && /fasting/.test(lower) && /(sugar|glucose|fbs)/.test(lower)) continue;

      const match = pattern.re.exec(line);
      if (!match) continue;
      const rest = line.slice(match.index + match[0].length);
      const found = extractNumberAfterAlias(rest);
      if (!found) continue;
      let value = found.value;
      const after = found.after || '';
      const wholeAfter = rest.toLowerCase();

      if (pattern.key === 'platelet') {
        if (/lakh|lac\b/.test(after) || /lakh|lac\b/.test(wholeAfter.slice(0, 40))) value = value * 100;
        else if (value >= 10000) value = value / 1000; // 1,50,000/cumm -> 150
        value = roundTo(value, 0);
      } else if (pattern.key === 'wbc') {
        if (value >= 1000) value = value / 1000; // 11,000/cumm -> 11
        value = roundTo(value, 2);
      } else if (pattern.key === 'fbs' || pattern.key === 'rbs') {
        if (/mg\s*\/?\s*dl/.test(after) || value > 30) value = value / 18;
        value = roundTo(value, 2);
      } else if (pattern.key === 'creatinine') {
        if (/umol|µmol|μmol/.test(after) || value > 20) value = value / 88.4;
        value = roundTo(value, 2);
      } else if (pattern.key === 'urea') {
        if (/\bbun\b/.test(lower)) value = value * 2.14;
        value = roundTo(value, 1);
      } else if (pattern.key === 'bilirubin') {
        if (/umol|µmol|μmol/.test(after) || value > 30) value = value / 17.1;
        value = roundTo(value, 2);
      } else if (pattern.key === 'cholesterol' || pattern.key === 'ldl' || pattern.key === 'hdl') {
        if (/mmol/.test(after) && value < 20) value = value * 38.67;
        value = roundTo(value, 0);
      } else if (pattern.key === 'triglyceride') {
        if (/mmol/.test(after) && value < 20) value = value * 88.57;
        value = roundTo(value, 0);
      } else if (pattern.key === 'temperature') {
        if (value > 90) value = (value - 32) * 5 / 9; // Fahrenheit -> Celsius
        value = roundTo(value, 1);
      } else if (pattern.key === 'height_cm') {
        if (/\bm\b/.test(after) && value < 3) value = value * 100;
        else if (/inch|in\b|ft|feet/.test(after) && value < 100) value = value * 2.54;
        value = roundTo(value, 1);
        if (value < 50 || value > 260) continue;
      } else if (pattern.key === 'weight_kg') {
        if (/lb|pound/.test(after)) value = value * 0.4536;
        value = roundTo(value, 1);
        if (value < 2 || value > 400) continue;
      } else {
        value = roundTo(value, 2);
      }
      setValue(pattern.key, value);
    }
  }

  return { values, detected };
}

function H(id, nameEn, nameBn, division, district, type, specialties, emergency, areaEn, areaBn, lat, lng) {
  return { id, nameEn, nameBn, division, district, type, specialties: specialties.slice(), emergency: !!emergency, areaEn, areaBn, lat, lng };
}
const GENERAL_SPECIALTIES = ['medicine', 'cardiology', 'gastro', 'nephro', 'endo', 'resp', 'neuro', 'derma', 'ent', 'eye', 'dental', 'gynae', 'ortho', 'hepatology', 'infectious', 'surgery', 'pediatrics', 'urology'];
const DISTRICT_SPECIALTIES = ['medicine', 'cardiology', 'gastro', 'resp', 'derma', 'ent', 'eye', 'dental', 'gynae', 'ortho', 'surgery', 'pediatrics'];

const HOSPITALS = [
  H('dmch', 'Dhaka Medical College Hospital', 'ঢাকা মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', GENERAL_SPECIALTIES, true, 'Bakshibazar, Dhaka', 'বকশীবাজার, ঢাকা', 23.7259, 90.3976),
  H('bsmmu', 'Bangabandhu Sheikh Mujib Medical University Hospital', 'বঙ্গবন্ধু শেখ মুজিব মেডিকেল বিশ্ববিদ্যালয় হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', GENERAL_SPECIALTIES, true, 'Shahbag, Dhaka', 'শাহবাগ, ঢাকা', 23.7393, 90.3960),
  H('suhrawardy_dhaka', 'Shaheed Suhrawardy Medical College Hospital', 'শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', GENERAL_SPECIALTIES, true, 'Sher-e-Bangla Nagar, Dhaka', 'শেরেবাংলা নগর, ঢাকা', 23.7700, 90.3700),
  H('mitford', 'Sir Salimullah Medical College Mitford Hospital', 'স্যার সলিমুল্লাহ মেডিকেল কলেজ মিটফোর্ড হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', GENERAL_SPECIALTIES, true, 'Mitford, Old Dhaka', 'মিটফোর্ড, পুরান ঢাকা', 23.7150, 90.4020),
  H('mugda', 'Mugda Medical College Hospital', 'মুগদা মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', DISTRICT_SPECIALTIES, true, 'Mugda, Dhaka', 'মুগদা, ঢাকা', 23.7320, 90.4310),
  H('nicvd', 'National Institute of Cardiovascular Diseases', 'জাতীয় হৃদরোগ ইনস্টিটিউট', 'Dhaka', 'Dhaka', 'govt', ['cardiology', 'medicine'], true, 'Sher-e-Bangla Nagar, Dhaka', 'শেরেবাংলা নগর, ঢাকা', 23.7760, 90.3700),
  H('nikdu', 'National Institute of Kidney Diseases and Urology', 'জাতীয় কিডনি রোগ ও ইউরোলজি ইনস্টিটিউট', 'Dhaka', 'Dhaka', 'govt', ['nephro', 'urology', 'medicine'], true, 'Sher-e-Bangla Nagar, Dhaka', 'শেরেবাংলা নগর, ঢাকা', 23.7720, 90.3680),
  H('nins', 'National Institute of Neurosciences and Hospital', 'জাতীয় স্নায়ুবিজ্ঞান ইনস্টিটিউট ও হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', ['neuro', 'medicine', 'surgery'], true, 'Agargaon, Dhaka', 'আগারগাঁও, ঢাকা', 23.7770, 90.3700),
  H('dhaka_shishu', 'Dhaka Shishu Hospital', 'ঢাকা শিশু হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', ['pediatrics', 'surgery'], true, 'Sher-e-Bangla Nagar, Dhaka', 'শেরেবাংলা নগর, ঢাকা', 23.7720, 90.3720),
  H('kurmitola', 'Kurmitola General Hospital', 'কুর্মিটোলা জেনারেল হাসপাতাল', 'Dhaka', 'Dhaka', 'govt', DISTRICT_SPECIALTIES, true, 'Kurmitola, Dhaka', 'কুর্মিটোলা, ঢাকা', 23.8190, 90.4090),
  H('square_dhaka', 'Square Hospital', 'স্কয়ার হাসপাতাল', 'Dhaka', 'Dhaka', 'private', GENERAL_SPECIALTIES, true, 'Panthapath, Dhaka', 'পান্থপথ, ঢাকা', 23.7520, 90.3840),
  H('united_dhaka', 'United Hospital', 'ইউনাইটেড হাসপাতাল', 'Dhaka', 'Dhaka', 'private', GENERAL_SPECIALTIES, true, 'Gulshan, Dhaka', 'গুলশান, ঢাকা', 23.8040, 90.4150),
  H('evercare_dhaka', 'Evercare Hospital Dhaka', 'এভারকেয়ার হাসপাতাল ঢাকা', 'Dhaka', 'Dhaka', 'private', GENERAL_SPECIALTIES, true, 'Bashundhara, Dhaka', 'বসুন্ধরা, ঢাকা', 23.8100, 90.4280),
  H('labaid_dhaka', 'Labaid Specialised Hospital', 'ল্যাবএইড স্পেশালাইজড হাসপাতাল', 'Dhaka', 'Dhaka', 'private', GENERAL_SPECIALTIES, true, 'Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা', 23.7420, 90.3820),
  H('ibn_sina_dhanmondi', 'Ibn Sina Hospital Dhanmondi', 'ইবনে সিনা হাসপাতাল ধানমন্ডি', 'Dhaka', 'Dhaka', 'private', GENERAL_SPECIALTIES, true, 'Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা', 23.7510, 90.3700),
  H('popular_dhaka', 'Popular Medical College Hospital', 'পপুলার মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'private', DISTRICT_SPECIALTIES, true, 'Dhanmondi, Dhaka', 'ধানমন্ডি, ঢাকা', 23.7390, 90.3840),
  H('green_life_dhaka', 'Green Life Medical College Hospital', 'গ্রিন লাইফ মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'private', DISTRICT_SPECIALTIES, true, 'Green Road, Dhaka', 'গ্রিন রোড, ঢাকা', 23.7460, 90.3860),
  H('holy_family_dhaka', 'Holy Family Red Crescent Medical College Hospital', 'হলি ফ্যামিলি রেড ক্রিসেন্ট মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Dhaka', 'private', DISTRICT_SPECIALTIES, true, 'Eskaton, Dhaka', 'ইস্কাটন, ঢাকা', 23.7440, 90.4050),
  H('gazipur_tajuddin', 'Shaheed Tajuddin Ahmad Medical College Hospital', 'শহীদ তাজউদ্দীন আহমদ মেডিকেল কলেজ হাসপাতাল', 'Dhaka', 'Gazipur', 'govt', DISTRICT_SPECIALTIES, true, 'Gazipur Sadar', 'গাজীপুর সদর', 23.9900, 90.4200),
  H('narayanganj_general', 'Narayanganj General Hospital', 'নারায়ণগঞ্জ জেনারেল হাসপাতাল', 'Dhaka', 'Narayanganj', 'govt', DISTRICT_SPECIALTIES, true, 'Narayanganj Sadar', 'নারায়ণগঞ্জ সদর', 23.6200, 90.5000),
  H('chattogram_medical', 'Chattogram Medical College Hospital', 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল', 'Chattogram', 'Chattogram', 'govt', GENERAL_SPECIALTIES, true, 'Panchlaish, Chattogram', 'পাঁচলাইশ, চট্টগ্রাম', 22.3590, 91.8300),
  H('chattogram_general', 'Chattogram General Hospital', 'চট্টগ্রাম জেনারেল হাসপাতাল', 'Chattogram', 'Chattogram', 'govt', DISTRICT_SPECIALTIES, true, 'Anderkilla, Chattogram', 'আন্দরকিল্লা, চট্টগ্রাম', 22.3400, 91.8400),
  H('imperial_chattogram', 'Imperial Hospital Chattogram', 'ইম্পেরিয়াল হাসপাতাল চট্টগ্রাম', 'Chattogram', 'Chattogram', 'private', GENERAL_SPECIALTIES, true, 'Pahartali, Chattogram', 'পাহাড়তলী, চট্টগ্রাম', 22.3600, 91.7900),
  H('evercare_chattogram', 'Evercare Hospital Chattogram', 'এভারকেয়ার হাসপাতাল চট্টগ্রাম', 'Chattogram', 'Chattogram', 'private', GENERAL_SPECIALTIES, true, 'Khulshi, Chattogram', 'খুলশী, চট্টগ্রাম', 22.3600, 91.8200),
  H('coxs_bazar_sadar', "Cox's Bazar Sadar Hospital", 'কক্সবাজার সদর হাসপাতাল', 'Chattogram', "Cox's Bazar", 'govt', DISTRICT_SPECIALTIES, true, "Cox's Bazar Sadar", 'কক্সবাজার সদর', 21.4400, 92.0000),
  H('cumilla_medical', 'Cumilla Medical College Hospital', 'কুমিল্লা মেডিকেল কলেজ হাসপাতাল', 'Chattogram', 'Cumilla', 'govt', GENERAL_SPECIALTIES, true, 'Cumilla Sadar', 'কুমিল্লা সদর', 23.4600, 91.1800),
  H('noakhali_medical', 'Abdul Malek Ukil Medical College Hospital', 'আব্দুল মালেক উকিল মেডিকেল কলেজ হাসপাতাল', 'Chattogram', 'Noakhali', 'govt', DISTRICT_SPECIALTIES, true, 'Maijdee, Noakhali', 'মাইজদী, নোয়াখালী', 22.8700, 91.1000),
  H('khulna_medical', 'Khulna Medical College Hospital', 'খুলনা মেডিকেল কলেজ হাসপাতাল', 'Khulna', 'Khulna', 'govt', GENERAL_SPECIALTIES, true, 'Khulna Sadar', 'খুলনা সদর', 22.8500, 89.5400),
  H('khulna_general', 'Khulna General Hospital', 'খুলনা জেনারেল হাসপাতাল', 'Khulna', 'Khulna', 'govt', DISTRICT_SPECIALTIES, true, 'Khulna Sadar', 'খুলনা সদর', 22.8200, 89.5600),
  H('jashore_general', 'Jashore General Hospital', 'যশোর জেনারেল হাসপাতাল', 'Khulna', 'Jashore', 'govt', DISTRICT_SPECIALTIES, true, 'Jashore Sadar', 'যশোর সদর', 23.1700, 89.2100),
  H('kushtia_general', 'Kushtia General Hospital', 'কুষ্টিয়া জেনারেল হাসপাতাল', 'Khulna', 'Kushtia', 'govt', DISTRICT_SPECIALTIES, true, 'Kushtia Sadar', 'কুষ্টিয়া সদর', 23.9000, 89.1200),
  H('rajshahi_medical', 'Rajshahi Medical College Hospital', 'রাজশাহী মেডিকেল কলেজ হাসপাতাল', 'Rajshahi', 'Rajshahi', 'govt', GENERAL_SPECIALTIES, true, 'Rajshahi Sadar', 'রাজশাহী সদর', 24.3700, 88.6000),
  H('bogura_szmc', 'Shaheed Ziaur Rahman Medical College Hospital', 'শহীদ জিয়াউর রহমান মেডিকেল কলেজ হাসপাতাল', 'Rajshahi', 'Bogura', 'govt', GENERAL_SPECIALTIES, true, 'Bogura Sadar', 'বগুড়া সদর', 24.8500, 89.3700),
  H('pabna_general', 'Pabna General Hospital', 'পাবনা জেনারেল হাসপাতাল', 'Rajshahi', 'Pabna', 'govt', DISTRICT_SPECIALTIES, true, 'Pabna Sadar', 'পাবনা সদর', 24.0100, 89.2400),
  H('sirajganj_medical', 'Shaheed M. Mansur Ali Medical College Hospital', 'শহীদ এম. মনসুর আলী মেডিকেল কলেজ হাসপাতাল', 'Rajshahi', 'Sirajganj', 'govt', DISTRICT_SPECIALTIES, true, 'Sirajganj Sadar', 'সিরাজগঞ্জ সদর', 24.4600, 89.7100),
  H('sylhet_osmani', 'Sylhet M.A.G. Osmani Medical College Hospital', 'সিলেট এম.এ.জি. ওসমানী মেডিকেল কলেজ হাসপাতাল', 'Sylhet', 'Sylhet', 'govt', GENERAL_SPECIALTIES, true, 'Sylhet Sadar', 'সিলেট সদর', 24.9000, 91.8700),
  H('sylhet_womens', "Sylhet Women's Medical College Hospital", 'সিলেট উইমেন্স মেডিকেল কলেজ হাসপাতাল', 'Sylhet', 'Sylhet', 'private', DISTRICT_SPECIALTIES, true, 'Mirboxtula, Sylhet', 'মিরবক্সটুলা, সিলেট', 24.9100, 91.8600),
  H('barishal_sher_e_bangla', 'Sher-e-Bangla Medical College Hospital', 'শেরেবাংলা মেডিকেল কলেজ হাসপাতাল', 'Barishal', 'Barishal', 'govt', GENERAL_SPECIALTIES, true, 'Barishal Sadar', 'বরিশাল সদর', 22.7000, 90.3700),
  H('patuakhali_medical', 'Patuakhali Medical College Hospital', 'পটুয়াখালী মেডিকেল কলেজ হাসপাতাল', 'Barishal', 'Patuakhali', 'govt', DISTRICT_SPECIALTIES, true, 'Patuakhali Sadar', 'পটুয়াখালী সদর', 22.3600, 90.3300),
  H('rangpur_medical', 'Rangpur Medical College Hospital', 'রংপুর মেডিকেল কলেজ হাসপাতাল', 'Rangpur', 'Rangpur', 'govt', GENERAL_SPECIALTIES, true, 'Rangpur Sadar', 'রংপুর সদর', 25.7400, 89.2500),
  H('dinajpur_medical', 'M. Abdur Rahim Medical College Hospital', 'এম. আব্দুর রহিম মেডিকেল কলেজ হাসপাতাল', 'Rangpur', 'Dinajpur', 'govt', DISTRICT_SPECIALTIES, true, 'Dinajpur Sadar', 'দিনাজপুর সদর', 25.6300, 88.6400),
  H('mymensingh_medical', 'Mymensingh Medical College Hospital', 'ময়মনসিংহ মেডিকেল কলেজ হাসপাতাল', 'Mymensingh', 'Mymensingh', 'govt', GENERAL_SPECIALTIES, true, 'Mymensingh Sadar', 'ময়মনসিংহ সদর', 24.7500, 90.4000),
  H('jamalpur_general', 'Jamalpur General Hospital', 'জামালপুর জেনারেল হাসপাতাল', 'Mymensingh', 'Jamalpur', 'govt', DISTRICT_SPECIALTIES, true, 'Jamalpur Sadar', 'জামালপুর সদর', 24.9200, 89.9400),
  H('tangail_general', 'Tangail General Hospital', 'টাঙ্গাইল জেনারেল হাসপাতাল', 'Dhaka', 'Tangail', 'govt', DISTRICT_SPECIALTIES, true, 'Tangail Sadar', 'টাঙ্গাইল সদর', 24.2500, 89.9200),
];

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function keywordMatches(textLower, keyword) {
  const kw = String(keyword || '').toLowerCase().trim();
  if (!kw) return false;
  if (/^[a-z0-9\s'-]+$/.test(kw)) {
    const pattern = escapeRegExp(kw).replace(/\s+/g, '\\s+');
    return new RegExp('(^|[^a-z0-9])' + pattern + '(s|es)?([^a-z0-9]|$)').test(textLower);
  }
  return textLower.indexOf(kw) !== -1;
}
function normalizeSeverity(severity) {
  if (typeof severity === 'number' && Number.isFinite(severity)) {
    if (severity >= 7) return 3;
    if (severity >= 4) return 2;
    if (severity >= 1) return Math.min(3, Math.round(severity));
    return 0;
  }
  const s = String(severity || '').toLowerCase();
  if (s === 'severe' || s === 'high' || s === 'very severe') return 3;
  if (s === 'moderate' || s === 'medium') return 2;
  if (s === 'mild' || s === 'low') return 1;
  return 0;
}

function analyzeSymptoms(input) {
  const opts = input || {};
  const answers = opts.answers || {};
  const flags = Object.assign({}, opts.flags || {});
  const ageGroup = String(opts.ageGroup || '').toLowerCase();
  if (ageGroup === 'child' || ageGroup === 'infant' || ageGroup === 'baby') flags.child = true;
  if (ageGroup === 'elderly' || ageGroup === 'senior' || ageGroup === 'old') flags.elderly = true;
  if (ageGroup === 'pregnant') flags.pregnant = true;

  const validIds = new Set(SYMPTOMS.map((s) => s.id));
  const matchedSet = new Set();
  (Array.isArray(opts.symptoms) ? opts.symptoms : []).forEach((id) => {
    if (validIds.has(id)) matchedSet.add(id);
  });

  const textLower = String(opts.text || '').toLowerCase();
  if (textLower) {
    for (const symptom of SYMPTOMS) {
      if (symptom.keywords.some((kw) => keywordMatches(textLower, kw))) matchedSet.add(symptom.id);
    }
  }

  // Follow-up answers can add a symptom and/or boost specific conditions.
  const followUpById = {};
  for (const condition of CONDITIONS) {
    for (const q of condition.followUps || []) followUpById[q.id] = q;
  }
  const boostByCondition = {};
  let followUpTriage = 0;
  Object.keys(answers).forEach((id) => {
    if (!answers[id]) return;
    const q = followUpById[id];
    if (!q) return;
    if (q.addSymptom && validIds.has(q.addSymptom)) matchedSet.add(q.addSymptom);
    if (q.yesBoost && typeof q.yesBoost === 'object') {
      Object.keys(q.yesBoost).forEach((conditionId) => {
        boostByCondition[conditionId] = (boostByCondition[conditionId] || 0) + Number(q.yesBoost[conditionId] || 0);
      });
    }
    if (typeof q.triage === 'number') followUpTriage = Math.max(followUpTriage, q.triage);
  });

  const matchedSymptoms = Array.from(matchedSet);
  const has = (id) => matchedSet.has(id);
  const severity = normalizeSeverity(opts.severity);
  const durationDays = toNumber(opts.durationDays);

  const emergencyReasonsEn = [];
  const emergencyReasonsBn = [];
  function addEmergency(en, bn) {
    emergencyReasonsEn.push(en);
    emergencyReasonsBn.push(bn);
  }
  if (has('chest_pain') && (has('breathlessness') || has('sweating_cold') || has('palpitations'))) {
    addEmergency('Chest pain with breathlessness, cold sweating, or palpitations can be a heart emergency.', 'শ্বাসকষ্ট, ঠান্ডা ঘাম বা বুক ধড়ফড়সহ বুকে ব্যথা হৃদ্‌যন্ত্রের জরুরি অবস্থা হতে পারে।');
  }
  if (has('unconscious')) addEmergency('Unconsciousness or fainting needs emergency assessment.', 'অজ্ঞান বা মূর্ছা গেলে জরুরি মূল্যায়ন দরকার।');
  if (has('severe_bleeding')) addEmergency('Severe bleeding needs emergency care now.', 'প্রচণ্ড রক্তপাত হলে এখনই জরুরি চিকিৎসা দরকার।');
  if (has('stroke_sign')) addEmergency('Face or arm weakness or speech difficulty can be a stroke; every minute matters.', 'মুখ বা হাত দুর্বল বা কথা বলতে কষ্ট স্ট্রোক হতে পারে; প্রতিটি মিনিট গুরুত্বপূর্ণ।');
  if (severity >= 3 && has('breathlessness')) {
    addEmergency('Severe breathlessness needs emergency assessment now.', 'প্রচণ্ড শ্বাসকষ্ট হলে এখনই জরুরি মূল্যায়ন দরকার।');
  }
  if (flags.pregnant && has('bleeding')) {
    addEmergency('Bleeding during pregnancy needs urgent hospital assessment.', 'গর্ভাবস্থায় রক্তপাত হলে জরুরি হাসপাতাল মূল্যায়ন দরকার।');
  }
  if (answers.allergy_lip_swelling || answers.asthma_speech || answers.stroke_face_arm_speech || answers.migraine_worst) {
    // Specific red-flag follow-up answers are treated as emergencies.
    if (!emergencyReasonsEn.length) addEmergency('A red-flag answer was reported and needs emergency assessment.', 'একটি সতর্ক লক্ষণের উত্তর দেওয়া হয়েছে এবং জরুরি মূল্যায়ন দরকার।');
  }

  const emergency = emergencyReasonsEn.length > 0 || followUpTriage >= 3;

  const scored = [];
  for (const condition of CONDITIONS) {
    const matched = Object.keys(condition.symptoms).filter((id) => matchedSet.has(id) && condition.symptoms[id] > 0);
    let score = matched.reduce((sum, id) => sum + condition.symptoms[id], 0);
    score += boostByCondition[condition.id] || 0;
    if (condition.id === 'pregnancy_caution' && flags.pregnant && score > 0) score += 2;
    if (score <= 0) continue;
    const maxScore = Object.values(condition.symptoms).reduce((sum, w) => sum + Math.max(0, w), 0) || 1;
    const ratio = score / maxScore;
    let strength = 'possible';
    if (ratio >= 0.5 || score >= 8) strength = 'strong';
    else if (ratio >= 0.28 || score >= 4) strength = 'moderate';
    scored.push(Object.assign({}, condition, { score, strength, matched, _ratio: ratio }));
  }
  scored.sort((a, b) => (b.score - a.score) || (b._ratio - a._ratio) || a.nameEn.localeCompare(b.nameEn));
  const results = scored.slice(0, 6).map((r) => {
    const copy = Object.assign({}, r);
    delete copy._ratio;
    return copy;
  });

  let level = 0;
  if (matchedSymptoms.length) level = 0;
  const soonSymptoms = ['chest_pain', 'breathlessness', 'bleeding', 'jaundice', 'swelling_legs', 'palpitations', 'burning_urination', 'frequent_urination', 'weight_loss', 'night_sweats', 'menstrual_irregularity'];
  if (matchedSymptoms.some((id) => soonSymptoms.indexOf(id) !== -1)) level = Math.max(level, 1);
  if (severity >= 2 && matchedSymptoms.length) level = Math.max(level, 1);
  if (severity >= 3 && matchedSymptoms.length) level = Math.max(level, 2);
  if (durationDays !== null && durationDays >= 7 && matchedSymptoms.length) level = Math.max(level, 1);
  if (durationDays !== null && durationDays >= 3 && (has('fever') || has('cough') || has('diarrhea') || has('vomiting'))) level = Math.max(level, 1);
  if (durationDays !== null && durationDays >= 5 && has('fever')) level = Math.max(level, 2);
  if ((flags.elderly || flags.child || flags.pregnant || flags.chronic) &&
      (has('fever') || has('vomiting') || has('diarrhea') || has('breathlessness') || has('abdominal_pain') || has('weakness'))) {
    level = Math.max(level, 1);
    if (severity >= 2) level = Math.max(level, 2);
  }
  if ((has('vomiting') && has('diarrhea')) && (flags.elderly || flags.child || flags.pregnant || severity >= 3)) level = Math.max(level, 2);
  if (has('bleeding') && (has('dizziness') || has('weakness') || has('unconscious'))) level = Math.max(level, 2);
  // Appendicitis pattern: severe abdominal pain with vomiting and fever.
  if (has('abdominal_pain') && has('vomiting') && has('fever') && severity >= 3) level = Math.max(level, 2);
  if (answers.appendix_right_lower || answers.appendix_moves) level = Math.max(level, 2);
  if (results.length && ['heart_problem_angina', 'stroke_warning', 'appendicitis_warning'].indexOf(results[0].id) !== -1 && results[0].strength === 'strong') {
    level = Math.max(level, 2);
  }
  level = Math.max(level, Math.min(2, followUpTriage));
  if (emergency) level = 3;

  const triageInfo = [
    { key: 'home', labelEn: 'Home care and watch', labelBn: 'বাসায় যত্ন ও পর্যবেক্ষণ',
      adviceEn: 'Rest, fluids, and watch symptoms. Seek care if symptoms worsen, persist, or new warning signs appear.',
      adviceBn: 'বিশ্রাম ও তরল নিন এবং লক্ষণ পর্যবেক্ষণ করুন। লক্ষণ বাড়লে, থেকে গেলে বা নতুন সতর্ক লক্ষণ এলে চিকিৎসা নিন।' },
    { key: 'soon', labelEn: 'See a doctor soon', labelBn: 'শীঘ্রই চিকিৎসক দেখান',
      adviceEn: 'Arrange a medical visit soon, especially if symptoms persist or you are pregnant, elderly, a child, or have a chronic illness.',
      adviceBn: 'শীঘ্রই চিকিৎসকের কাছে যান, বিশেষ করে লক্ষণ থেকে গেলে বা গর্ভবতী, বয়স্ক, শিশু বা দীর্ঘমেয়াদি রোগ থাকলে।' },
    { key: 'urgent', labelEn: 'Urgent care today', labelBn: 'আজই জরুরি চিকিৎসা',
      adviceEn: 'Go for urgent medical assessment today; do not wait for symptoms to settle on their own.',
      adviceBn: 'আজই জরুরি চিকিৎসা মূল্যায়নে যান; লক্ষণ নিজে কমার অপেক্ষা করবেন না।' },
    { key: 'emergency', labelEn: 'Emergency now', labelBn: 'এখনই জরুরি বিভাগে যান',
      adviceEn: 'Go to the nearest hospital emergency department now or call for emergency help.',
      adviceBn: 'এখনই নিকটস্থ হাসপাতালের জরুরি বিভাগে যান বা জরুরি সাহায্য ডাকুন।' },
  ][level];

  const followUpQuestions = [];
  const seenQuestions = new Set();
  for (const result of results.slice(0, 4)) {
    for (const q of result.followUps || []) {
      if (followUpQuestions.length >= 6) break;
      if (seenQuestions.has(q.id)) continue;
      if (Object.prototype.hasOwnProperty.call(answers, q.id)) continue;
      seenQuestions.add(q.id);
      followUpQuestions.push({ id: q.id, qEn: q.qEn, qBn: q.qBn, conditionId: result.id });
    }
    if (followUpQuestions.length >= 6) break;
  }

  return {
    matchedSymptoms,
    emergency,
    emergencyReasonsEn,
    emergencyReasonsBn,
    triage: Object.assign({ level }, triageInfo),
    followUpQuestions,
    results,
    disclaimerEn: 'Educational only and not a diagnosis. A clinician who can examine you and order tests should decide the cause and treatment.',
    disclaimerBn: 'শুধু শিক্ষামূলক এবং এটি রোগ নির্ণয় নয়। পরীক্ষা করে ও প্রয়োজনে টেস্ট দিয়ে কারণ ও চিকিৎসা চিকিৎসকেরই নির্ধারণ করা উচিত।',
  };
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (d) => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function filterHospitals(input) {
  const opts = input || {};
  const division = String(opts.division || '').toLowerCase();
  const district = String(opts.district || '').toLowerCase();
  const type = String(opts.type || '').toLowerCase();
  const specialty = String(opts.specialty || '').toLowerCase();
  const search = String(opts.search || '').toLowerCase().trim();
  const lat = toNumber(opts.lat);
  const lng = toNumber(opts.lng);
  const hasCoords = lat !== null && lng !== null;

  let list = HOSPITALS.filter((h) => {
    if (division && h.division.toLowerCase() !== division) return false;
    if (district && h.district.toLowerCase() !== district) return false;
    if (type && h.type !== type) return false;
    if (specialty && h.specialties.indexOf(specialty) === -1) return false;
    if (search) {
      const haystack = [h.nameEn, h.nameBn, h.areaEn, h.areaBn, h.district, h.division].join(' ').toLowerCase();
      if (haystack.indexOf(search) === -1) return false;
    }
    return true;
  }).map((h) => {
    const copy = Object.assign({}, h, { specialties: h.specialties.slice() });
    if (hasCoords) copy.distanceKm = roundTo(haversineKm(lat, lng, h.lat, h.lng), 1);
    return copy;
  });

  list.sort((a, b) => {
    if (hasCoords) return a.distanceKm - b.distanceKm;
    if (a.emergency !== b.emergency) return a.emergency ? -1 : 1;
    return a.nameEn.localeCompare(b.nameEn);
  });
  return list;
}

module.exports = {
  SYMPTOMS,
  CONDITIONS,
  LAB_TESTS,
  HOSPITALS,
  analyzeSymptoms,
  checkReport,
  parseReportText,
  filterHospitals,
  SPECIALTIES,
};
