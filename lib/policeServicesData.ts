// lib/policeServicesData.ts - Authentic Data for Online GD, FIR Cases, Police Clearance & Helplines
export interface PoliceServiceGuide {
  id: string;
  titleBn: string;
  category: "gd" | "fir" | "clearance" | "hotlines";
  summaryBn: string;
  officialPortalUrl?: string;
  portalNameBn?: string;
  steps: {
    stepNo: number;
    titleBn: string;
    descriptionBn: string;
    tipsBn?: string;
  }[];
  requiredDocsBn: string[];
  importantNotesBn: string[];
}

export const ONLINE_GD_ELIGIBLE_ITEMS = [
  { id: "nid", labelBn: "জাতীয় পরিচয়পত্র (NID) হারানো", icon: "🪪" },
  { id: "passport", labelBn: "পাসপোর্ট বা ভিসা কপি হারানো", icon: "🛂" },
  { id: "mobile", labelBn: "মোবাইল ফোন বা সিম কার্ড হারানো", icon: "📱" },
  { id: "certificate", labelBn: "শিক্ষাগত সনদপত্র বা মার্কশিট হারানো", icon: "🎓" },
  { id: "vehicle_docs", labelBn: "গাড়ির ব্লু-বুক, ড্রাইভিং লাইসেন্স বা ট্যাক্স টোকেন", icon: "🚗" },
  { id: "bank_cheque", labelBn: "ব্যাংক চেক বই, সঞ্চয়পত্র বা দলিল", icon: "📄" },
  { id: "threat_security", labelBn: "নিরাপত্তা শঙ্কা বা ভীতি প্রদর্শন", icon: "🛡️" },
  { id: "tenant_info", labelBn: "নতুন ভাড়াটিয়া তথ্য اندراج", icon: "🏠" },
];

export const POLICE_CLEARANCE_STEPS = [
  {
    stepNo: 1,
    titleBn: "অফিসিয়াল পোর্টালে রেজিস্ট্রেশন",
    descBn: "বাংলাদেশ পুলিশের অফিসিয়াল পোর্টাল (pcc.police.gov.bd)-এ গিয়ে নিজের সক্রিয় মোবাইল নম্বর ও ইমেইল দিয়ে অ্যাকাউন্ট খুলুন।",
  },
  {
    stepNo: 2,
    titleBn: "চালান ফি পরিশোধ (৳৫০০)",
    descBn: "সোনালী ব্যাংকের যেকোনো শাখা অথবা ই-চালান (1-2201-0001-2681) কোডের মাধ্যমে সরকারি ফি ৫০০ টাকা জমা দিন এবং চালানের স্ক্যান কপি সংগ্রহ করুন।",
  },
  {
    stepNo: 3,
    titleBn: "পাসপোর্ট ও নথিপত্র আপলোড",
    descBn: "প্রথম শ্রেণির গেজেটেড কর্মকর্তা কর্তৃক সত্যায়িত পাসপোর্টের স্ক্যান কপি এবং স্থায়ী ঠিকানার প্রমাণ (ইউপি চেয়ারম্যান/কাউন্সিলর প্রত্যয়ন) আপলোড করুন।",
  },
  {
    stepNo: 4,
    titleBn: "থানা ও স্পেশাল ব্রাঞ্চ (SB) ভেরিফিকেশন",
    descBn: "আবেদন সংশ্লিষ্ট জেলা পুলিশ সুপার (SP) অফিস বা মেট্রোপলিটন পুলিশ কমিশনার অফিসে চলে যাবে। স্থানীয় থানার এসআই বা এসবির কর্মকর্তা আবেদনকারীর তথ্য যাচাই করবেন।",
  },
  {
    stepNo: 5,
    titleBn: "সার্টিফিকেট ডাউনলোড ও সংগ্রহ",
    descBn: "সাধারণত ৭ থেকে ১০ কর্মদিবসের মধ্যে পুলিশ ক্লিয়ারেন্স সার্টিফিকেট অনুমোদিত হয়। এরপর পোর্টাল থেকে কিউআর কোড সম্বলিত ডিজিটাল কপি ডাউনলোড অথবা সংশ্লিষ্ট এসপি অফিস থেকে সংগ্রহ করা যায়।",
  },
];

export const FIR_VS_GD_DIFFERENCES = [
  {
    featureBn: "বিষয়বস্তু",
    gdTextBn: "কোনো জিনিস হারানো, চুরি হওয়ার সম্ভাবনা, হুমকি বা নিরাপত্তার জন্য তথ্য লিপিবদ্ধ রাখা।",
    firTextBn: "আমলযোগ্য গুরুতর অপরাধ সংঘটিত হলে (ডাকাতি, খুন, ধর্ষণ, গুরুতর জখম, ছিনতাই ইত্যাদি)।",
  },
  {
    featureBn: "আইনি বাধ্যবাধকতা",
    gdTextBn: "পুলিশ তদন্তের জন্য আদালতের অনুমতির প্রয়োজন হতে পারে।",
    firTextBn: "পুলিশ আদালতের অনুমতি ছাড়াই তাৎক্ষণিক তদন্ত ও আসামিকে গ্রেপ্তার করতে পারে।",
  },
  {
    featureBn: "কীভাবে করবেন",
    gdTextBn: "ঘরে বসে অনলাইনে (gd.police.gov.bd) অথবা থানায় গিয়ে আবেদন করা যায়।",
    firTextBn: "সরাসরি থানায় এজাহার দায়ের করতে হবে (অনলাইনে এফআইআর হয় না)।",
  },
  {
    featureBn: "খরচ",
    gdTextBn: "সম্পূর্ণ বিনামূল্যে (কোনো সরকারি ফি নেই)।",
    firTextBn: "সম্পূর্ণ বিনামূল্যে (জিডি বা মামলা করতে কোনো টাকা লাগে না)।",
  },
];

export const EMERGENCY_POLICE_HOTLINES = [
  {
    id: "ph-999",
    nameBn: "জাতীয় জরুরি সেবা",
    number: "999",
    tollFree: true,
    availableBn: "২৪ ঘণ্টা সার্বক্ষণিক",
    dutyBn: "তাৎক্ষণিক পুলিশ সহায়তা, উদ্ধার বা সংকটে দ্রুত রেসপন্স।",
    badge: "জরুরি সেবা",
    color: "bg-rose-600 text-white",
  },
  {
    id: "ph-hq-control",
    nameBn: "বাংলাদেশ পুলিশ হেডকোয়ার্টার্স কন্ট্রোল রুম",
    number: "02-223381182",
    altNumber: "01320-001299",
    tollFree: false,
    availableBn: "২৪ ঘণ্টা কেন্দ্রীয় মনিটরিং",
    dutyBn: "সারাদেশের যেকোনো পুলিশি জটিলতা বা জরুরি বার্তা দিতে।",
    badge: "হেডকোয়ার্টার্স",
    color: "bg-blue-600 text-white",
  },
  {
    id: "ph-cyber-women",
    nameBn: "পুলিশ সাইবার সাপোর্ট ফর উইমেন (PCSW)",
    number: "01320-000888",
    altNumber: "01730-336431",
    tollFree: false,
    availableBn: "সকাল ৯:০০ - রাত ১০:০০",
    dutyBn: "ফেসবুক হ্যাকিং, ব্ল্যাকমেইল, সাইবার বুলিং ও নারীদের সাইবার সুরক্ষায় শতভাগ গোপনীয়তা।",
    badge: "সাইবার সাপোর্ট",
    color: "bg-purple-600 text-white",
  },
  {
    id: "ph-dmp-control",
    nameBn: "ডিএমপি কন্ট্রোল রুম (ঢাকা মেট্রোপলিটন)",
    number: "02-223381111",
    altNumber: "01713-398311",
    tollFree: false,
    availableBn: "২৪ ঘণ্টা ঢাকা মেট্রো",
    dutyBn: "ঢাকা শহরের চুরি, ছিনতাই, যানজট বা আইনশৃঙ্খলা সমস্যা জানাতে।",
    badge: "ডিএমপি ঢাকা",
    color: "bg-teal-600 text-white",
  },
  {
    id: "ph-highway",
    nameBn: "হাইওয়ে পুলিশ হেডকোয়ার্টার্স",
    number: "01788-662332",
    altNumber: "01320-180000",
    tollFree: false,
    availableBn: "২৪ ঘণ্টা জাতীয় মহাসড়ক",
    dutyBn: "জাতীয় ও আঞ্চলিক মহাসড়কে ডাকাতি প্রতিরোধ, দুর্ঘটনা ও যানজট নিয়ন্ত্রণ।",
    badge: "হাইওয়ে পুলিশ",
    color: "bg-amber-600 text-white",
  },
  {
    id: "ph-legal-aid",
    nameBn: "বিনামূল্যে সরকারি আইনি সহায়তা",
    number: "16430",
    tollFree: true,
    availableBn: "অফিস সময়",
    dutyBn: "আদালতে অসচ্ছল নাগরিকদের বিনামূল্যে আইনজীবী ও আইনি পরামর্শ প্রদান।",
    badge: "টোল-ফ্রি লিগ্যাল এইড",
    color: "bg-emerald-600 text-white",
  },
];
