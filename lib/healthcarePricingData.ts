// lib/healthcarePricingData.ts - Healthcare Pricing, Symptom Matcher, Kitchen Market, Facilities & Transit Checklist
export interface MedicalTestItem {
  id: string;
  nameBn: string;
  category: "রক্ত পরীক্ষা" | "হরমোন ও কিডনি" | "ইমেজিং ও এক্স-রে" | "হার্ট ও কার্ডিয়াক";
  govt: number;
  autonomous: number; // PG / BIRDEM
  privateDiag: number; // Popular / Ibn Sina
  corporate: number; // Square / Evercare / United
  note: string;
}

export const MEDICAL_TESTS_DATA: MedicalTestItem[] = [
  {
    id: "cbc",
    nameBn: "সিবিসি (CBC - Complete Blood Count)",
    category: "রক্ত পরীক্ষা",
    govt: 150,
    autonomous: 250,
    privateDiag: 450,
    corporate: 750,
    note: "খালি পেটে থাকার প্রয়োজন নেই",
  },
  {
    id: "dengue",
    nameBn: "ডেঙ্গু টেস্ট (Dengue NS1 / IgG-IgM)",
    category: "রক্ত পরীক্ষা",
    govt: 50,
    autonomous: 200,
    privateDiag: 300,
    corporate: 500,
    note: "জ্বরের ১ম-৩য় দিনের মধ্যে NS1 করা উত্তম",
  },
  {
    id: "fbs",
    nameBn: "ডায়াবেটিস পরীক্ষা (FBS / 2HABF)",
    category: "রক্ত পরীক্ষা",
    govt: 40,
    autonomous: 80,
    privateDiag: 160,
    corporate: 300,
    note: "৮-১০ ঘণ্টা খালি পেটে থাকতে হবে",
  },
  {
    id: "hba1c",
    nameBn: "৩ মাসের গড় ডায়াবেটিস (HbA1c)",
    category: "রক্ত পরীক্ষা",
    govt: 300,
    autonomous: 500,
    privateDiag: 1000,
    corporate: 1500,
    note: "খালি পেটে থাকার প্রয়োজন নেই",
  },
  {
    id: "lipid",
    nameBn: "লিপিড প্রোফাইল / কোলেস্টেরল (Lipid Profile)",
    category: "রক্ত পরীক্ষা",
    govt: 300,
    autonomous: 550,
    privateDiag: 1200,
    corporate: 1900,
    note: "১০-১২ ঘণ্টা খালি পেটে রক্ত দেওয়া ভালো",
  },
  {
    id: "creatinine",
    nameBn: "সিরাম ক্রিয়েটিনিন - কিডনি (Serum Creatinine)",
    category: "হরমোন ও কিডনি",
    govt: 50,
    autonomous: 120,
    privateDiag: 350,
    corporate: 600,
    note: "কিডনির কার্যকারিতা দেখার পরীক্ষা",
  },
  {
    id: "sgpt",
    nameBn: "লিভার ফাংশন টেস্ট (SGPT / ALT)",
    category: "হরমোন ও কিডনি",
    govt: 70,
    autonomous: 150,
    privateDiag: 450,
    corporate: 800,
    note: "জন্ডিস ও ফ্যাটি লিভার যাচাইয়ে করা হয়",
  },
  {
    id: "tsh",
    nameBn: "থাইরয়েড হরমোন (TSH)",
    category: "হরমোন ও কিডনি",
    govt: 200,
    autonomous: 450,
    privateDiag: 900,
    corporate: 1500,
    note: "সকালে রক্ত দেওয়া উত্তম",
  },
  {
    id: "urine",
    nameBn: "প্রস্রাবের সাধারণ পরীক্ষা (Urine R/M/E)",
    category: "হরমোন ও কিডনি",
    govt: 40,
    autonomous: 100,
    privateDiag: 250,
    corporate: 450,
    note: "ইউরিন ইনফেকশন যাচাইয়ে করা হয়",
  },
  {
    id: "xray",
    nameBn: "ডিজিটাল এক্স-রে (Digital X-Ray Chest)",
    category: "ইমেজিং ও এক্স-রে",
    govt: 200,
    autonomous: 350,
    privateDiag: 600,
    corporate: 1000,
    note: "গলায় চেইন বা ধাতব বস্তু খুলে রাখতে হবে",
  },
  {
    id: "usg",
    nameBn: "আলট্রাসনোগ্রাম - পুরো পেট (USG Whole Abdomen)",
    category: "ইমেজিং ও এক্স-রে",
    govt: 250,
    autonomous: 600,
    privateDiag: 1500,
    corporate: 3000,
    note: "খালি পেটে ও প্রস্রাবের বেগ (Full Bladder) থাকতে হবে",
  },
  {
    id: "ecg",
    nameBn: "ইসিজি (ECG - 12 Channel)",
    category: "হার্ট ও কার্ডিয়াক",
    govt: 80,
    autonomous: 150,
    privateDiag: 350,
    corporate: 700,
    note: "বুকে ব্যথা বা হার্টের প্রাথমিক পরীক্ষা",
  },
  {
    id: "echo",
    nameBn: "ইকোকার্ডিওগ্রাম (Color Doppler Echo 2D)",
    category: "হার্ট ও কার্ডিয়াক",
    govt: 500,
    autonomous: 1000,
    privateDiag: 2500,
    corporate: 4200,
    note: "হার্ট ফাউন্ডেশন ও পিজিতে সাশ্রয়ী মূল্যে হয়",
  },
  {
    id: "ct-brain",
    nameBn: "সিটি স্ক্যান - মাথা (CT Scan of Brain)",
    category: "ইমেজিং ও এক্স-রে",
    govt: 2000,
    autonomous: 3000,
    privateDiag: 5000,
    corporate: 8500,
    note: "স্ট্রোক বা মাথায় আঘাতে জরুরি পরীক্ষা",
  },
  {
    id: "mri",
    nameBn: "এমআরআই - মস্তিষ্ক/মেরুদণ্ড (MRI Brain/Spine)",
    category: "ইমেজিং ও এক্স-রে",
    govt: 3000,
    autonomous: 4500,
    privateDiag: 8500,
    corporate: 14500,
    note: "শরীরে মেটাল ইমপ্ল্যান্ট থাকলে আগে জানাতে হবে",
  },
];

// Symptom-to-Hospital Matcher dataset
export interface SymptomHospitalMatch {
  id: string;
  symptomBn: string;
  symptomTagBn: string;
  recommendedHospitalBn: string;
  hospitalLocationBn: string;
  helplinePhone: string;
  emergencyDepartmentBn: string;
  goldenHourTipBn: string;
  googleMapsQuery: string;
  icon: string;
}

export const SYMPTOM_HOSPITAL_DATA: SymptomHospitalMatch[] = [
  {
    id: "sym-heart",
    symptomBn: "বুকে তীব্র চাপ, বাম হাতে ব্যথা ও দমবন্ধ অনুভূতি (সম্ভাব্য হার্ট অ্যাটাক)",
    symptomTagBn: "হার্ট অ্যাটাক / কার্ডিয়াক",
    recommendedHospitalBn: "জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল (NICVD)",
    hospitalLocationBn: "শেরেবাংলা নগর, ঢাকা",
    helplinePhone: "02-9122560",
    emergencyDepartmentBn: "২৪ ঘণ্টা জরুরি ক্যাথল্যাব, সিসিইউ ও প্রাইমারি পিসিআই",
    goldenHourTipBn: "লক্ষণ দেখা দেওয়ার প্রথম ৯০ মিনিটের মধ্যে হাসপাতালে পৌঁছানো জীবন বাঁচায়। অবিলম্বে ৯৯৯ অথবা ডাক্তারের শরণাপন্ন হোন। ডাক্তার বা প্যারামেডিকের নির্দেশনা থাকলে ১টি ডিসপ্রিন/অ্যাসপিরিন (৩০০ মিগ্রা) চিবিয়ে খাওয়াতে পারেন। (সতর্কতা: অ্যাসপিরিনে অ্যালার্জি, গ্যাস্ট্রিক আলসার বা সক্রিয় রক্তক্ষরণের ঝুঁকি থাকলে কখনো খাওয়াবেন না)।",
    googleMapsQuery: "National Institute of Cardiovascular Diseases Dhaka",
    icon: "🫀",
  },
  {
    id: "sym-burn",
    symptomBn: "আগুনে পোড়া, ফুটন্ত পানি বা রাসায়নিক অ্যাসিডে দগ্ধ",
    symptomTagBn: "পোড়া ও বার্ন ইনজুরি",
    recommendedHospitalBn: "শেখ হাসিনা জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট",
    hospitalLocationBn: "চানখাঁরপুল, ঢাকা (ডিএমসিএইচ সংলগ্ন)",
    helplinePhone: "02-223369999",
    emergencyDepartmentBn: "বিশ্বমানের ৫০০ বেডের বিশেষায়িত বার্ন আইসিইউ ও স্কিন ব্যাংক",
    goldenHourTipBn: "পোড়া অংশে সঙ্গে সঙ্গে একটানা ১৫-২০ মিনিট সাধারণ ট্যাপের পানি ঢালুন। কখনোই ডিমের কুসুম, টুথপেস্ট বা তুলা লাগাবেন না।",
    googleMapsQuery: "Sheikh Hasina National Institute of Burn and Plastic Surgery Dhaka",
    icon: "🔥",
  },
  {
    id: "sym-stroke",
    symptomBn: "হঠাৎ মুখ বেঁকে যাওয়া, কথা জড়িয়ে যাওয়া বা শরীরের একপাশ অবশ (স্ট্রোক)",
    symptomTagBn: "ব্রেন স্ট্রোক / প্যারালাইসিস",
    recommendedHospitalBn: "ন্যাশনাল ইনস্টিটিউট অব নিউরোসায়েন্সেস ও হাসপাতাল (NINS)",
    hospitalLocationBn: "আগারগাঁও, ঢাকা",
    helplinePhone: "02-9131015",
    emergencyDepartmentBn: "স্ট্রোক ইউনিট, জরুরি সিটি স্ক্যান ও থ্রম্বোলাইসিস সুবিধা",
    goldenHourTipBn: "স্ট্রোকের গোল্ডেন আওয়ার মাত্র ৪.৫ ঘণ্টা। এই সময়ের মধ্যে পৌঁছালে থ্রম্বোলাইসিস ইনজেকশনের মাধ্যমে মস্তিষ্কের রক্তজমাট গলিয়ে রোগী সম্পূর্ণ সুস্থ হতে পারেন।",
    googleMapsQuery: "National Institute of Neurosciences and Hospital Dhaka",
    icon: "🧠",
  },
  {
    id: "sym-trauma",
    symptomBn: "সড়ক দুর্ঘটনা, পড়ে গিয়ে হাড় ভাঙা বা হাড় স্থানচ্যুত (অর্থোপেডিক ট্রমা)",
    symptomTagBn: "হাড় ভাঙা ও পঙ্গু ট্রমা",
    recommendedHospitalBn: "পঙ্গু হাসপাতাল (NITOR - জাতীয় অর্থোপেডিক ইনস্টিটিউট)",
    hospitalLocationBn: "শ্যামলী, মিরপুর রোড, ঢাকা",
    helplinePhone: "02-9112150",
    emergencyDepartmentBn: "২৪ ঘণ্টা ট্রমা ইমার্জেন্সি, জরুরি প্লাস্টার ও জটিল ফ্র্যাকচার ওটি",
    goldenHourTipBn: "ভাঙা হাত বা পায়ে অনড় সাপোর্ট (কাঠ বা কার্ডবোর্ড) দিয়ে ব্যান্ডেজ বাঁধুন। ভাঙা জায়গায় হাত দিয়ে টানাহেঁচড়া করবেন না।",
    googleMapsQuery: "NITOR Pangu Hospital Shyamoli Dhaka",
    icon: "🦴",
  },
  {
    id: "sym-kidney",
    symptomBn: "প্রস্রাব বন্ধ হওয়া, হাত-পা মুখ ফুলে যাওয়া ও অতিরিক্ত শ্বাসকষ্ট (কিডনি ফেইলিউর)",
    symptomTagBn: "কিডনি ও ডায়ালিসিস",
    recommendedHospitalBn: "জাতীয় কিডনি ডিজিজেস অ্যান্ড ইউরোলজি ইনস্টিটিউট (NIKDU)",
    hospitalLocationBn: "শেরেবাংলা নগর, ঢাকা",
    helplinePhone: "02-9117900",
    emergencyDepartmentBn: "জরুরি হেমোডায়ালিসিস, আইসিইউ ও ইউরোলজি সার্জারি ইউনিট",
    goldenHourTipBn: "জরুরি ডায়ালিসিস রোগীদের রক্তে পটাশিয়াম বেড়ে গেলে হৃদস্পন্দন বন্ধ হতে পারে, অবিলম্বে ইমার্জেন্সিতে নিয়ে যান।",
    googleMapsQuery: "National Institute of Kidney Diseases and Urology Dhaka",
    icon: "🫘",
  },
  {
    id: "sym-diarrhea",
    symptomBn: "তীব্র চালধোয়া পাতলা পায়খানা, ক্রমাগত বমি ও প্রচণ্ড দুর্বলতা (কলেরা/ডায়রিয়া)",
    symptomTagBn: "কলেরা ও তীব্র ডায়রিয়া",
    recommendedHospitalBn: "মহাখালী আইসিডিডিআর,বি (icddr,b কলেরা হাসপাতাল)",
    hospitalLocationBn: "মহাখালী, ঢাকা",
    helplinePhone: "02-9827001",
    emergencyDepartmentBn: "২৪/৭ সম্পূর্ণ বিনামূল্যে ওরস্যালাইন ও আইভি ক্যানোলা স্যালাইন চিকিৎসা",
    goldenHourTipBn: "হাসপাতালে যাওয়ার পথে প্রতিবার পায়খানার পর আধা গ্লাস খাবার স্যালাইন খাওয়াতে থাকুন। রোগীকে কোনো অবস্থাতেই অভুক্ত রাখবেন না।",
    googleMapsQuery: "icddrb Hospital Mohakhali Dhaka",
    icon: "💧",
  },
  {
    id: "sym-eye",
    symptomBn: "চোখে ক্ষতিকর রাসায়নিক প্রবেশ, গভীর আঘাত বা হঠাৎ দৃষ্টিশক্তি হারানো",
    symptomTagBn: "চোখের জরুরি আঘাত",
    recommendedHospitalBn: "জাতীয় চক্ষু বিজ্ঞান ইনস্টিটিউট ও হাসপাতাল (NIOH)",
    hospitalLocationBn: "আগারগাঁও, শেরেবাংলা নগর, ঢাকা",
    helplinePhone: "02-8118201",
    emergencyDepartmentBn: "২৪ ঘণ্টা চক্ষু ট্রমা কেয়ার ও জরুরি রেটিনা সার্জারি",
    goldenHourTipBn: "রাসায়নিক পড়লে চোখ না ডলে প্রচুর পরিষ্কার পানি দিয়ে অন্তত ১৫ মিনিট ধুতে থাকুন। চোখে কোনো ড্রপ না দিয়ে সরাসরি হাসপাতালে যান।",
    googleMapsQuery: "National Institute of Ophthalmology and Hospital Dhaka",
    icon: "👁️",
  },
  {
    id: "sym-chest",
    symptomBn: "কাশির সাথে রক্ত, দীর্ঘমেয়াদী শ্বাসকষ্ট বা যক্ষ্মার তীব্র সংক্রমণ",
    symptomTagBn: "বক্ষব্যাধি ও যক্ষ্মা",
    recommendedHospitalBn: "জাতীয় বক্ষব্যাধি ইনস্টিটিউট ও হাসপাতাল (NIDCH)",
    hospitalLocationBn: "মহাখালী, ঢাকা",
    helplinePhone: "02-9898755",
    emergencyDepartmentBn: "আইসিইউ, ব্রঙ্কোস্কোপি ও রেসপিরেটরি জরুরি সাপোর্ট",
    goldenHourTipBn: "কাশির সাথে রক্ত পড়লে রোগীকে শান্ত রেখে একদিকে কাত করে শোয়ান এবং দ্রুত অক্সিজেন সাপোর্টযুক্ত হাসপাতালে নিন।",
    googleMapsQuery: "National Institute of Diseases of the Chest and Hospital Dhaka",
    icon: "🫁",
  },
  {
    id: "sym-child",
    symptomBn: "শিশুর প্রচণ্ড খিঁচুনি, নীল হয়ে যাওয়া, শ্বাসকষ্ট বা তীব্র জ্বর",
    symptomTagBn: "শিশু ও নবজাতক জরুরি কেয়ার",
    recommendedHospitalBn: "বাংলাদেশ শিশু হাসপাতাল ও ইনস্টিটিউট (ঢাকা শিশু হাসপাতাল)",
    hospitalLocationBn: "শেরেবাংলা নগর, ঢাকা",
    helplinePhone: "02-9118091",
    emergencyDepartmentBn: "২৪ ঘণ্টা শিশু ইমার্জেন্সি, পিআইসিইউ ও এনআইসিইউ ভেন্টিলেটর",
    goldenHourTipBn: "খিঁচুনির সময় শিশুর মুখের ভেতর চামচ বা আঙুল ঢোকাবেন না। একপাশে কাত করে শুইয়ে মুখে বাতাস চলাচলের ব্যবস্থা করুন।",
    googleMapsQuery: "Bangladesh Shishu Hospital and Institute Dhaka",
    icon: "👶",
  },
  {
    id: "sym-poison",
    symptomBn: "কীটনাশক, ঘুমের ওষুধ পান বা সাপের কামড় (বিষক্রিয়া)",
    symptomTagBn: "সাপের কামড় ও বিষক্রিয়া",
    recommendedHospitalBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH - ন্যাশনাল পয়জন ইনফরমেশন সেন্টার)",
    hospitalLocationBn: "রমনা / চানখাঁরপুল, ঢাকা",
    helplinePhone: "02-55165088",
    emergencyDepartmentBn: "বিনামূল্যে সরকারি অ্যান্টিভেনম ও স্টমাক ওয়াশ সুবিধা",
    goldenHourTipBn: "সাপের কামড়ে আক্রান্ত অঙ্গ বেশি নাড়াবেন না এবং শক্ত করে দড়ি বাঁধবেন না। কোনো ওঝার কাছে না গিয়ে সরাসরি সরকারি অ্যান্টিভেনমযুক্ত হাসপাতালে যান।",
    googleMapsQuery: "Dhaka Medical College Hospital",
    icon: "🐍",
  },
  {
    id: "sym-dog-bite",
    symptomBn: "কুকুর, বিড়াল, বানর বা শেয়ালের কামড় ও আঁচড় (জলাতঙ্ক প্রতিরোধ)",
    symptomTagBn: "জলাতঙ্ক ও কুকুর-বিড়ালের কামড়",
    recommendedHospitalBn: "সংক্রামক ব্যাধি হাসপাতাল (IDH মহাখালী)",
    hospitalLocationBn: "মহাখালী স্বাস্থ্য কমপ্লেক্স, ঢাকা",
    helplinePhone: "02-9898255",
    emergencyDepartmentBn: "২৪ ঘণ্টা বিনামূল্যে সরকারি র‌্যাবিস ভ্যাকসিন (Anti-Rabies) ও ইমিউনোগ্লোবুলিন (RIG)",
    goldenHourTipBn: "কামড়ানোর সাথে সাথে সাবান ও রানিং পানি দিয়ে ক্ষতস্থান একটানা ১৫-২০ মিনিট ধুয়ে ফেলুন। ক্ষতস্থানে কোনো চুন, মরিচ বা গাছগাছালি লাগাবেন না এবং দ্রুত মহাখালী হাসপাতালে যান।",
    googleMapsQuery: "Infectious Diseases Hospital Mohakhali Dhaka",
    icon: "🐕",
  },
  {
    id: "sym-ent",
    symptomBn: "গলায় মাছের কাঁটা আটকে যাওয়া, কানে পোকা/কিছু ঢোকা বা নাকে রক্তপাত",
    symptomTagBn: "নাক, কান ও গলার জরুরি সমস্যা",
    recommendedHospitalBn: "জাতীয় নাক কান গলা ইনস্টিটিউট (NIENT)",
    hospitalLocationBn: "তেজগাঁও শিল্প এলাকা, ঢাকা",
    helplinePhone: "02-8878201",
    emergencyDepartmentBn: "২৪ ঘণ্টা ইমার্জেন্সি ফরেন বডি রিমুভাল ও ইএনটি এন্ডোস্কোপি",
    goldenHourTipBn: "জরুরি করণীয়: ১. গলায় কাঁটা ফুটলে শক্ত শুকনো ভাতের লোকমা গেলা বা আঙুল/চামচ দিয়ে জোরপূর্বক খোঁচানো সম্পূর্ণ বন্ধ রাখুন; এতে খাদ্যনালী ছিঁড়ে যেতে পারে। মৃদু ঢোক গিলে বা সামান্য পানি খেয়ে স্বস্তি না পেলে দ্রুত ইএনটি হাসপাতালে যান। ২. কানে পোকা বা বাইরের বস্তু ঢুকলে খোঁচাখুঁচি না করে মাথা একদিকে কাত রাখুন এবং চিকিৎসকের সাহায্য নিন। ৩. নাকে রক্তক্ষরণ হলে মাথা সামান্য সামনে ঝুঁকিয়ে নাকের নরম অংশ ১০ মিনিট চেপে ধরুন; দ্রুত ৯৯৯ বা নিকটস্থ জরুরি বিভাগে যোগাযোগ করুন।",
    googleMapsQuery: "National Institute of ENT Tejgaon Dhaka",
    icon: "👂",
  },
  {
    id: "sym-mental",
    symptomBn: "তীব্র মানসিক অস্থিরতা, প্যানিক অ্যাটাক, ডিপ্রেশন বা আত্মঘাতী প্রবণতা",
    symptomTagBn: "মানসিক স্বাস্থ্য ও ক্রাইসিস সাপোর্ট",
    recommendedHospitalBn: "জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট ও হাসপাতাল (NIMH)",
    hospitalLocationBn: "শেরেবাংলা নগর, ঢাকা (শিশু হাসপাতালের বিপরীতে)",
    helplinePhone: "02-9118171",
    emergencyDepartmentBn: "২৪ ঘণ্টা সাইকিয়াট্রিক ক্রাইসিস ইন্টারভেনশন ও সাইকোথেরাপি",
    goldenHourTipBn: "জরুরি মানসিক সংকটে রোগীকে একা রাখবেন না। অবিলম্বে জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউটে নিন অথবা মানসিক স্বাস্থ্য হেল্পলাইন 'কান পেতে রই' (01779-554391 / 01779-554392) নম্বরে কল করুন।",
    googleMapsQuery: "National Institute of Mental Health Dhaka",
    icon: "🧠",
  },
  {
    id: "sym-cancer",
    symptomBn: "শরীরে দীর্ঘমেয়াদী অস্বাভাবিক পিণ্ড/টিউমার, দ্রুত ওজন হ্রাস বা ক্যান্সার সন্দেহ",
    symptomTagBn: "ক্যান্সার স্ক্রিনিং ও অনকোলজি",
    recommendedHospitalBn: "জাতীয় ক্যান্সার গবেষণা ইনস্টিটিউট ও হাসপাতাল (NICRH)",
    hospitalLocationBn: "মহাখালী, ঢাকা",
    helplinePhone: "02-9898184",
    emergencyDepartmentBn: "বিশেষায়িত ক্যান্সার ওপিডি, এফএনএসি, বায়োপসি ও কেমোথেরাপি সেন্টার",
    goldenHourTipBn: "ক্যান্সার প্রাথমিক পর্যায়ে ধরা পড়লে সম্পূর্ণ নিরাময় সম্ভব। কোনো অবৈজ্ঞানিক কবিরাজি চিকিৎসায় সময় নষ্ট না করে বিশেষজ্ঞ অনকোলজিস্টের পরামর্শ নিন।",
    googleMapsQuery: "National Institute of Cancer Research and Hospital Dhaka",
    icon: "🎗️",
  },
];

// Fair Kitchen Market Data (টিসিবি ও কৃষি বিপণন অধিদপ্তর ন্যায্যমূল্য)
export interface FairMarketItem {
  id: string;
  nameBn: string;
  unitBn: string;
  fairPriceBn: string;
  generalMarketPriceBn: string;
  tcbSavingBn: string;
  trend: "stable" | "down" | "up";
}

export const FAIR_KITCHEN_MARKET_DATA: FairMarketItem[] = [
  {
    id: "egg",
    nameBn: "ফার্মের মুরগির লাল ডিম",
    unitBn: "১ ডজন (১২টি)",
    fairPriceBn: "১৪০ – ১৪৪ ৳",
    generalMarketPriceBn: "১৫০ – ১৫৫ ৳",
    tcbSavingBn: "১০-১৫ ৳ সাশ্রয়ী",
    trend: "down",
  },
  {
    id: "chicken-broiler",
    nameBn: "ব্রয়লার মুরগি",
    unitBn: "১ কেজি",
    fairPriceBn: "১৮০ – ১৮৫ ৳",
    generalMarketPriceBn: "১৯০ – ২০০ ৳",
    tcbSavingBn: "১০-১৫ ৳ সাশ্রয়ী",
    trend: "stable",
  },
  {
    id: "chicken-sonali",
    nameBn: "সোনালী কক মুরগি",
    unitBn: "১ কেজি",
    fairPriceBn: "২৭০ – ২৮০ ৳",
    generalMarketPriceBn: "২৯০ – ৩১০ ৳",
    tcbSavingBn: "২০-৩০ ৳ সাশ্রয়ী",
    trend: "stable",
  },
  {
    id: "potato",
    nameBn: "গোল আলু (কার্ডিনাল)",
    unitBn: "১ কেজি",
    fairPriceBn: "৫৫ – ৬০ ৳",
    generalMarketPriceBn: "৬৫ – ৭০ ৳",
    tcbSavingBn: "৮-১০ ৳ সাশ্রয়ী",
    trend: "stable",
  },
  {
    id: "onion-local",
    nameBn: "দেশি পেঁয়াজ (পাবনা/ফরিদপুর)",
    unitBn: "১ কেজি",
    fairPriceBn: "১১০ – ১১৫ ৳",
    generalMarketPriceBn: "১২৫ – ১৩০ ৳",
    tcbSavingBn: "১৫ ৳ সাশ্রয়ী",
    trend: "down",
  },
  {
    id: "beef",
    nameBn: "গরুর মাংস (হাড়সহ সলিড)",
    unitBn: "১ কেজি",
    fairPriceBn: "৭৫০ – ৭৬০ ৳",
    generalMarketPriceBn: "৭৮০ – ৮০০ ৳",
    tcbSavingBn: "৩০-৪০ ৳ সাশ্রয়ী",
    trend: "stable",
  },
  {
    id: "soybean-oil",
    nameBn: "বোতলজাত সয়াবিন তেল",
    unitBn: "১ লিটার বোতল",
    fairPriceBn: "১৬৫ – ১৬৭ ৳",
    generalMarketPriceBn: "১৭২ – ১৭৫ ৳",
    tcbSavingBn: "৮ ৳ সাশ্রয়ী",
    trend: "stable",
  },
  {
    id: "miniket-rice",
    nameBn: "মিনিকেট চাল (উন্নত মান)",
    unitBn: "১ কেজি",
    fairPriceBn: "৬৮ – ৭২ ৳",
    generalMarketPriceBn: "৭৫ – ৭৮ ৳",
    tcbSavingBn: "৫-৬ ৳ সাশ্রয়ী",
    trend: "stable",
  },
];

// Public Facilities: Toilets, Prayer, ATM
export interface PublicFacility {
  id: string;
  category: "toilet" | "prayer" | "atm";
  titleBn: string;
  locationBn: string;
  featuresBn: string;
  timingsBn: string;
  googleMapsQuery: string;
}

export const PUBLIC_FACILITIES_DATA: PublicFacility[] = [
  {
    id: "fac-toilet-dhanmondi",
    category: "toilet",
    titleBn: "ওয়াটারএইড আধুনিক পাবলিক টয়লেট (ধানমন্ডি লেক)",
    locationBn: "রবীন্দ্র সরোবর সংলগ্ন, ধানমন্ডি ৮/এ",
    featuresBn: "নারী ও পুরুষের আলাদা ব্যবস্থা, হুইলচেয়ার বান্ধব, হাত ধোয়ার সাবান ও স্যানিটারি ন্যাপকিন",
    timingsBn: "সকাল ৬:০০ - রাত ১০:০০ (ফি: ৫ টাকা)",
    googleMapsQuery: "WaterAid Public Toilet Rabindra Sarobar Dhanmondi",
  },
  {
    id: "fac-toilet-farmgate",
    category: "toilet",
    titleBn: "ডিএনসিসি স্মার্ট পাবলিক টয়লেট (ফার্মগেট)",
    locationBn: "ফার্মগেট পার্ক ও আনন্দ সিনেমা সংলগ্ন",
    featuresBn: "পরিচ্ছন্ন ও আধুনিক স্যানিটেশন, মহিলা ও প্রতিবন্ধী কর্নার",
    timingsBn: "সকাল ৫:৩০ - রাত ১১:০০ (ফি: ৫ টাকা)",
    googleMapsQuery: "DNCC Public Toilet Farmgate Park",
  },
  {
    id: "fac-prayer-bashundhara",
    category: "prayer",
    titleBn: "বসুন্ধরা সিটি কেন্দ্রীয় শীতাতপ নিয়ন্ত্রিত নামাযখানা",
    locationBn: "লেভেল ৮ (ফুড কোর্ট সংলগ্ন), বসুন্ধরা সিটি, পান্থপথ",
    featuresBn: "সুবিশাল শীতাতপ নিয়ন্ত্রিত হল, আধুনিক ওজুখানা ও মহিলাদের জন্য সম্পূর্ণ পৃথক পর্দাঘেরা অংশ",
    timingsBn: "সকাল ১০:০০ - রাত ৮:৩০ (প্রতিটি ওয়াক্তের জামাত অনুষ্ঠিত হয়)",
    googleMapsQuery: "Bashundhara City Prayer Hall Panthapath",
  },
  {
    id: "fac-prayer-jfp",
    category: "prayer",
    titleBn: "যমুনা ফিউচার পার্ক প্রধান মসজিদ ও নামাযঘর",
    locationBn: "লেভেল ৫, যমুনা ফিউচার পার্ক, কুড়িল",
    featuresBn: "৩,০০০+ মুসল্লির ধারণক্ষমতা, কার্পেটযুক্ত সুবিশাল ফ্লোর ও মহিলাদের আলাদা নামাযস্থান",
    timingsBn: "সকাল ১১:০০ - রাত ৯:০০ (জুমা ও নিয়মিত ৫ ওয়াক্ত জামাত)",
    googleMapsQuery: "Jamuna Future Park Mosque Kuril Dhaka",
  },
  {
    id: "fac-atm-dbbl-fasttrack",
    category: "atm",
    titleBn: "ডাচ্-বাংলা ব্যাংক ফাস্ট ট্র্যাক ও সিআরএম বুথ (২৪/৭)",
    locationBn: "কলাবাগান বাসস্ট্যান্ড / মিরপুর রোড, ঢাকা",
    featuresBn: "২৪ ঘণ্টা টাকা উত্তোলন ও ক্যাশ ডিপোজিট (CRM), চেক জমা ও রেমিট্যান্স গ্রহণ",
    timingsBn: "২৪ ঘণ্টা খোলা (নিরাপত্তা প্রহরীযুক্ত)",
    googleMapsQuery: "Dutch Bangla Bank Fast Track Kalabagan",
  },
  {
    id: "fac-atm-brac",
    category: "atm",
    titleBn: "ব্র্যাক ব্যাংক ২৪/৭ এটিএম ও ক্যাশ ড্রপ",
    locationBn: "ধানমন্ডি ২৭ নম্বর ও গুলশান ২ সার্কেল",
    featuresBn: "ভিসা, মাস্টারকার্ড, এনপিএসবি ও কিউ-ক্যাশ কার্ডে তাৎক্ষণিক ক্যাশ",
    timingsBn: "২৪ ঘণ্টা খোলা",
    googleMapsQuery: "BRAC Bank ATM Dhanmondi 27",
  },
];

// Anti-Broker Citizen Document Checklist
export interface CitizenChecklistItem {
  id: string;
  serviceTitleBn: string;
  serviceCategory: "passport" | "nid" | "brta";
  officialFeeBn: string;
  requiredDocumentsBn: string[];
  tipsBn: string;
  officialPortalUrl: string;
}

export const CITIZEN_CHECKLIST_DATA: CitizenChecklistItem[] = [
  {
    id: "chk-passport",
    serviceTitleBn: "দালালমুক্ত ই-পাসপোর্ট আবেদন চেকলিস্ট (৪৮ পাতা, ৫ বছর)",
    serviceCategory: "passport",
    officialFeeBn: "সাধারণ: ৳ ৪,০২৫ | জরুরি: ৳ ৬,৩২৫ (ভ্যাটসহ)",
    requiredDocumentsBn: [
      "অনলাইন আবেদন ফরমের প্রিন্ট কপি (A-4 সাইজ)",
      "ব্যাংক বা বিকাশ/নগদে সরকারি ফি জমার রসিদ",
      "মূল জাতীয় পরিচয়পত্র (NID) এবং ১ সেট স্পষ্ট ফটোকপি (২০ বছরের নিচে হলে অনলাইন জন্মনিবন্ধন সনদ)",
      "পুরোনো পাসপোর্টের মূল কপি ও ফটোকপি (রি-ইস্যুর ক্ষেত্রে প্রযোজ্য)",
      "পেশার প্রমাণপত্র (চাকরিজীবীদের ক্ষেত্রে অফিস আইডি / ট্রেড লাইসেন্স / ছাত্র আইডি)",
      "নাগরিক সনদপত্র বা চেয়ারম্যান সার্টিফিকেট (প্রয়োজনে)",
    ],
    tipsBn: "দালালকে কোনো বাড়তি টাকা দেবেন না। সকাল ৮:৩০-এ পাসপোর্ট অফিসে সরাসরি উপস্থিত হয়ে বায়োমেট্রিক ও ছবি তুলে আসুন। কোনো ভেরিফিকেশন ফি সরকারিভাবে নেই।",
    officialPortalUrl: "https://www.epassport.gov.bd",
  },
  {
    id: "chk-nid",
    serviceTitleBn: "অনলাইনে এনআইডি সংশোধন ও নতুন ভোটার চেকলিস্ট",
    serviceCategory: "nid",
    officialFeeBn: "তথ্য সংশোধন: ৳ ২৩০ | ঠিকানা বা অন্যান্য: ৳ ১-২৩০",
    requiredDocumentsBn: [
      "এসএসসি/সমমানের শিক্ষাগত যোগ্যতার সনদপত্র",
      "অনলাইন জন্মনিবন্ধন সনদ (বাংলা ও ইংরেজি উভয় ভাষায়)",
      "পাসপোর্ট বা ড্রাইভিং লাইসেন্স (যদি থাকে)",
      "পিতা-মাতার এনআইডি কার্ডের কপি",
      "ঠিকানা পরিবর্তনের ক্ষেত্রে বিদ্যুৎ বিলের কপি ও চেয়ারম্যান প্রত্যয়ন",
    ],
    tipsBn: "এনআইডি সংশোধন সম্পূর্ণভাবে নির্বাচন কমিশনের অনলাইন পোর্টালে (services.nidw.gov.bd) ঘরে বসেই করা যায়। দালালদের খপ্পরে পড়বেন না।",
    officialPortalUrl: "https://services.nidw.gov.bd",
  },
  {
    id: "chk-brta",
    serviceTitleBn: "বিআরটিএ স্মার্ট কার্ড ড্রাইভিং লাইসেন্স (অপেশাদার/পেশাদার)",
    serviceCategory: "brta",
    officialFeeBn: "অপেশাদার (বাইক+কার): ৳ ৪,৪৯৭ | পেশাদার: ৳ ২,৭৭২",
    requiredDocumentsBn: [
      "অনলাইন লার্নার ড্রাইভিং লাইসেন্স (বিআরটিএ সেবাকুঞ্জ পোর্টাল থেকে প্রাপ্ত)",
      "রেজিস্টার্ড মেডিকেল প্র্যাকটিশনার কর্তৃক মেডিকেল সার্টিফিকেট (Form-A)",
      "জাতীয় পরিচয়পত্র (NID) ও রক্ত পরীক্ষার রিপোর্ট",
      "শিক্ষাগত যোগ্যতার সনদপত্র (ন্যূনতম ৮ম শ্রেণি পাস)",
      "ড্রাইভিং কম্পিটেন্সি টেস্ট বোর্ড (DCTB) পাস মার্কশিট",
    ],
    tipsBn: "বিআরটিএ সেবাকুঞ্জ (bsp.brta.gov.bd) পোর্টালে নিজে অ্যাকাউন্ট খুলে পরীক্ষার তারিখ বেছে নিন। সরকারি ফি অনলাইন ব্যাংকিংয়ে পরিশোধযোগ্য।",
    officialPortalUrl: "https://bsp.brta.gov.bd",
  },
];
