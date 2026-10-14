// lib/nationalHospitalsData.ts - Directory of Specialized National Public Hospitals in Bangladesh
export interface PublicHospital {
  id: string;
  name: string;
  nameBn: string;
  shortCode: string;
  specialtyBn: string;
  locationBn: string;
  districtBn: string;
  opdTicketHoursBn: string;
  opdTicketFee: number;
  emergencyOpenBn: string;
  emergencyPhone: string;
  generalHotline: string;
  bloodBankPhone?: string;
  keyServicesBn: string[];
  directionsBn: string;
}

export const nationalSpecializedHospitals: PublicHospital[] = [
  {
    id: "dmch",
    name: "Dhaka Medical College & Hospital",
    nameBn: "ঢাকা মেডিকেল কলেজ হাসপাতাল (ঢামেক)",
    shortCode: "DMCH",
    specialtyBn: "দেশের সর্ববৃহৎ টারশিয়ারি ও সাধারণ রেফারেল হাসপাতাল",
    locationBn: "বকশীবাজার, ঢাকা-১০০০ (ঢাকা বিশ্ববিদ্যালয়ের পাশে)",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ২:০০ PM (শনিবার থেকে বৃহস্পতিবার)",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা সার্বক্ষণিক খোলা (জরুরি ও ট্রমা সেন্টার)",
    emergencyPhone: "02-55165088",
    generalHotline: "02-55165001",
    bloodBankPhone: "02-55165088 (এক্সটেনশন ২১০)",
    keyServicesBn: [
      "২৪ ঘণ্টা ইমার্জেন্সি ও ট্রমা কেয়ার ইউনিট",
      "নিবিড় পরিচর্যা কেন্দ্র (ICU, CCU, NICU, PICU)",
      "স্বল্পমূল্যে সিটি স্ক্যান, এমআরআই ও ল্যাবরেটরি পরীক্ষা",
      "সরকারি ব্লাড ব্যাংক ও ফ্রি ওষুধ বিতরণ কাউন্টার"
    ],
    directionsBn: "গুলিস্তান বা দোয়েল চত্বর থেকে রিকশায় ৫ মিনিট। শাহবাগ থেকে কার্জন হল হয়ে পৌঁছানো যায়।"
  },
  {
    id: "bsmmu",
    name: "Bangabandhu Sheikh Mujib Medical University",
    nameBn: "বঙ্গবন্ধু শেখ মুজিব মেডিক্যাল বিশ্ববিদ্যালয় (পিজি হাসপাতাল)",
    shortCode: "BSMMU",
    specialtyBn: "দেশের প্রধান স্নাতকোত্তর চিকিৎসা গবেষণা ও বিশেষায়িত সুপার-স্পেশালিটি হাসপাতাল",
    locationBn: "শাহবাগ মোড়, ঢাকা-১০০০",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ২:৩০ PM (শুক্রবার ব্যতীত)",
    opdTicketFee: 30,
    emergencyOpenBn: "জরুরি বিভাগ সার্বক্ষণিক ২৪ ঘণ্টা চালু",
    emergencyPhone: "02-9661051",
    generalHotline: "02-9661063",
    bloodBankPhone: "02-9661051 (রক্ত সঞ্চালন বিভাগ)",
    keyServicesBn: [
      "অনলাইন অ্যাপয়েন্টমেন্ট ও ডিজিটাল টিকিট সুবিধা",
      "ক্যাবিনেট ক্লাস সুপার-স্পেশালিটি কেবিন ও আধুনিক ওটি",
      "উন্নত নিউরোলজি, রিউমাটোলজি ও অনকোলজি বিভাগ",
      "বিশেষায়িত সুপার স্পেশালাইজড হাসপাতাল উইং"
    ],
    directionsBn: "মেট্রোরেলের 'শাহবাগ' স্টেশন সংলগ্ন। ঢাকা শহরের যেকোনো স্থান থেকে সরাসরি বাস ও মেট্রো।"
  },
  {
    id: "nicvd",
    name: "National Institute of Cardiovascular Diseases",
    nameBn: "জাতীয় হৃদরোগ ইনস্টিটিউট ও হাসপাতাল",
    shortCode: "NICVD",
    specialtyBn: "হৃদরোগ, হার্ট অ্যাটাক ও কার্ডিয়াক সার্জারির প্রধান জাতীয় কেন্দ্র",
    locationBn: "শেরেবাংলা নগর, শহীদ সোহরাওয়ার্দী হাসপাতালের বিপরীতে, ঢাকা-১২০৭",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ১:৩০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা ডেডিকেটেড কার্ডিয়াক ইমার্জেন্সি ও ইসিজি",
    emergencyPhone: "02-9122560",
    generalHotline: "02-9122561",
    bloodBankPhone: "02-9122562",
    keyServicesBn: [
      "তাৎক্ষণিক হার্ট অ্যাটাক প্রাইমারি এনজিওপ্লাস্টি (Cath Lab)",
      "নামমাত্র সরকারি খরচে করোনারি স্টেন্টিং (রিং পরানো)",
      "ওপেন হার্ট বাইপাস সার্জারি ও পেসমেকার স্থাপন",
      "২৪ ঘণ্টা কার্ডিয়াক আইসিইউ ও সিসিইউ"
    ],
    directionsBn: "আগারগাঁও বিজ্ঞান জাদুঘরের কাছাকাছি। মিরপুর রোড অথবা রোকেয়া সরণি দিয়ে সহজেই যাওয়া যায়।"
  },
  {
    id: "nitor",
    name: "National Institute of Traumatology & Orthopaedic Rehabilitation",
    nameBn: "জাতীয় অর্থোপেডিক হাসপাতাল ও পুনর্বাসন প্রতিষ্ঠান (পঙ্গু হাসপাতাল)",
    shortCode: "NITOR",
    specialtyBn: "হাড়ভাঙ্গা, ট্রমা ও অর্থোপেডিক শল্যচিকিৎসা",
    locationBn: "শ্যামলী, মিরপুর রোড, ঢাকা-১২০৭",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ১:৩০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা ট্রমা ও রোড অ্যাক্সিডেন্ট জরুরি সেবা",
    emergencyPhone: "02-9114075",
    generalHotline: "02-9112150",
    keyServicesBn: [
      "রোড অ্যাক্সিডেন্টে ফ্র্যাকচার ও পলিট্রমা ইমার্জেন্সি অপারেশন",
      "হিপ ও নি রিপ্লেসমেন্ট (কৃত্রিম সন্ধি প্রতিস্থাপন)",
      "ফিজিওথেরাপি ও অত্যাধুনিক কৃত্রিম অঙ্গ সংযোজন",
      "প্লাস্টার রুম ও অর্থোপেডিক ড্র্রেসিং ইউনিট"
    ],
    directionsBn: "শ্যামলী মোড় থেকে ১০০ গজ উত্তরে মিরপুর রোডের পশ্চিম পাশে।"
  },
  {
    id: "shnibps",
    name: "Sheikh Hasina National Institute of Burn and Plastic Surgery",
    nameBn: "শেখ হাসিনা জাতীয় বার্ন ও প্লাস্টিক সার্জারি ইনস্টিটিউট",
    shortCode: "SHNIBPS",
    specialtyBn: "বিশ্বের বৃহত্তম ডেডিকেটেড বার্ন ও পুনর্গঠনমূলক প্লাস্টিক সার্জারি হাসপাতাল",
    locationBn: "চাঁনখারপুল, নিমতলী মোড়, ঢাকা-১০০০",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ২:০০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা সার্বক্ষণিক পোড়া ও বার্ন ইমার্জেন্সি",
    emergencyPhone: "02-223380004",
    generalHotline: "02-223380001",
    bloodBankPhone: "02-223380005",
    keyServicesBn: [
      "অগ্নিদগ্ধ ও অ্যাসিড আক্রান্ত রোগীদের ৫০০ শয্যার বিশেষায়িত চিকিৎসা",
      "৫০ শয্যার অত্যাধুনিক আইসিইউ ও এইচডিইউ সুবিধা",
      "স্কিন ব্যাংক ও প্লাস্টিক রিকনস্ট্রাকশন সার্জারি",
      "পোড়া ক্ষতের উন্নত জীবাণুমুক্ত ড্রেসিং ও ফিজিওথেরাপি"
    ],
    directionsBn: "ঢাকা মেডিকেলের পুরাতন ভবনের ঠিক পাশেই চাঁনখারপুল মোড়ে অবস্থিত।"
  },
  {
    id: "nikdu",
    name: "National Institute of Kidney Diseases and Urology",
    nameBn: "জাতীয় কিডনি ডিজিজেস অ্যান্ড ইউরোলজি ইনস্টিটিউট",
    shortCode: "NIKDU",
    specialtyBn: "কিডনি রোগ, ডায়ালাইসিস ও মূত্রনালী শল্যচিকিৎসা",
    locationBn: "শেরেবাংলা নগর, ঢাকা-১২০৭",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ১:৩০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা কিডনি ও ডায়ালাইসিস জরুরি সেবা",
    emergencyPhone: "02-9136565",
    generalHotline: "02-9136566",
    keyServicesBn: [
      "স্বল্পমূল্যে সরকারি হেমোডায়ালাইসিস সেন্টার",
      "কিডনি প্রতিস্থাপন ও ইউরোলজিক্যাল লেজার সার্জারি",
      "প্রোস্টেট ও মূত্রথলির উন্নত অপারেশন",
      "কিডনি রোগ প্রতিরোধ ও নেফ্রোলজি বিশেষজ্ঞ পরামর্শ"
    ],
    directionsBn: "শ্যামলী শিশু মেলার পূর্ব দিকে শেরেবাংলা নগর মেডিকেল জোনে।"
  },
  {
    id: "nio",
    name: "National Institute of Ophthalmology & Hospital",
    nameBn: "জাতীয় চক্ষু বিজ্ঞান ইনস্টিটিউট ও হাসপাতাল",
    shortCode: "NIO",
    specialtyBn: "চক্ষুরোগের সর্বাধুনিক বিশেষায়িত জাতীয় প্রতিষ্ঠান",
    locationBn: "আগারগাঁও, শেরেবাংলা নগর, ঢাকা-১২০৭",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ১:০০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "চোখে আঘাত ও ইমার্জেন্সি ২৪ ঘণ্টা",
    emergencyPhone: "02-9119315",
    generalHotline: "02-9118335",
    keyServicesBn: [
      "ফ্যাকো সার্জারি (ছানি অপারেশন) ও লেন্স সংযোজন",
      "রেটিনা, গ্লুকোমা ও কর্ণিয়া প্রতিস্থাপন উইং",
      "শিশু চক্ষু বিভাগ ও রেটিনোপ্যাথি স্ক্রিনিং",
      "চোখের ফ্রি প্রেসক্রিপশন ও রিফ্র্যাকশন টেস্ট"
    ],
    directionsBn: "মেট্রোরেল আগারগাঁও স্টেশন থেকে রিকশায় ৫ মিনিট, নির্বাচন কমিশন ভবনের বিপরীতে।"
  },
  {
    id: "kurmitola",
    name: "Kurmitola General Hospital",
    nameBn: "কুর্মিটোলা জেনারেল হাসপাতাল",
    shortCode: "KGH",
    specialtyBn: "উত্তর ঢাকার প্রধান ৫০০ শয্যার সরকারি টারশিয়ারি হাসপাতাল",
    locationBn: "বিমানবন্দর সড়ক, খিলক্ষেত-কুর্মিটোলা, ঢাকা-১২২৯",
    districtBn: "ঢাকা",
    opdTicketHoursBn: "সকাল ৮:০০ AM - দুপুর ২:০০ PM",
    opdTicketFee: 10,
    emergencyOpenBn: "২৪ ঘণ্টা জরুরি বিভাগ ও ট্রমা কেয়ার",
    emergencyPhone: "02-8711122",
    generalHotline: "02-55062388",
    keyServicesBn: [
      "উত্তরা ও গুলশান-বনানী অঞ্চলের দ্রুততম সরকারি স্বাস্থ্যসেবা",
      "আইসিইউ, সিসিইউ ও ডায়ালাইসিস ইউনিট",
      "প্রসূতি ও শিশু স্বাস্থ্যসেবা উইং",
      "আধুনিক রেডিওলজি ও প্যাথলজি ল্যাব"
    ],
    directionsBn: "কুর্মিটোলা গলফ ক্লাবের বিপরীতে ঢাকা-ময়মনসিংহ হাইওয়ের পূর্ব পাশে।"
  }
];
