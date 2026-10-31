// lib/brtaGuideData.ts - Authentic Data for BRTA Driving License, Fees & Traffic Signs
export interface BrtaFeeItem {
  id: string;
  categoryBn: string;
  serviceNameBn: string;
  govtFeeBn: string;
  validityBn: string;
  descBn: string;
}

export const BRTA_LICENSE_STEPS = [
  {
    stepNo: 1,
    titleBn: "বিএসপি (BSP) পোর্টালে রেজিস্ট্রেশন",
    descBn: "bsp.brta.gov.bd ওয়েবসাইটে গিয়ে নিজের NID নম্বর ও সক্রিয় মোবাইল দিয়ে বিআরটিএ সার্ভিস পোর্টাল অ্যাকাউন্ট খুলুন।",
  },
  {
    stepNo: 2,
    titleBn: "অনলাইনে লার্নার লাইসেন্স আবেদন",
    descBn: "রেজিস্টার্ড ডাক্তারের মেডিকেল সার্টিফিকেট (ফর্ম 'গ'), NID ও ছবি আপলোড করে অপেশাদার ১ ক্যাটাগরি (৳৫১৮) বা ২ ক্যাটাগরি বাইক+কার (৳৭৪৮) ফি অনলাইনে পরিশোধ করুন। সাথে সাথে পরীক্ষার তারিখসহ লার্নার কার্ড প্রিন্ট পাওয়া যাবে।",
  },
  {
    stepNo: 3,
    titleBn: "লিখিত, মৌখিক ও প্র্যাকটিক্যাল পরীক্ষা",
    descBn: "নির্ধারিত তারিখে বিআরটিএ সার্কেল অফিসে উপস্থিত হয়ে ট্রাফিক সাইনের লিখিত পরীক্ষা, মৌখিক পরীক্ষা এবং মাঠে ব্যবহারিক (জিগজ্যাগ, র‍্যাম্প ও পার্কিং) পরীক্ষায় অংশ নিন।",
  },
  {
    stepNo: 4,
    titleBn: "স্মার্ট কার্ড ফি ও বায়োমেট্রিক প্রদান",
    descBn: "পরীক্ষায় উত্তীর্ণ হলে স্মার্ট কার্ড ড্রাইভিং লাইসেন্স ফি (অপেশাদার ৳৫,১৫১ / পেশাদার ৳৩,০৮৭) ব্যাংকে জমা দিয়ে আঙুলের ছাপ, চোখের আইরিশ ও ডিজিটাল স্বাক্ষর প্রদান করুন।",
  },
  {
    stepNo: 5,
    titleBn: "ই-ড্রাইভিং লাইসেন্স ও স্মার্ট কার্ড গ্রহণ",
    descBn: "বায়োমেট্রিক শেষে তাৎক্ষণিক কিউআর কোডসহ 'ই-ড্রাইভিং লাইসেন্স' ডাউনলোড করা যায়, যা দিয়ে দেশে বৈধভাবে গাড়ি চালানো যায়। স্মার্ট কার্ড প্রিন্ট হলে এসএমএস-এ সার্কেল অফিস থেকে সংগ্রহ করুন।",
  },
];

export const BRTA_FEES_DATA: BrtaFeeItem[] = [
  {
    id: "dl-non-pro",
    categoryBn: "ড্রাইভিং লাইসেন্স",
    serviceNameBn: "অপেশাদার স্মার্ট কার্ড ড্রাইভিং লাইসেন্স (কার/বাইক)",
    govtFeeBn: "৳৫,১৫১ (ভ্যাটসহ)",
    validityBn: "১০ বছর",
    descBn: "১০ বছর মেয়াদি ডিজিটাল স্মার্ট কার্ড লাইসেন্স ও ই-লাইসেন্স।",
  },
  {
    id: "dl-pro",
    categoryBn: "ড্রাইভিং লাইসেন্স",
    serviceNameBn: "পেশাদার স্মার্ট কার্ড ড্রাইভিং লাইসেন্স",
    govtFeeBn: "৳৩,০৮৭ (ভ্যাটসহ)",
    validityBn: "৫ বছর",
    descBn: "পেশাদার ড্রাইভারদের জন্য ৫ বছর মেয়াদি লাইসেন্স।",
  },
  {
    id: "learner-1",
    categoryBn: "লার্নার পারমিট",
    serviceNameBn: "লার্নার ড্রাইভিং লাইসেন্স (১টি ক্যাটাগরি: শুধু বাইক বা কার)",
    govtFeeBn: "৳৫১৮",
    validityBn: "৩ মাস",
    descBn: "ড্রাইভিং শেখা ও পরীক্ষায় বসার সরকারি অনুমতিপত্র।",
  },
  {
    id: "learner-2",
    categoryBn: "লার্নার পারমিট",
    serviceNameBn: "লার্নার ড্রাইভিং লাইসেন্স (২টি ক্যাটাগরি: বাইক + কার)",
    govtFeeBn: "৳৭৪৮",
    validityBn: "৩ মাস",
    descBn: "একসাথে মোটরসাইকেল ও হালকা মোটরযানের লার্নার পারমিট।",
  },
  {
    id: "bike-reg-100",
    categoryBn: "মোটরযান রেজিস্ট্রেশন",
    serviceNameBn: "মোটরসাইকেল রেজিস্ট্রেশন (১০০ সিসি পর্যন্ত)",
    govtFeeBn: "৳৯,৩৮৪",
    validityBn: "১০ বছর",
    descBn: "রেজিস্ট্রেশন ফি, ট্যাক্স টোকেন ও ডিজিটাল রেট্রো-রিফ্লেক্টিভ নম্বরপ্লেট।",
  },
  {
    id: "bike-reg-above-100",
    categoryBn: "মোটরযান রেজিস্ট্রেশন",
    serviceNameBn: "মোটরসাইকেল রেজিস্ট্রেশন (১০০ সিসির উপরে - ১৫০/১৬৫ সিসি)",
    govtFeeBn: "৳১২,০৭৩",
    validityBn: "১০ বছর",
    descBn: "১০ বছরের ট্যাক্স টোকেন, ফিটনেস ও আরএফআইডি ডিজিটাল নম্বরপ্লেট।",
  },
  {
    id: "car-tax-1500",
    categoryBn: "ট্যাক্স টোকেন",
    serviceNameBn: "প্রাইভেট কার বাৎসরিক ট্যাক্স টোকেন (১৫০০ সিসি পর্যন্ত)",
    govtFeeBn: "৳৮,৫০০ + AIT ৳২৫,০০০",
    validityBn: "১ বছর",
    descBn: "বাৎসরিক ট্যাক্স টোকেন নবায়ন ও সরকারি অগ্রিম আয়কর (AIT)।",
  },
];

export const TRAFFIC_SIGNS_GUIDE = [
  {
    id: "sign-stop",
    category: "mandatory",
    symbol: "🛑",
    titleBn: "থামুন (STOP)",
    ruleBn: "লাল অষ্টভুজ সাইন। গাড়ি সম্পূর্ণ থামিয়ে উভয় পাশের রাস্তা নিরাপদ দেখে অগ্রসর হতে হবে।",
  },
  {
    id: "sign-give-way",
    category: "mandatory",
    symbol: "🔻",
    titleBn: "পথ দিন (Give Way)",
    ruleBn: "উল্টো লাল ত্রিভুজ সাইন। প্রধান সড়কের যানবাহনকে অগ্রাধিকার দিয়ে গতি কমাতে হবে।",
  },
  {
    id: "sign-no-entry",
    category: "mandatory",
    symbol: "⛔",
    titleBn: "প্রবেশ নিষেধ (No Entry)",
    ruleBn: "যেকোনো যানবাহনের জন্য উক্ত রাস্তায় বা লেনে প্রবেশ সম্পূর্ণ বেআইনি।",
  },
  {
    id: "sign-speed-limit",
    category: "mandatory",
    symbol: "🚏",
    titleBn: "সর্বোচ্চ গতিসীমা (Speed Limit)",
    ruleBn: "লাল বৃত্তের মধ্যে সংখ্যা (যেমন ৫০ বা ৬০)। উক্ত গতির চেয়ে বেশি জোরে চালানো দণ্ডনীয়।",
  },
  {
    id: "sign-zebra-cross",
    category: "warning",
    symbol: "🚶",
    titleBn: "পথচারী পারাপার (Zebra Crossing)",
    ruleBn: "সামনে পথচারী পারাপার রয়েছে। পথচারী পার হওয়ার সময় গাড়ি থামিয়ে অগ্রাধিকার দিতে হবে।",
  },
  {
    id: "sign-speed-breaker",
    category: "warning",
    symbol: "⚠️",
    titleBn: "সামনে গতিরোধক (Speed Breaker)",
    ruleBn: "হলুদ/লাল সতর্কতামূলক ত্রিভুজ। গাড়ির গতি কমিয়ে সাবধানে ব্রেকার পার হতে হবে।",
  },
  {
    id: "sign-hospital",
    category: "informatory",
    symbol: "🏥",
    titleBn: "হাসপাতাল জোন (Hospital Ahead)",
    ruleBn: "সামনে হাসপাতাল রয়েছে। হর্ন বাজানো কঠোরভাবে নিষেধ (সাইলেন্ট জোন)।",
  },
  {
    id: "sign-u-turn",
    category: "mandatory",
    symbol: "🔄",
    titleBn: "ইউ-টার্ন নিষেধ (No U-Turn)",
    ruleBn: "যানজট ও দুর্ঘটনা রোধে নির্ধারিত পয়েন্ট ব্যতীত উল্টো দিকে গাড়ি ঘোরানো নিষেধ।",
  },
];
