// lib/govCitizenServicesData.ts - Official Citizen Service Guide & Government Fees (e-Passport, NID, BRTA, DNCRP)
export interface EPassportFee {
  pages: number;
  validityYears: number;
  regularDays: string;
  regularFee: number;
  expressDays: string;
  expressFee: number;
  superExpressDays: string;
  superExpressFee: number;
  noteBn: string;
}

export interface NidServiceFee {
  serviceNameBn: string;
  type: string;
  baseFee: number;
  vat15Percent: number;
  totalFee: number;
  deliveryTimeBn: string;
  requiredDocsBn: string;
}

export interface BrtaFee {
  categoryBn: string;
  purposeBn: string;
  feeAmount: number;
  validityBn: string;
  noteBn: string;
}

export const ePassportFeeList: EPassportFee[] = [
  {
    pages: 48,
    validityYears: 5,
    regularDays: "১৫ থেকে ২১ কর্মদিবস",
    regularFee: 4025,
    expressDays: "৭ থেকে ১০ কর্মদিবস",
    expressFee: 6325,
    superExpressDays: "২ কর্মদিবস (জরুরি)",
    superExpressFee: 8625,
    noteBn: "সব ফি-তে ১৫% সরকারি ভ্যাট অন্তর্ভুক্ত। অপ্রাপ্তবয়স্ক ও সাধারণ যাত্রীদের জন্য উপযুক্ত।"
  },
  {
    pages: 48,
    validityYears: 10,
    regularDays: "১৫ থেকে ২১ কর্মদিবস",
    regularFee: 5750,
    expressDays: "৭ থেকে ১০ কর্মদিবস",
    expressFee: 8050,
    superExpressDays: "২ কর্মদিবস (জরুরি)",
    superExpressFee: 10350,
    noteBn: "১৮ বছরের ঊর্ধ্বে সব নাগরিকের জন্য দীর্ঘমেয়াদী সেরা অপশন।"
  },
  {
    pages: 64,
    validityYears: 5,
    regularDays: "১৫ থেকে ২১ কর্মদিবস",
    regularFee: 6325,
    expressDays: "৭ থেকে ১০ কর্মদিবস",
    expressFee: 8625,
    superExpressDays: "২ কর্মদিবস (জরুরি)",
    superExpressFee: 12075,
    noteBn: "ঘন ঘন ভ্রমণকারী বা ব্যবসায়ীদের জন্য অতিরিক্ত পেজ সুবিধা।"
  },
  {
    pages: 64,
    validityYears: 10,
    regularDays: "১৫ থেকে ২১ কর্মদিবস",
    regularFee: 8050,
    expressDays: "৭ থেকে ১০ কর্মদিবস",
    expressFee: 10350,
    superExpressDays: "২ কর্মদিবস (জরুরি)",
    superExpressFee: 13800,
    noteBn: "সর্বোচ্চ মেয়াদ ও পৃষ্ঠা সংখ্যার প্রিমিয়াম পাসপোর্ট প্যাকেজ।"
  }
];

export const nidServiceFeeList: NidServiceFee[] = [
  {
    serviceNameBn: "নতুন ভোটার নিবন্ধন ও এনআইডি প্রাপ্তি",
    type: "new",
    baseFee: 0,
    vat15Percent: 0,
    totalFee: 0,
    deliveryTimeBn: "১৫-৩০ কর্মদিবস",
    requiredDocsBn: "অনলাইন জন্ম নিবন্ধন, এসএসসি সনদ/নাগরিক সনদ, ইউটিলিটি বিলের কপি"
  },
  {
    serviceNameBn: "তথ্য সংশোধন (নাম, পিতা-মাতার নাম, রক্তের গ্রুপ)",
    type: "correction_1st",
    baseFee: 300,
    vat15Percent: 45,
    totalFee: 345,
    deliveryTimeBn: "৭-১৫ কর্মদিবস",
    requiredDocsBn: "অনলাইন জন্ম সনদ, শিক্ষাগত যোগ্যতার সনদপত্র, এফিডেভিট (প্রযোজ্য ক্ষেত্রে)"
  },
  {
    serviceNameBn: "দ্বিতীয়বার তথ্য সংশোধন",
    type: "correction_2nd",
    baseFee: 400,
    vat15Percent: 60,
    totalFee: 460,
    deliveryTimeBn: "১০-২০ কর্মদিবস",
    requiredDocsBn: "পূর্বের সংশোধনের স্বপক্ষে অকাট্য দালিলিক প্রমাণ ও গেজেট কপি"
  },
  {
    serviceNameBn: "হারিয়ে যাওয়া এনআইডি পুনঃউত্তোলন (নরমাল)",
    type: "reissue_regular",
    baseFee: 200,
    vat15Percent: 30,
    totalFee: 230,
    deliveryTimeBn: "৭-১০ কর্মদিবস",
    requiredDocsBn: "থানার জিডি (GD) কপি নম্বর ও সাধারণ আবেদন"
  },
  {
    serviceNameBn: "হারিয়ে যাওয়া এনআইডি জরুরি পুনঃউত্তোলন",
    type: "reissue_urgent",
    baseFee: 300,
    vat15Percent: 45,
    totalFee: 345,
    deliveryTimeBn: "২-৩ কর্মদিবস",
    requiredDocsBn: "থানার জিডি (GD) কপি নম্বর ও জরুরি কারণের প্রমাণ"
  }
];

export const brtaFeeList: BrtaFee[] = [
  {
    categoryBn: "লার্নার ড্রাইভিং লাইসেন্স (একক ক্যাটাগরি - বাইক বা কার)",
    purposeBn: "শিক্ষানবিস লাইসেন্স প্রদান",
    feeAmount: 345,
    validityBn: "৩ মাস মেয়াদী (পরীক্ষায় বসার জন্য)",
    noteBn: "মেডিকেল সার্টিফিকেট ও অনলাইন ফিঙ্গারপ্রিন্ট স্লট প্রয়োজন।"
  },
  {
    categoryBn: "লার্নার ড্রাইভিং লাইসেন্স (দ্বৈত ক্যাটাগরি - বাইক + হালকা যান)",
    purposeBn: "উভয় যানবাহনের জন্য শিক্ষানবিস লাইসেন্স",
    feeAmount: 518,
    validityBn: "৩ মাস মেয়াদী",
    noteBn: "এক আবেদনেই বাইক ও কার উভয়ের টেস্ট দেওয়া যায়।"
  },
  {
    categoryBn: "অপেশাদার ড্রাইভিং লাইসেন্স (Smart Card DL)",
    purposeBn: "পরীক্ষায় উত্তীর্ণ হওয়ার পর স্মার্টকার্ড ইস্যু",
    feeAmount: 2542,
    validityBn: "১০ বছর",
    noteBn: "বায়োমেট্রিক ফি ও ডাকযোগে হোম ডেলিভারি অন্তর্ভুক্ত।"
  },
  {
    categoryBn: "পেশাদার ড্রাইভিং লাইসেন্স (Professional DL)",
    purposeBn: "বাণিজ্যিক ও পেশাদার চালকদের জন্য",
    feeAmount: 1679,
    validityBn: "৫ বছর",
    noteBn: "সরকারি হাসপাতাল থেকে ডোপ টেস্ট সনদ বাধ্যতামূলক।"
  },
  {
    categoryBn: "ডোপ টেস্ট (Dope Test) সরকারি হাসপাতাল ফি",
    purposeBn: "লাইসেন্স প্রাপ্তি ও নবায়নের পূর্বশর্ত",
    feeAmount: 900,
    validityBn: "এককালীন",
    noteBn: "ডিএমসিএইচ, স্যার সলিমুল্লাহ বা নির্ধারিত জেলা সদর হাসপাতালে সম্পন্ন করতে হয়।"
  }
];

export const consumerRightsGuide = {
  agencyNameBn: "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর (DNCRP)",
  hotline: "16121",
  email: "nccc-dncrp@mofl.gov.bd",
  officeAddressBn: "১ কারওয়ান বাজার, টিসিবি ভবন (৮ম তলা), ঢাকা-১২১৫",
  websiteUrl: "https://dncrp.portal.gov.bd",
  keyRights: [
    {
      titleBn: "অতিরিক্ত মূল্যে পণ্য বিক্রি নিষিদ্ধ",
      ruleBn: "প্যাকেটের গায়ে লেখা সর্বোচ্চ খুচরা মূল্যের (MRP) চেয়ে ১ টাকাও বেশি চাইলে তা শাস্তিযোগ্য অপরাধ।"
    },
    {
      titleBn: "অভিযোগকারী পান জরিমানার ২৫%",
      ruleBn: "ভোক্তা অধিকার আইনে অভিযুক্ত প্রতিষ্ঠানকে যে জরিমানা করা হবে, তার ২৫% ক্যাশ টাকা সাথে সাথে অভিযোগকারী ব্যক্তি পুরস্কার হিসেবে পাবেন।"
    },
    {
      titleBn: "৩০ দিনের মধ্যে অভিযোগের সময়সীমা",
      ruleBn: "পণ্য বা সেবা কেনার ৩০ কার্যদিবসের মধ্যে ক্রয়ের পাকা রসিদ/ক্যাশ মেমো ও ছবিসহ প্রমাণসহ অভিযোগ দাখিল করতে হবে।"
    },
    {
      titleBn: "ওজনে বা মাপে কম দেওয়া এবং মেয়াদোত্তীর্ণ পণ্য",
      ruleBn: "মেয়াদোত্তীর্ণ খাদ্য, ওষুধ বা পণ্যে জালিয়াতি পেলে সরাসরি হটলাইন ১৬১২১-এ কল করে ঘটনাস্থলেই নির্বাহী ম্যাজিস্ট্রেট তলব করা যায়।"
    }
  ]
};
