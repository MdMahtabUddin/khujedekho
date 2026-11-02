// lib/govCitizenServicesData.ts - Comprehensive Official Citizen Service Guide & Government Fees
// Covers: Online GD & Police Clearance, BRTA License & Vehicle Registration, e-Passport, Smart NID,
// Land e-Mutation & Khatian, BDRIS Birth/Death Registration, e-TIN & Trade License, e-Apostille/BMET, DNCRP & Legal Aid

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

export interface LandServiceFee {
  id: string;
  serviceNameBn: string;
  feeBreakdownBn: string;
  totalFeeTk: number;
  timelineBn: string;
  portalUrl: string;
  requiredDocsBn: string;
}

export interface BdrisFeeItem {
  id: string;
  ageOrServiceBn: string;
  bdFeeTk: number;
  embassyFeeUsd: number;
  timelineBn: string;
  requiredDocsBn: string;
}

export interface PublicDemandedServiceItem {
  id: string;
  categoryBn: string;
  titleBn: string;
  authorityBn: string;
  govtFeeBn: string;
  processingTimeBn: string;
  portalName: string;
  portalUrl: string;
  helpline: string;
  stepsBn: string[];
  requiredDocsBn: string[];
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
    noteBn: "সব ফি-তে ১৫% সরকারি ভ্যাট অন্তর্ভুক্ত। অপ্রাপ্তবয়স্ক (১৮ বছরের নিচে) ও সাধারণ যাত্রীদের জন্য উপযুক্ত।",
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
    noteBn: "১৮ বছরের ঊর্ধ্বে সব নাগরিকের জন্য দীর্ঘমেয়াদী সবচেয়ে জনপ্রিয় ও সাশ্রয়ী অপশন।",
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
    noteBn: "ঘন ঘন বিদেশ ভ্রমণকারী বা ব্যবসায়ীদের জন্য অতিরিক্ত পৃষ্ঠা সুবিধা।",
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
    noteBn: "সর্বোচ্চ ১০ বছর মেয়াদ ও ৬৪ পৃষ্ঠা সংখ্যার প্রিমিয়াম ই-পাসপোর্ট প্যাকেজ।",
  },
];

export const nidServiceFeeList: NidServiceFee[] = [
  {
    serviceNameBn: "নতুন ভোটার নিবন্ধন ও প্রথমবার এনআইডি প্রাপ্তি",
    type: "নতুন নিবন্ধন",
    baseFee: 0,
    vat15Percent: 0,
    totalFee: 0,
    deliveryTimeBn: "১৫-৩০ কর্মদিবস",
    requiredDocsBn: "অনলাইন ডিজিটাল জন্ম নিবন্ধন, এসএসসি/সমমান সনদ, পিতা-মাতার NID কপি, ইউটিলিটি বিলের কপি ও রক্তের গ্রুপ টেস্ট রিপোর্ট",
  },
  {
    serviceNameBn: "১মবার তথ্য সংশোধন (নাম, পিতা-মাতার নাম, জন্মতারিখ, রক্তের গ্রুপ)",
    type: "সংশোধন (১ম বার)",
    baseFee: 200,
    vat15Percent: 30,
    totalFee: 230,
    deliveryTimeBn: "৭-১৫ কর্মদিবস",
    requiredDocsBn: "অনলাইন জন্ম সনদ, এসএসসি/এইচএসসি সনদপত্র, পাসপোর্ট/কাবিননামা বা ম্যাজিস্ট্রেট এফিডেভিট",
  },
  {
    serviceNameBn: "অন্যান্য তথ্য সংশোধন (ঠিকানা পরিবর্তন, পেশা, বৈবাহিক অবস্থা)",
    type: "অন্যান্য সংশোধন",
    baseFee: 100,
    vat15Percent: 15,
    totalFee: 115,
    deliveryTimeBn: "৭-১০ কর্মদিবস",
    requiredDocsBn: "কাবিননামা (স্বামী/স্ত্রীর নাম যুক্ত করতে), নাগরিকত্ব সনদ ও হোল্ডিং ট্যাক্স/বিদ্যুৎ বিলের কপি",
  },
  {
    serviceNameBn: "উভয় ধরনের তথ্য সংশোধন (মৌলিক তথ্য + অন্যান্য তথ্য একসাথে)",
    type: "সমন্বিত সংশোধন",
    baseFee: 300,
    vat15Percent: 45,
    totalFee: 345,
    deliveryTimeBn: "১০-১৫ কর্মদিবস",
    requiredDocsBn: "শিক্ষাগত সনদপত্র, ডিজিটাল জন্ম নিবন্ধন ও সংশ্লিষ্ট দালিলিক প্রমাণ",
  },
  {
    serviceNameBn: "হারিয়ে যাওয়া বা নষ্ট এনআইডি পুনঃউত্তোলন (সাধারণ রি-ইস্যু)",
    type: "রি-ইস্যু (সাধারণ)",
    baseFee: 300,
    vat15Percent: 45,
    totalFee: 345,
    deliveryTimeBn: "৭-১০ কর্মদিবস",
    requiredDocsBn: "অনলাইন জিডি (GD) কপি বা জিডি এন্ট্রি নম্বর",
  },
  {
    serviceNameBn: "হারিয়ে যাওয়া বা নষ্ট এনআইডি জরুরি পুনঃউত্তোলন (Urgent Re-issue)",
    type: "রি-ইস্যু (জরুরি)",
    baseFee: 500,
    vat15Percent: 75,
    totalFee: 575,
    deliveryTimeBn: "২-৩ কর্মদিবস",
    requiredDocsBn: "অনলাইন জিডি (GD) কপি ও জরুরি আবেদনের চালান",
  },
];

export const brtaFeeList: BrtaFee[] = [
  {
    categoryBn: "লার্নার ড্রাইভিং লাইসেন্স (১ ক্যাটাগরি: শুধু মোটরসাইকেল অথবা শুধু হালকা যান)",
    purposeBn: "শিক্ষানবিস ড্রাইভিং লাইসেন্স ইস্যু ও পরীক্ষার স্লট",
    feeAmount: 518,
    validityBn: "৩ মাস মেয়াদী",
    noteBn: "১৫% ভ্যাটসহ। রেজিস্টার্ড চিকিৎসকের মেডিকেল সার্টিফিকেট ও NID স্ক্যান কপি প্রয়োজন।",
  },
  {
    categoryBn: "লার্নার ড্রাইভিং লাইসেন্স (২ ক্যাটাগরি: মোটরসাইকেল + হালকা মোটরযান একসাথে)",
    purposeBn: "বাইক ও প্রাইভেট কার উভয়ের শিক্ষানবিস লাইসেন্স",
    feeAmount: 748,
    validityBn: "৩ মাস মেয়াদী",
    noteBn: "একই আবেদনে বাইক ও কার উভয়ের লিখিত ও ব্যবহারিক পরীক্ষা দেওয়া যায়।",
  },
  {
    categoryBn: "অপেশাদার স্মার্ট কার্ড ড্রাইভিং লাইসেন্স (Non-Professional Smart DL)",
    purposeBn: "লিখিত ও ফিল্ড টেস্টে উত্তীর্ণ হওয়ার পর ১০ বছরের স্মার্ট কার্ড",
    feeAmount: 5151,
    validityBn: "১০ বছর",
    noteBn: "১৫% ভ্যাট, বায়োমেট্রিক ও কার্ড প্রিন্টিংসহ। বায়োমেট্রিক দিলেই তাৎক্ষণিক ই-ড্রাইভিং লাইসেন্স ফ্রি পাওয়া যায়।",
  },
  {
    categoryBn: "পেশাদার স্মার্ট কার্ড ড্রাইভিং লাইসেন্স (Professional Smart DL)",
    purposeBn: "বাণিজ্যিক চালকদের ৫ বছর মেয়াদী স্মার্ট কার্ড লাইসেন্স",
    feeAmount: 3087,
    validityBn: "৫ বছর",
    noteBn: "সরকারি হাসপাতাল থেকে ডোপ টেস্ট রিপোর্ট থাকা বাধ্যতামূলক।",
  },
  {
    categoryBn: "ডোপ টেস্ট (Dope Test) সরকারি হাসপাতাল নির্ধারিত ফি",
    purposeBn: "নতুন ড্রাইভিং লাইসেন্স ও নবায়নের বাধ্যতামূলক মেডিকেল পরীক্ষা",
    feeAmount: 900,
    validityBn: "এককালীন",
    noteBn: "ঢাকা মেডিকেল, মিটফোর্ড, সোহরাওয়ার্দী, কুর্মিটোলা বা জেলা সদর হাসপাতালে সম্পন্ন করতে হয়।",
  },
  {
    categoryBn: "অপেশাদার ড্রাইভিং লাইসেন্স নবায়ন (Renewal Fee)",
    purposeBn: "১০ বছর মেয়াদ উত্তীর্ণ হওয়ার পর পুনঃনবায়ন",
    feeAmount: 4152,
    validityBn: "১০ বছর",
    noteBn: "মেয়াদোত্তীর্ণের পর প্রতি বছর বিলম্ব জরিমানা প্রযোজ্য হতে পারে।",
  },
  {
    categoryBn: "মোটরসাইকেল নতুন রেজিস্ট্রেশন (১০০ সিসি পর্যন্ত - ১০ বছর মেয়াদী)",
    purposeBn: "ডিজিটাল নম্বরপ্লেট (RFID), স্মার্ট কার্ড ব্লু-বুক ও ১০ বছরের ট্যাক্স টোকেন",
    feeAmount: 9384,
    validityBn: "১০ বছর",
    noteBn: "শোরুমের গেট পাস, ভ্যাট চালান, ইম্পোর্ট পেপার ও মালিকের NID প্রয়োজন।",
  },
  {
    categoryBn: "মোটরসাইকেল নতুন রেজিস্ট্রেশন (১০০ সিসির উপরে: ১২৫/১৫০/১৬৫ সিসি)",
    purposeBn: "ডিজিটাল নম্বরপ্লেট, রেট্রো-রিফ্লেক্টিভ ট্যাগ ও ১০ বছরের ট্যাক্স টোকেন",
    feeAmount: 12073,
    validityBn: "১০ বছর",
    noteBn: "এককালীন ১০ বছরের ট্যাক্স টোকেনসহ সম্পূর্ণ সরকারি ফি।",
  },
  {
    categoryBn: "প্রাইভেট কার বাৎসরিক ট্যাক্স টোকেন ও অগ্রিম আয়কর (১৫০০ সিসি পর্যন্ত)",
    purposeBn: "বার্ষিক সড়ক কর (৳৮,৫০০) + অগ্রিম আয়কর AIT (৳২৫,০০০)",
    feeAmount: 33500,
    validityBn: "১ বছর",
    noteBn: "ব্যাংক বা bsp.brta.gov.bd থেকে ঘরে বসে পরিশোধ করলে ফ্রি হোম ডেলিভারি সুবিধা।",
  },
];

export const LAND_MUTATION_FEES: LandServiceFee[] = [
  {
    id: "land-emutation",
    serviceNameBn: "অনলাইন ই-নামজারি (e-Mutation) ও জমাভাগ আবেদন",
    feeBreakdownBn: "কোর্ট ফি ৳২০ + নোটিশ জারি ফি ৳৫০ + রেকর্ড সংশোধন ফি ৳১,০০০ + খতিয়ান সরবরাহ ফি ৳১০০",
    totalFeeTk: 1170,
    timelineBn: "সর্বোচ্চ ২৮ কর্মদিবস (বীর মুক্তিযোদ্ধা ও প্রবাসীদের জন্য দ্রুত নিষ্পত্তি)",
    portalUrl: "https://mutation.land.gov.bd",
    requiredDocsBn: "জমির ক্রয় দলিল/হেবা দলিল, সর্বশেষ খতিয়ান (আরএস/বিএস), ওয়ারিশ সনদ (প্রযোজ্য ক্ষেত্রে), পাসপোর্ট সাইজ ছবি ও NID।",
  },
  {
    id: "land-khatian",
    serviceNameBn: "অনলাইন খতিয়ান (পর্চা - CS, SA, RS, BS) সার্টিফাইড কপি উত্তোলন",
    feeBreakdownBn: "সরকারি খতিয়ান ফি ৳১০০ + ডাকযোগে হোম ডেলিভারি চার্জ ৳৫০ (ঐচ্ছিক)",
    totalFeeTk: 100,
    timelineBn: "অনলাইন কপি তাৎক্ষণিক, সার্টিফাইড কপি ৭-১০ কর্মদিবস",
    portalUrl: "https://dlrms.land.gov.bd",
    requiredDocsBn: "মৌজার নাম, জেএল নম্বর, খতিয়ান নম্বর অথবা দাগ নম্বর ও আবেদনকারীর NID।",
  },
  {
    id: "land-mouza-map",
    serviceNameBn: "ডিজিটাল মৌজা ম্যাপ (নকশা) সার্টিফাইড কপি উত্তোলন",
    feeBreakdownBn: "প্রতি শিট মৌজা ম্যাপ সরকারি ফি ৳৫২০ + পোস্টাল ডেলিভারি চার্জ",
    totalFeeTk: 520,
    timelineBn: "৭ থেকে ১০ কর্মদিবস",
    portalUrl: "https://dlrms.land.gov.bd",
    requiredDocsBn: "জেলা, উপজেলা, মৌজার নাম ও শিট নম্বর।",
  },
  {
    id: "land-ldtax",
    serviceNameBn: "অনলাইন ভূমি উন্নয়ন কর (খাজনা) পরিশোধ ও দাখিলা ডাউনলোড",
    feeBreakdownBn: "অনলাইন রেজিস্ট্রেশন ফ্রি • জমির পরিমাণ ও শ্রেণি অনুযায়ী নির্ধারিত বার্ষিক খাজনা",
    totalFeeTk: 0,
    timelineBn: "পেমেন্ট করার সাথে সাথেই কিউআর কোডসহ ডিজিটাল দাখিলা প্রাপ্তি",
    portalUrl: "https://ldtax.gov.bd",
    requiredDocsBn: "এনআইডি নম্বর, সক্রিয় মোবাইল নম্বর ও খতিয়ানের তথ্য (অথবা ১৬১২২ হটলাইনে কল করে নিবন্ধন)।",
  },
];

export const BDRIS_FEE_LIST: BdrisFeeItem[] = [
  {
    id: "bdris-0-45",
    ageOrServiceBn: "জন্ম বা মৃত্যুর ৪৫ দিনের মধ্যে নিবন্ধন",
    bdFeeTk: 0,
    embassyFeeUsd: 0,
    timelineBn: "৩-৫ কর্মদিবস",
    requiredDocsBn: "হাসপাতালের ছাড়পত্র/টিকা কার্ড (EPI Card), পিতা-মাতার ডিজিটাল জন্ম সনদ ও NID এবং হোল্ডিং ট্যাক্স রসিদ।",
  },
  {
    id: "bdris-45d-5y",
    ageOrServiceBn: "জন্ম বা মৃত্যুর ৪৫ দিন পর থেকে ৫ বছর বয়স পর্যন্ত নিবন্ধন",
    bdFeeTk: 25,
    embassyFeeUsd: 1,
    timelineBn: "৫-৭ কর্মদিবস",
    requiredDocsBn: "ইপিআই টিকা কার্ড বা স্বাস্থ্যকর্মীর প্রত্যয়ন, পিতা-মাতার অনলাইন জন্ম সনদ ও NID কপি।",
  },
  {
    id: "bdris-above-5y",
    ageOrServiceBn: "জন্মের ৫ বছর পর নিবন্ধন (বিলম্বিত জন্ম নিবন্ধন)",
    bdFeeTk: 50,
    embassyFeeUsd: 1,
    timelineBn: "৭-১০ কর্মদিবস",
    requiredDocsBn: "প্রাথমিক/জেএসসি/এসএসসি সনদ অথবা এমবিবিএস ডাক্তার কর্তৃক বয়স প্রত্যয়ন এবং স্থায়ী ঠিকানার খাজনা/কর রসিদ।",
  },
  {
    id: "bdris-dob-corr",
    ageOrServiceBn: "জন্মতারিখ সংশোধন আবেদন ফি",
    bdFeeTk: 100,
    embassyFeeUsd: 2,
    timelineBn: "৭-১৫ কর্মদিবস",
    requiredDocsBn: "এসএসসি/সমমান সনদপত্র বা ইপিআই কার্ড এবং ডিজিটাল জন্ম সনদের কপি।",
  },
  {
    id: "bdris-info-corr",
    ageOrServiceBn: "নিজের নাম, পিতা-মাতার নাম বা ঠিকানা সংশোধন ও বাংলা-ইংরেজি দ্বৈত কপি",
    bdFeeTk: 50,
    embassyFeeUsd: 1,
    timelineBn: "৫-১০ কর্মদিবস",
    requiredDocsBn: "পিতা-মাতার NID ও অনলাইন জন্ম সনদ এবং শিক্ষাগত সনদপত্র।",
  },
];

export const PUBLIC_DEMANDED_GOVT_SERVICES: PublicDemandedServiceItem[] = [
  {
    id: "etin-return",
    categoryBn: "আয়কর ও রাজস্ব",
    titleBn: "১২ ডিজিট ই-টিন (e-TIN) ও অনলাইন জিরো/আয়কর রিটার্ন (PSR)",
    authorityBn: "জাতীয় রাজস্ব বোর্ড (NBR)",
    govtFeeBn: "১০০% ফ্রি (ই-টিন ও অনলাইন রিটার্ন দাখিলে কোনো সরকারি ফি নেই)",
    processingTimeBn: "তাৎক্ষণিক (৫ মিনিটে সনদ ও PSR ডাউনলোড)",
    portalName: "etaxnbr.gov.bd",
    portalUrl: "https://etaxnbr.gov.bd",
    helpline: "333 / 09611777111",
    stepsBn: [
      "incomeTax.gov.bd বা etaxnbr.gov.bd পোর্টালে গিয়ে নিজের NID ও বায়োমেট্রিক সিম নম্বর দিয়ে রেজিস্ট্রেশন করুন।",
      "তাৎক্ষণিক ১২ ডিজিটের ই-টিন (e-TIN) সার্টিফিকেট ডাউনলোড করুন।",
      "ব্যাংক লোন, ক্রেডিট কার্ড, গাড়ি রেজিস্ট্রেশন, ট্রেড লাইসেন্স ও জমি রেজিস্ট্রেশনসহ ৪৩টি সরকারি-বেসরকারি কাজে এখন রিটার্ন জমার স্লিপ (PSR - Proof of Submission of Return) বাধ্যতামূলক।",
      "করযোগ্য আয় না থাকলেও অনলাইনে ৫ মিনিটে 'জিরো রিটার্ন' দাখিল করে সাথে সাথে PSR একনলেজমেন্ট স্লিপ ডাউনলোড করা যায়।",
    ],
    requiredDocsBn: ["জাতীয় পরিচয়পত্র (NID)", "নিজের নামে নিবন্ধিত মোবাইল সিম", "ব্যাংক স্টেটমেন্ট বা বেতন সনদ (আয় থাকলে)"],
  },
  {
    id: "trade-warish",
    categoryBn: "স্থানীয় সরকার ও ব্যবসা",
    titleBn: "ই-ট্রেড লাইসেন্স, নাগরিকত্ব সনদ ও ওয়ারিশ সনদ (Succession Certificate)",
    authorityBn: "সিটি কর্পোরেশন, পৌরসভা ও ইউনিয়ন ডিজিটাল সেন্টার (UDC)",
    govtFeeBn: "নাগরিক/চারিত্রিক সনদ: ফ্রি-৳৫০ • ওয়ারিশ সনদ: ৳১০০-৳৫০০ • ট্রেড লাইসেন্স: ব্যবসার ধরন অনুযায়ী",
    processingTimeBn: "নাগরিক সনদ: ১-২ দিন • ট্রেড লাইসেন্স ও ওয়ারিশ সনদ: ৩-৭ কর্মদিবস",
    portalName: "mygov.bd / প্রত্যয়ন পোর্টাল",
    portalUrl: "https://www.mygov.bd",
    helpline: "333",
    stepsBn: [
      "mygov.bd বা prottoyon.gov.bd কিংবা সংশ্লিষ্ট সিটি কর্পোরেশন (DNCC/DSCC) পোর্টালে NID দিয়ে লগইন করুন।",
      "ই-ট্রেড লাইসেন্সের জন্য প্রতিষ্ঠানের নাম, ব্যবসার ধরন, দোকান/অফিস ভাড়ার চুক্তিপত্র ও হোল্ডিং ট্যাক্স রসিদ আপলোড করুন।",
      "ওয়ারিশ সনদের জন্য মৃত ব্যক্তির মৃত্যু নিবন্ধন সনদ এবং সকল ওয়ারিশদের NID/জন্ম সনদের তালিকা দিয়ে আবেদন করুন।",
      "অনলাইনে ফি পরিশোধের পর ওয়ার্ড কাউন্সিলর বা ইউপি চেয়ারম্যানের ডিজিটাল স্বাক্ষর ও কিউআর কোডসহ সনদ ডাউনলোড করুন।",
    ],
    requiredDocsBn: ["আবেদনকারীর NID ও ছবি", "হোল্ডিং ট্যাক্স/চৌকিদারি ট্যাক্স রসিদ", "দোকান ভাড়ার চুক্তিপত্র (ট্রেড লাইসেন্সের ক্ষেত্রে)", "মৃত্যু সনদ (ওয়ারিশ সনদের ক্ষেত্রে)"],
  },
  {
    id: "apostille-bmet",
    categoryBn: "প্রবাসী, ভিসা ও উচ্চশিক্ষা",
    titleBn: "অনলাইন ই-অ্যাপোস্টিল (e-Apostille) সনদ সত্যায়ন ও প্রবাসী বিএমইটি (BMET) কার্ড",
    authorityBn: "পররাষ্ট্র মন্ত্রণালয় (MoFA) ও জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (BMET)",
    govtFeeBn: "ই-অ্যাপোস্টিল সরকারি ফি: প্রতি সনদ ৳৫০০ • বিএমইটি রেজিস্ট্রেশন ও স্মার্ট কার্ড: নির্ধারিত সরকারি ফি",
    processingTimeBn: "৩ থেকে ৭ কর্মদিবস (কিউআর কোডসহ আন্তর্জাতিক ভেরিফাইড সনদ)",
    portalName: "mygov.bd / amiprobashi.com",
    portalUrl: "https://www.mygov.bd",
    helpline: "16135 (প্রবাসী কল্যাণ)",
    stepsBn: [
      "বিদেশে উচ্চশিক্ষা, ওয়ার্ক ভিসা বা ফ্যামিলি ভিসার জন্য শিক্ষাগত সনদ, জন্ম সনদ, নিকাহনামা বা পুলিশ ক্লিয়ারেন্স এখন ঘরে বসেই 'ই-অ্যাপোস্টিল' (e-Apostille) করা যায়।",
      "mygov.bd পোর্টালে গিয়ে সংশ্লিষ্ট বোর্ড/মন্ত্রণালয় ও পররাষ্ট্র মন্ত্রণালয়ের যৌথ ভেরিফিকেশনের জন্য সনদ আপলোড করুন; অ্যাপোস্টিল হলে দূতাবাসে আলাদা সত্যায়ন লাগে না।",
      "বিদেশে কর্মসংস্থানের জন্য 'আমি প্রবাসী' (Ami Probashi) অ্যাপে পাসপোর্ট দিয়ে BMET ডাটাবেজ রেজিস্ট্রেশন, পিডিও (PDO) ট্রেনিং স্লট ও ডিজিটাল ইমিগ্রেশন ক্লিয়ারেন্স স্মার্ট কার্ড সংগ্রহ করুন।",
    ],
    requiredDocsBn: ["মূল পাসপোর্ট ও NID", "মূল শিক্ষাগত সনদ ও মার্কশিট / নিকাহনামা", "ভিসা বা অফার লেটার (প্রবাসীদের ক্ষেত্রে)"],
  },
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
      ruleBn: "প্যাকেটের গায়ে লেখা সর্বোচ্চ খুচরা মূল্যের (MRP) চেয়ে ১ টাকাও বেশি চাইলে তা শাস্তিযোগ্য অপরাধ।",
    },
    {
      titleBn: "অভিযোগকারী পান জরিমানার ২৫%",
      ruleBn: "ভোক্তা অধিকার আইনে অভিযুক্ত প্রতিষ্ঠানকে যে জরিমানা করা হবে, তার ২৫% ক্যাশ টাকা সাথে সাথে অভিযোগকারী ব্যক্তি পুরস্কার হিসেবে পাবেন।",
    },
    {
      titleBn: "৩০ দিনের মধ্যে অভিযোগের সময়সীমা",
      ruleBn: "পণ্য বা সেবা কেনার ৩০ কার্যদিবসের মধ্যে ক্রয়ের পাকা রসিদ/ক্যাশ মেমো ও ছবিসহ প্রমাণসহ অভিযোগ দাখিল করতে হবে।",
    },
    {
      titleBn: "ওজনে বা মাপে কম দেওয়া এবং মেয়াদোত্তীর্ণ পণ্য",
      ruleBn: "মেয়াদোত্তীর্ণ খাদ্য, ওষুধ বা পণ্যে জালিয়াতি পেলে সরাসরি হটলাইন ১৬১২১-এ কল করে ঘটনাস্থলেই নির্বাহী ম্যাজিস্ট্রেট তলব করা যায়।",
    },
  ],
};
