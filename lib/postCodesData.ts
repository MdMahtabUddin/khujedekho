// lib/postCodesData.ts - Authentic Bangladesh Postal Codes & District Directory Guide
export interface PostCodeItem {
  id: string;
  divisionBn: string;
  districtBn: string;
  upazilaOrThanaBn: string;
  postOfficeBn: string;
  postCode: string;
  isHeadOffice?: boolean;
}

export interface DistrictSummary {
  districtBn: string;
  divisionBn: string;
  headPostCode: string;
  headPostOfficeBn: string;
  totalOfficesCount?: number;
}

export const BANGLADESH_DIVISIONS = [
  "ঢাকা",
  "চট্টগ্রাম",
  "রাজশাহী",
  "খুলনা",
  "বরিশাল",
  "সিলেট",
  "রংপুর",
  "ময়মনসিংহ",
];

// All 64 Districts Summary
export const ALL_64_DISTRICTS: DistrictSummary[] = [
  // ঢাকা বিভাগ (১৩)
  { districtBn: "ঢাকা", divisionBn: "ঢাকা", headPostCode: "1000", headPostOfficeBn: "ঢাকা জিপিও (মতিঝিল)" },
  { districtBn: "গাজীপুর", divisionBn: "ঢাকা", headPostCode: "1700", headPostOfficeBn: "গাজীপুর প্রধান ডাকঘর (জয়দেবপুর)" },
  { districtBn: "নারায়ণগঞ্জ", divisionBn: "ঢাকা", headPostCode: "1400", headPostOfficeBn: "নারায়ণগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "টাঙ্গাইল", divisionBn: "ঢাকা", headPostCode: "1900", headPostOfficeBn: "টাঙ্গাইল প্রধান ডাকঘর" },
  { districtBn: "নরসিংদী", divisionBn: "ঢাকা", headPostCode: "1600", headPostOfficeBn: "নরসিংদী প্রধান ডাকঘর" },
  { districtBn: "মানিকগঞ্জ", divisionBn: "ঢাকা", headPostCode: "1800", headPostOfficeBn: "মানিকগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "মুন্সিগঞ্জ", divisionBn: "ঢাকা", headPostCode: "1500", headPostOfficeBn: "মুন্সিগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "ফরিদপুর", divisionBn: "ঢাকা", headPostCode: "7800", headPostOfficeBn: "ফরিদপুর প্রধান ডাকঘর" },
  { districtBn: "মাদারীপুর", divisionBn: "ঢাকা", headPostCode: "7900", headPostOfficeBn: "মাদারীপুর প্রধান ডাকঘর" },
  { districtBn: "গোপালগঞ্জ", divisionBn: "ঢাকা", headPostCode: "8100", headPostOfficeBn: "গোপালগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "রাজবাড়ী", divisionBn: "ঢাকা", headPostCode: "7700", headPostOfficeBn: "রাজবাড়ী প্রধান ডাকঘর" },
  { districtBn: "শরীয়তপুর", divisionBn: "ঢাকা", headPostCode: "8000", headPostOfficeBn: "শরীয়তপুর প্রধান ডাকঘর" },
  { districtBn: "কিশোরগঞ্জ", divisionBn: "ঢাকা", headPostCode: "2300", headPostOfficeBn: "কিশোরগঞ্জ প্রধান ডাকঘর" },

  // চট্টগ্রাম বিভাগ (১১)
  { districtBn: "চট্টগ্রাম", divisionBn: "চট্টগ্রাম", headPostCode: "4000", headPostOfficeBn: "চট্টগ্রাম জিপিও (কোতোয়ালি)" },
  { districtBn: "কক্সবাজার", divisionBn: "চট্টগ্রাম", headPostCode: "4700", headPostOfficeBn: "কক্সবাজার প্রধান ডাকঘর (ঝাউতলা)" },
  { districtBn: "কুমিল্লা", divisionBn: "চট্টগ্রাম", headPostCode: "3500", headPostOfficeBn: "কুমিল্লা প্রধান ডাকঘর (কান্দিরপাড়)" },
  { districtBn: "ফেনী", divisionBn: "চট্টগ্রাম", headPostCode: "3900", headPostOfficeBn: "ফেনী প্রধান ডাকঘর" },
  { districtBn: "নোয়াখালী", divisionBn: "চট্টগ্রাম", headPostCode: "3800", headPostOfficeBn: "নোয়াখালী প্রধান ডাকঘর (মাইজদী কোর্ট)" },
  { districtBn: "চাঁদপুর", divisionBn: "চট্টগ্রাম", headPostCode: "3600", headPostOfficeBn: "চাঁদপুর প্রধান ডাকঘর" },
  { districtBn: "ব্রাহ্মণবাড়িয়া", divisionBn: "চট্টগ্রাম", headPostCode: "3400", headPostOfficeBn: "ব্রাহ্মণবাড়িয়া প্রধান ডাকঘর" },
  { districtBn: "লক্ষ্মীপুর", divisionBn: "চট্টগ্রাম", headPostCode: "3700", headPostOfficeBn: "লক্ষ্মীপুর প্রধান ডাকঘর" },
  { districtBn: "রাঙ্গামাটি", divisionBn: "চট্টগ্রাম", headPostCode: "4500", headPostOfficeBn: "রাঙ্গামাটি প্রধান ডাকঘর" },
  { districtBn: "খাগড়াছড়ি", divisionBn: "চট্টগ্রাম", headPostCode: "4400", headPostOfficeBn: "খাগড়াছড়ি প্রধান ডাকঘর" },
  { districtBn: "বান্দরবান", divisionBn: "চট্টগ্রাম", headPostCode: "4600", headPostOfficeBn: "বান্দরবান প্রধান ডাকঘর" },

  // রাজশাহী বিভাগ (৮)
  { districtBn: "রাজশাহী", divisionBn: "রাজশাহী", headPostCode: "6000", headPostOfficeBn: "রাজশাহী প্রধান ডাকঘর (সাহেববাজার)" },
  { districtBn: "বগুড়া", divisionBn: "রাজশাহী", headPostCode: "5800", headPostOfficeBn: "বগুড়া প্রধান ডাকঘর (সাতমাথা)" },
  { districtBn: "পাবনা", divisionBn: "রাজশাহী", headPostCode: "6600", headPostOfficeBn: "পাবনা প্রধান ডাকঘর" },
  { districtBn: "সিরাজগঞ্জ", divisionBn: "রাজশাহী", headPostCode: "6700", headPostOfficeBn: "সিরাজগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "নাটোর", divisionBn: "রাজশাহী", headPostCode: "6400", headPostOfficeBn: "নাটোর প্রধান ডাকঘর" },
  { districtBn: "নওগাঁ", divisionBn: "রাজশাহী", headPostCode: "6500", headPostOfficeBn: "নওগাঁ প্রধান ডাকঘর" },
  { districtBn: "চাঁপাইনবাবগঞ্জ", divisionBn: "রাজশাহী", headPostCode: "6300", headPostOfficeBn: "চাঁপাইনবাবগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "জয়পুরহাট", divisionBn: "রাজশাহী", headPostCode: "5900", headPostOfficeBn: "জয়পুরহাট প্রধান ডাকঘর" },

  // খুলনা বিভাগ (১০)
  { districtBn: "খুলনা", divisionBn: "খুলনা", headPostCode: "9000", headPostOfficeBn: "খুলনা প্রধান ডাকঘর (পিপলস গোলচত্বর)" },
  { districtBn: "যশোর", divisionBn: "খুলনা", headPostCode: "7400", headPostOfficeBn: "যশোর প্রধান ডাকঘর (দড়াটানা)" },
  { districtBn: "কুষ্টিয়া", divisionBn: "খুলনা", headPostCode: "7000", headPostOfficeBn: "কুষ্টিয়া প্রধান ডাকঘর" },
  { districtBn: "সাতক্ষীরা", divisionBn: "খুলনা", headPostCode: "9400", headPostOfficeBn: "সাতক্ষীরা প্রধান ডাকঘর" },
  { districtBn: "বাগেরহাট", divisionBn: "খুলনা", headPostCode: "9300", headPostOfficeBn: "বাগেরহাট প্রধান ডাকঘর" },
  { districtBn: "ঝিনাইদহ", divisionBn: "খুলনা", headPostCode: "7300", headPostOfficeBn: "ঝিনাইদহ প্রধান ডাকঘর" },
  { districtBn: "চুয়াডাঙ্গা", divisionBn: "খুলনা", headPostCode: "7200", headPostOfficeBn: "চুয়াডাঙ্গা প্রধান ডাকঘর" },
  { districtBn: "মেহেরপুর", divisionBn: "খুলনা", headPostCode: "7100", headPostOfficeBn: "মেহেরপুর প্রধান ডাকঘর" },
  { districtBn: "মাগুরা", divisionBn: "খুলনা", headPostCode: "7600", headPostOfficeBn: "মাগুরা প্রধান ডাকঘর" },
  { districtBn: "নড়াইল", divisionBn: "খুলনা", headPostCode: "7500", headPostOfficeBn: "নড়াইল প্রধান ডাকঘর" },

  // বরিশাল বিভাগ (৬)
  { districtBn: "বরিশাল", divisionBn: "বরিশাল", headPostCode: "8200", headPostOfficeBn: "বরিশাল প্রধান ডাকঘর (সদর রোড)" },
  { districtBn: "ভোলা", divisionBn: "বরিশাল", headPostCode: "8300", headPostOfficeBn: "ভোলা প্রধান ডাকঘর" },
  { districtBn: "পটুয়াখালী", divisionBn: "বরিশাল", headPostCode: "8600", headPostOfficeBn: "পটুয়াখালী প্রধান ডাকঘর" },
  { districtBn: "পিরোজপুর", divisionBn: "বরিশাল", headPostCode: "8500", headPostOfficeBn: "পিরোজপুর প্রধান ডাকঘর" },
  { districtBn: "বরগুনা", divisionBn: "বরিশাল", headPostCode: "8700", headPostOfficeBn: "বরগুনা প্রধান ডাকঘর" },
  { districtBn: "ঝালকাঠি", divisionBn: "বরিশাল", headPostCode: "8400", headPostOfficeBn: "ঝালকাঠি প্রধান ডাকঘর" },

  // সিলেট বিভাগ (৪)
  { districtBn: "সিলেট", divisionBn: "সিলেট", headPostCode: "3100", headPostOfficeBn: "সিলেট প্রধান ডাকঘর (বন্দরবাজার)" },
  { districtBn: "মৌলভীবাজার", divisionBn: "সিলেট", headPostCode: "3200", headPostOfficeBn: "মৌলভীবাজার প্রধান ডাকঘর" },
  { districtBn: "হবিগঞ্জ", divisionBn: "সিলেট", headPostCode: "3300", headPostOfficeBn: "হবিগঞ্জ প্রধান ডাকঘর" },
  { districtBn: "সুনামগঞ্জ", divisionBn: "সিলেট", headPostCode: "3000", headPostOfficeBn: "সুনামগঞ্জ প্রধান ডাকঘর" },

  // রংপুর বিভাগ (৮)
  { districtBn: "রংপুর", divisionBn: "রংপুর", headPostCode: "5400", headPostOfficeBn: "রংপুর প্রধান ডাকঘর (জাহাজ কোম্পানি মোড়)" },
  { districtBn: "দিনাজপুর", divisionBn: "রংপুর", headPostCode: "5200", headPostOfficeBn: "দিনাজপুর প্রধান ডাকঘর" },
  { districtBn: "পঞ্চগড়", divisionBn: "রংপুর", headPostCode: "5000", headPostOfficeBn: "পঞ্চগড় প্রধান ডাকঘর" },
  { districtBn: "নীলফামারী", divisionBn: "রংপুর", headPostCode: "5300", headPostOfficeBn: "নীলফামারী প্রধান ডাকঘর" },
  { districtBn: "কুড়িগ্রাম", divisionBn: "রংপুর", headPostCode: "5600", headPostOfficeBn: "কুড়িগ্রাম প্রধান ডাকঘর" },
  { districtBn: "গাইবান্ধা", divisionBn: "রংপুর", headPostCode: "5700", headPostOfficeBn: "গাইবান্ধা প্রধান ডাকঘর" },
  { districtBn: "লালমনিরহাট", divisionBn: "রংপুর", headPostCode: "5500", headPostOfficeBn: "লালমনিরহাট প্রধান ডাকঘর" },
  { districtBn: "ঠাকুরগাঁও", divisionBn: "রংপুর", headPostCode: "5100", headPostOfficeBn: "ঠাকুরগাঁও প্রধান ডাকঘর" },

  // ময়মনসিংহ বিভাগ (৪)
  { districtBn: "ময়মনসিংহ", divisionBn: "ময়মনসিংহ", headPostCode: "2200", headPostOfficeBn: "ময়মনসিংহ প্রধান ডাকঘর (টাউনহল)" },
  { districtBn: "জামালপুর", divisionBn: "ময়মনসিংহ", headPostCode: "2000", headPostOfficeBn: "জামালপুর প্রধান ডাকঘর" },
  { districtBn: "নেত্রকোণা", divisionBn: "ময়মনসিংহ", headPostCode: "2400", headPostOfficeBn: "নেত্রকোণা প্রধান ডাকঘর" },
  { districtBn: "শেরপুর", divisionBn: "ময়মনসিংহ", headPostCode: "2100", headPostOfficeBn: "শেরপুর প্রধান ডাকঘর" },
];

export const POST_CODES_DATA: PostCodeItem[] = [
  // =========================================================================
  // 1. DHAKA DIVISION
  // =========================================================================
  // Dhaka District & Thanas
  { id: "pc-1000", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মতিঝিল", postOfficeBn: "ঢাকা জিপিও (প্রধান ডাকঘর)", postCode: "1000", isHeadOffice: true },
  { id: "pc-1100", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "ঢাকা সদর (সদরঘাট কোর্ট)", postCode: "1100", isHeadOffice: true },
  { id: "pc-1203", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ওয়ারী", postOfficeBn: "ওয়ারী ও টিকাটুলী", postCode: "1203" },
  { id: "pc-1204", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "গেন্ডারিয়া", postOfficeBn: "গেন্ডারিয়া ও ধূপখোলা", postCode: "1204" },
  { id: "pc-1205", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধানমন্ডি", postOfficeBn: "ধানমন্ডি (নিউমার্কেট সংলগ্ন)", postCode: "1205" },
  { id: "pc-1206", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ক্যান্টনমেন্ট", postOfficeBn: "ঢাকা সেনানিবাস (ক্যান্টনমেন্ট)", postCode: "1206" },
  { id: "pc-1207", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মোহাম্মদপুর", postOfficeBn: "মোহাম্মদপুর প্রধান উপ-ডাকঘর", postCode: "1207" },
  { id: "pc-1209", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধানমন্ডি", postOfficeBn: "ঝিগাতলা ও রায়েরবাজার", postCode: "1209" },
  { id: "pc-1211", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "লালবাগ", postOfficeBn: "লালবাগ কেল্লা এলাকা", postCode: "1211" },
  { id: "pc-1212", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "গুলশান", postOfficeBn: "গুলশান মডেল টাউন (১ ও ২)", postCode: "1212" },
  { id: "pc-1213", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "বনানী", postOfficeBn: "বনানী ও মহাখালী ডিওএইচএস", postCode: "1213" },
  { id: "pc-1214", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "সবুজবাগ", postOfficeBn: "বাসাবো ও মাদারটেক", postCode: "1214" },
  { id: "pc-1215", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "তেজগাঁও", postOfficeBn: "তেজগাঁও শিল্প এলাকা ও নাখালপাড়া", postCode: "1215" },
  { id: "pc-1216", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মিরপুর", postOfficeBn: "মিরপুর-১ (সেকশন ১ ও ২)", postCode: "1216" },
  { id: "pc-1217", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "রমনা", postOfficeBn: "শান্তিনগর, কাকরাইল ও মালিবাগ", postCode: "1217" },
  { id: "pc-1219", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "খিলগাঁও", postOfficeBn: "খিলগাঁও ও তিলপাপাড়া", postCode: "1219" },
  { id: "pc-1221", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "পল্লবী", postOfficeBn: "মিরপুর-১২ ও পল্লবী", postCode: "1221" },
  { id: "pc-1222", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "বাড্ডা", postOfficeBn: "মধ্য বাড্ডা ও মেরুল বাড্ডা", postCode: "1222" },
  { id: "pc-1225", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "কাফরুল", postOfficeBn: "মিরপুর-১৪ ও কাফরুল", postCode: "1225" },
  { id: "pc-1229", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ভাটারা", postOfficeBn: "বারিধারা ও বসুন্ধরা আ/এ", postCode: "1229" },
  { id: "pc-1230", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "উত্তরা", postOfficeBn: "উত্তরা মডেল টাউন (সেক্টর ১-১৪)", postCode: "1230" },
  { id: "pc-1236", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ডেমরা", postOfficeBn: "ডেমরা ও সারুলিয়া বাজার", postCode: "1236" },
  { id: "pc-1310", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "কেরানীগঞ্জ", postOfficeBn: "কেরানীগঞ্জ প্রধান ডাকঘর", postCode: "1310" },
  { id: "pc-1340", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "সাভার", postOfficeBn: "সাভার প্রধান ডাকঘর", postCode: "1340" },
  { id: "pc-1344", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "সাভার", postOfficeBn: "সাভার ইপিজেড (ডিইপিজেড)", postCode: "1344" },
  { id: "pc-1342", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "আশুলিয়া", postOfficeBn: "আশুলিয়া বাজার", postCode: "1342" },
  { id: "pc-1350", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধামরাই", postOfficeBn: "ধামরাই সদর", postCode: "1350" },
  { id: "pc-1320", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "নবাবগঞ্জ", postOfficeBn: "নবাবগঞ্জ সদর", postCode: "1320" },
  { id: "pc-1330", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "দোহার", postOfficeBn: "দোহার ও জয়পাড়া", postCode: "1330" },

  // গাজীপুর জেলা
  { id: "pc-1700", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "জয়দেবপুর", postOfficeBn: "গাজীপুর প্রধান ডাকঘর (জয়দেবপুর)", postCode: "1700", isHeadOffice: true },
  { id: "pc-1710", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "টঙ্গী", postOfficeBn: "টঙ্গী প্রধান শিল্পাঞ্চল", postCode: "1710" },
  { id: "pc-1703", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "জয়দেবপুর", postOfficeBn: "ধান গবেষণা ও কৃষি গবেষণা (BRRI/BARI)", postCode: "1703" },
  { id: "pc-1720", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "কালিয়াকৈর", postOfficeBn: "কালিয়াকৈর ও হাইটেক পার্ক", postCode: "1720" },
  { id: "pc-1730", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "শ্রীপুর", postOfficeBn: "শ্রীপুর সদর ও মাওনা চৌরাস্তা", postCode: "1730" },
  { id: "pc-1740", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "কাপাসিয়া", postOfficeBn: "কাপাসিয়া সদর", postCode: "1740" },
  { id: "pc-1721", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "কালীগঞ্জ", postOfficeBn: "কালীগঞ্জ সদর", postCode: "1721" },

  // নারায়ণগঞ্জ জেলা
  { id: "pc-1400", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "নারায়ণগঞ্জ প্রধান ডাকঘর", postCode: "1400", isHeadOffice: true },
  { id: "pc-1411", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "ফতুল্লা", postOfficeBn: "ফতুল্লা শিল্পাঞ্চল", postCode: "1411" },
  { id: "pc-1412", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "সিদ্ধিরগঞ্জ", postOfficeBn: "সিদ্ধিরগঞ্জ ও আদমজী ইপিজেড", postCode: "1412" },
  { id: "pc-1420", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "বন্দর", postOfficeBn: "বন্দর প্রধান ডাকঘর", postCode: "1420" },
  { id: "pc-1430", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "রূপগঞ্জ", postOfficeBn: "রূপগঞ্জ ও ভুলতা গাউসিয়া", postCode: "1430" },
  { id: "pc-1440", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "সোনারগাঁও", postOfficeBn: "সোনারগাঁও পানাম নগরী", postCode: "1440" },
  { id: "pc-1450", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "আড়াইহাজার", postOfficeBn: "আড়াইহাজার সদর", postCode: "1450" },

  // টাঙ্গাইল জেলা
  { id: "pc-1900", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "সদর", postOfficeBn: "টাঙ্গাইল প্রধান ডাকঘর", postCode: "1900", isHeadOffice: true },
  { id: "pc-1970", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "মির্জাপুর", postOfficeBn: "মির্জাপুর ও কুমুদিনী কমপ্লেক্স", postCode: "1970" },
  { id: "pc-1980", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "মধুপুর", postOfficeBn: "মধুপুর সদর", postCode: "1980" },
  { id: "pc-1960", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "ঘাটাইল", postOfficeBn: "ঘাটাইল সদর", postCode: "1960" },
  { id: "pc-1910", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "কালিহাতী", postOfficeBn: "কালিহাতী সদর", postCode: "1910" },
  { id: "pc-1920", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "গোপালপুর", postOfficeBn: "গোপালপুর সদর", postCode: "1920" },

  // নরসিংদী জেলা
  { id: "pc-1600", divisionBn: "ঢাকা", districtBn: "নরসিংদী", upazilaOrThanaBn: "সদর", postOfficeBn: "নরসিংদী প্রধান ডাকঘর", postCode: "1600", isHeadOffice: true },
  { id: "pc-1610", divisionBn: "ঢাকা", districtBn: "নরসিংদী", upazilaOrThanaBn: "পলাশ", postOfficeBn: "পলাশ ও ঘোড়াশাল", postCode: "1610" },
  { id: "pc-1620", divisionBn: "ঢাকা", districtBn: "নরসিংদী", upazilaOrThanaBn: "রায়পুরা", postOfficeBn: "রায়পুরা সদর", postCode: "1620" },
  { id: "pc-1630", divisionBn: "ঢাকা", districtBn: "নরসিংদী", upazilaOrThanaBn: "শিবপুর", postOfficeBn: "শিবপুর সদর", postCode: "1630" },

  // মানিকগঞ্জ ও মুন্সিগঞ্জ
  { id: "pc-1800", divisionBn: "ঢাকা", districtBn: "মানিকগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "মানিকগঞ্জ প্রধান ডাকঘর", postCode: "1800", isHeadOffice: true },
  { id: "pc-1820", divisionBn: "ঢাকা", districtBn: "মানিকগঞ্জ", upazilaOrThanaBn: "সিংগাইর", postOfficeBn: "সিংগাইর সদর", postCode: "1820" },
  { id: "pc-1830", divisionBn: "ঢাকা", districtBn: "মানিকগঞ্জ", upazilaOrThanaBn: "শিবালয়", postOfficeBn: "শিবালয় ও আরিচা ঘাট", postCode: "1830" },
  { id: "pc-1500", divisionBn: "ঢাকা", districtBn: "মুন্সিগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "মুন্সিগঞ্জ প্রধান ডাকঘর", postCode: "1500", isHeadOffice: true },
  { id: "pc-1510", divisionBn: "ঢাকা", districtBn: "মুন্সিগঞ্জ", upazilaOrThanaBn: "গজারিয়া", postOfficeBn: "গজারিয়া মেঘনা ঘাট", postCode: "1510" },
  { id: "pc-1530", divisionBn: "ঢাকা", districtBn: "মুন্সিগঞ্জ", upazilaOrThanaBn: "লৌহজং", postOfficeBn: "লৌহজং ও মাওয়া পদ্মা সেতু প্রান্ত", postCode: "1530" },

  // ফরিদপুর ও রাজবাড়ী
  { id: "pc-7800", divisionBn: "ঢাকা", districtBn: "ফরিদপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "ফরিদপুর প্রধান ডাকঘর", postCode: "7800", isHeadOffice: true },
  { id: "pc-7830", divisionBn: "ঢাকা", districtBn: "ফরিদপুর", upazilaOrThanaBn: "ভাঙ্গা", postOfficeBn: "ভাঙ্গা এক্সপ্রেসওয়ে ইন্টারচেঞ্জ", postCode: "7830" },
  { id: "pc-7820", divisionBn: "ঢাকা", districtBn: "ফরিদপুর", upazilaOrThanaBn: "বোয়ালমারী", postOfficeBn: "বোয়ালমারী সদর", postCode: "7820" },
  { id: "pc-7700", divisionBn: "ঢাকা", districtBn: "রাজবাড়ী", upazilaOrThanaBn: "সদর", postOfficeBn: "রাজবাড়ী প্রধান ডাকঘর", postCode: "7700", isHeadOffice: true },
  { id: "pc-7710", divisionBn: "ঢাকা", districtBn: "রাজবাড়ী", upazilaOrThanaBn: "গোয়ালন্দ", postOfficeBn: "গোয়ালন্দ ঘাট ও দৌলতদিয়া", postCode: "7710" },

  // মাদারীপুর, গোপালগঞ্জ, শরীয়তপুর, কিশোরগঞ্জ
  { id: "pc-7900", divisionBn: "ঢাকা", districtBn: "মাদারীপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "মাদারীপুর প্রধান ডাকঘর", postCode: "7900", isHeadOffice: true },
  { id: "pc-7910", divisionBn: "ঢাকা", districtBn: "মাদারীপুর", upazilaOrThanaBn: "শিবচর", postOfficeBn: "শিবচর পদ্মা সেতু সংযোগ", postCode: "7910" },
  { id: "pc-8100", divisionBn: "ঢাকা", districtBn: "গোপালগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "গোপালগঞ্জ প্রধান ডাকঘর", postCode: "8100", isHeadOffice: true },
  { id: "pc-8120", divisionBn: "ঢাকা", districtBn: "গোপালগঞ্জ", upazilaOrThanaBn: "টুঙ্গিপাড়া", postOfficeBn: "টুঙ্গিপাড়া সদর", postCode: "8120" },
  { id: "pc-8000", divisionBn: "ঢাকা", districtBn: "শরীয়তপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "শরীয়তপুর প্রধান ডাকঘর", postCode: "8000", isHeadOffice: true },
  { id: "pc-8010", divisionBn: "ঢাকা", districtBn: "শরীয়তপুর", upazilaOrThanaBn: "জাজিরা", postOfficeBn: "জাজিরা জংশন", postCode: "8010" },
  { id: "pc-2300", divisionBn: "ঢাকা", districtBn: "কিশোরগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "কিশোরগঞ্জ প্রধান ডাকঘর", postCode: "2300", isHeadOffice: true },
  { id: "pc-2330", divisionBn: "ঢাকা", districtBn: "কিশোরগঞ্জ", upazilaOrThanaBn: "ভৈরব", postOfficeBn: "ভৈরব বাজার ও মেঘনা সেতু সংলগ্ন", postCode: "2330" },

  // =========================================================================
  // 2. CHATTOGRAM DIVISION
  // =========================================================================
  // চট্টগ্রাম জেলা
  { id: "pc-4000", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "চট্টগ্রাম জিপিও (প্রধান ডাকঘর)", postCode: "4000", isHeadOffice: true },
  { id: "pc-4100", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পাঁচলাইশ", postOfficeBn: "চট্টগ্রাম মেডিকেল কলেজ ও পাঁচলাইশ", postCode: "4100" },
  { id: "pc-4202", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "বন্দর", postOfficeBn: "চট্টগ্রাম সমুদ্র বন্দর ও আগ্রাবাদ", postCode: "4202" },
  { id: "pc-4204", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "হালিশহর", postOfficeBn: "হালিশহর হাউজিং এস্টেট", postCode: "4204" },
  { id: "pc-4217", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পতেঙ্গা", postOfficeBn: "শাহ আমানত বিমানবন্দর ও পতেঙ্গা", postCode: "4217" },
  { id: "pc-4340", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "সীতাকুণ্ড", postOfficeBn: "সীতাকুণ্ড ও বাড়বকুণ্ড", postCode: "4340" },
  { id: "pc-4370", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পটিয়া", postOfficeBn: "পটিয়া সদর", postCode: "4370" },
  { id: "pc-4390", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "লোহাগাড়া", postOfficeBn: "লোহাগাড়া সদর", postCode: "4390" },
  { id: "pc-4330", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "হাটহাজারী", postOfficeBn: "হাটহাজারী ও চট্টগ্রাম বিশ্ববিদ্যালয় (CU)", postCode: "4330" },
  { id: "pc-4380", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "চন্দনাইশ", postOfficeBn: "চন্দনাইশ ও দোহাজারী", postCode: "4380" },
  { id: "pc-4350", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "মীরসরাই", postOfficeBn: "মীরসরাই ইকোনমিক জোন (BSMSN)", postCode: "4350" },
  { id: "pc-4360", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "রাউজান", postOfficeBn: "রাউজান ও চুয়েট (CUET)", postCode: "4360" },

  // কক্সবাজার জেলা
  { id: "pc-4700", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "সদর", postOfficeBn: "কক্সবাজার প্রধান ডাকঘর (ঝাউতলা)", postCode: "4700", isHeadOffice: true },
  { id: "pc-4750", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "টেকনাফ", postOfficeBn: "টেকনাফ সদর ও স্থলবন্দর", postCode: "4750" },
  { id: "pc-4760", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "উখিয়া", postOfficeBn: "উখিয়া সদর", postCode: "4760" },
  { id: "pc-4740", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "মহেশখালী", postOfficeBn: "মহেশখালী দ্বীপ ও মাতারবাড়ি", postCode: "4740" },
  { id: "pc-4730", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "চকোরিয়া", postOfficeBn: "চকোরিয়া সদর", postCode: "4730" },

  // কুমিল্লা জেলা
  { id: "pc-3500", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "সদর", postOfficeBn: "কুমিল্লা প্রধান ডাকঘর (কান্দিরপাড়)", postCode: "3500", isHeadOffice: true },
  { id: "pc-3501", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "সদর দক্ষিণ", postOfficeBn: "কুমিল্লা বিশ্ববিদ্যালয় ও কোটবাড়ী", postCode: "3501" },
  { id: "pc-3510", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "দাউদকান্দি", postOfficeBn: "দাউদকান্দি মেঘনা-গোমতী ব্রিজ", postCode: "3510" },
  { id: "pc-3520", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "লাকসাম", postOfficeBn: "লাকসাম রেলওয়ে জংশন", postCode: "3520" },
  { id: "pc-3540", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "চৌদ্দগ্রাম", postOfficeBn: "চৌদ্দগ্রাম সদর", postCode: "3540" },
  { id: "pc-3530", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "দেবীদ্বার", postOfficeBn: "দেবীদ্বার সদর", postCode: "3530" },

  // ফেনী, নোয়াখালী, চাঁদপুর, ব্রাহ্মণবাড়িয়া, লক্ষ্মীপুর
  { id: "pc-3900", divisionBn: "চট্টগ্রাম", districtBn: "ফেনী", upazilaOrThanaBn: "সদর", postOfficeBn: "ফেনী প্রধান ডাকঘর", postCode: "3900", isHeadOffice: true },
  { id: "pc-3910", divisionBn: "চট্টগ্রাম", districtBn: "ফেনী", upazilaOrThanaBn: "দাগনভূঞা", postOfficeBn: "দাগনভূঞা সদর", postCode: "3910" },
  { id: "pc-3800", divisionBn: "চট্টগ্রাম", districtBn: "নোয়াখালী", upazilaOrThanaBn: "সদর", postOfficeBn: "নোয়াখালী প্রধান ডাকঘর (মাইজদী কোর্ট)", postCode: "3800", isHeadOffice: true },
  { id: "pc-3820", divisionBn: "চট্টগ্রাম", districtBn: "নোয়াখালী", upazilaOrThanaBn: "বেগমগঞ্জ", postOfficeBn: "চৌমুহনী বাণিজ্যিক কেন্দ্র", postCode: "3820" },
  { id: "pc-3600", divisionBn: "চট্টগ্রাম", districtBn: "চাঁদপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "চাঁদপুর প্রধান ডাকঘর", postCode: "3600", isHeadOffice: true },
  { id: "pc-3610", divisionBn: "চট্টগ্রাম", districtBn: "চাঁদপুর", upazilaOrThanaBn: "হাজীগঞ্জ", postOfficeBn: "হাজীগঞ্জ ঐতিহাসিক বাজার", postCode: "3610" },
  { id: "pc-3400", divisionBn: "চট্টগ্রাম", districtBn: "ব্রাহ্মণবাড়িয়া", upazilaOrThanaBn: "সদর", postOfficeBn: "ব্রাহ্মণবাড়িয়া প্রধান ডাকঘর", postCode: "3400", isHeadOffice: true },
  { id: "pc-3460", divisionBn: "চট্টগ্রাম", districtBn: "ব্রাহ্মণবাড়িয়া", upazilaOrThanaBn: "আখাউড়া", postOfficeBn: "আখাউড়া আন্তর্জাতিক রেল জংশন", postCode: "3460" },
  { id: "pc-3700", divisionBn: "চট্টগ্রাম", districtBn: "লক্ষ্মীপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "লক্ষ্মীপুর প্রধান ডাকঘর", postCode: "3700", isHeadOffice: true },
  { id: "pc-3720", divisionBn: "চট্টগ্রাম", districtBn: "লক্ষ্মীপুর", upazilaOrThanaBn: "রায়পুর", postOfficeBn: "রায়পুর সদর", postCode: "3720" },

  // পার্বত্য ৩ জেলা: রাঙ্গামাটি, খাগড়াছড়ি, বান্দরবান
  { id: "pc-4500", divisionBn: "চট্টগ্রাম", districtBn: "রাঙ্গামাটি", upazilaOrThanaBn: "সদর", postOfficeBn: "রাঙ্গামাটি প্রধান ডাকঘর", postCode: "4500", isHeadOffice: true },
  { id: "pc-4520", divisionBn: "চট্টগ্রাম", districtBn: "রাঙ্গামাটি", upazilaOrThanaBn: "কাপ্তাই", postOfficeBn: "কাপ্তাই জলবিদ্যুৎ কেন্দ্র", postCode: "4520" },
  { id: "pc-4400", divisionBn: "চট্টগ্রাম", districtBn: "খাগড়াছড়ি", upazilaOrThanaBn: "সদর", postOfficeBn: "খাগড়াছড়ি প্রধান ডাকঘর", postCode: "4400", isHeadOffice: true },
  { id: "pc-4410", divisionBn: "চট্টগ্রাম", districtBn: "খাগড়াছড়ি", upazilaOrThanaBn: "দীঘিনালা", postOfficeBn: "দীঘিনালা ও সাজেক ভ্যালি সংযোগ", postCode: "4410" },
  { id: "pc-4600", divisionBn: "চট্টগ্রাম", districtBn: "বান্দরবান", upazilaOrThanaBn: "সদর", postOfficeBn: "বান্দরবান প্রধান ডাকঘর", postCode: "4600", isHeadOffice: true },
  { id: "pc-4620", divisionBn: "চট্টগ্রাম", districtBn: "বান্দরবান", upazilaOrThanaBn: "রুমা", postOfficeBn: "রুমা ও বগালেক অঞ্চল", postCode: "4620" },

  // =========================================================================
  // 3. RAJSHAHI DIVISION
  // =========================================================================
  { id: "pc-6000", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "বোয়ালিয়া", postOfficeBn: "রাজশাহী প্রধান ডাকঘর (সাহেববাজার)", postCode: "6000", isHeadOffice: true },
  { id: "pc-6205", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "মতিহার", postOfficeBn: "রাজশাহী বিশ্ববিদ্যালয় ক্যাম্পাস (RU)", postCode: "6205" },
  { id: "pc-6204", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "মতিহার", postOfficeBn: "রুয়েট ক্যাম্পাস (RUET)", postCode: "6204" },
  { id: "pc-6230", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "বাঘা", postOfficeBn: "বাঘা ঐতিহাসিক মসজিদ সংলগ্ন", postCode: "6230" },
  { id: "pc-5800", divisionBn: "রাজশাহী", districtBn: "বগুড়া", upazilaOrThanaBn: "সদর", postOfficeBn: "বগুড়া প্রধান ডাকঘর (সাতমাথা)", postCode: "5800", isHeadOffice: true },
  { id: "pc-5810", divisionBn: "রাজশাহী", districtBn: "বগুড়া", upazilaOrThanaBn: "শেরপুর", postOfficeBn: "শেরপুর সদর", postCode: "5810" },
  { id: "pc-5820", divisionBn: "রাজশাহী", districtBn: "বগুড়া", upazilaOrThanaBn: "শিবগঞ্জ", postOfficeBn: "মহাস্থানগড় ও শিবগঞ্জ", postCode: "5820" },
  { id: "pc-6600", divisionBn: "রাজশাহী", districtBn: "পাবনা", upazilaOrThanaBn: "সদর", postOfficeBn: "পাবনা প্রধান ডাকঘর", postCode: "6600", isHeadOffice: true },
  { id: "pc-6620", divisionBn: "রাজশাহী", districtBn: "পাবনা", upazilaOrThanaBn: "ঈশ্বরদী", postOfficeBn: "ঈশ্বরদী জংশন ও রূপপুর পারমাণবিক প্রকল্প", postCode: "6620" },
  { id: "pc-6700", divisionBn: "রাজশাহী", districtBn: "সিরাজগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "সিরাজগঞ্জ প্রধান ডাকঘর", postCode: "6700", isHeadOffice: true },
  { id: "pc-6710", divisionBn: "রাজশাহী", districtBn: "সিরাজগঞ্জ", upazilaOrThanaBn: "বেলকুচি", postOfficeBn: "বেলকুচি তাঁতশিল্প অঞ্চল", postCode: "6710" },
  { id: "pc-6730", divisionBn: "রাজশাহী", districtBn: "সিরাজগঞ্জ", upazilaOrThanaBn: "শাহজাদপুর", postOfficeBn: "শাহজাদপুর রবীন্দ্র স্মৃতিধাম", postCode: "6730" },
  { id: "pc-6400", divisionBn: "রাজশাহী", districtBn: "নাটোর", upazilaOrThanaBn: "সদর", postOfficeBn: "নাটোর প্রধান ডাকঘর (কাঁচাগোল্লা)", postCode: "6400", isHeadOffice: true },
  { id: "pc-6420", divisionBn: "রাজশাহী", districtBn: "নাটোর", upazilaOrThanaBn: "বাগাতিপাড়া", postOfficeBn: "বাগাতিপাড়া ও কাদিরাবাদ সেনানিবাস", postCode: "6420" },
  { id: "pc-6500", divisionBn: "রাজশাহী", districtBn: "নওগাঁ", upazilaOrThanaBn: "সদর", postOfficeBn: "নওগাঁ প্রধান ডাকঘর", postCode: "6500", isHeadOffice: true },
  { id: "pc-6530", divisionBn: "রাজশাহী", districtBn: "নওগাঁ", upazilaOrThanaBn: "বদলগাছী", postOfficeBn: "পাহাড়পুর বৌদ্ধবিহার ও বদলগাছী", postCode: "6530" },
  { id: "pc-6300", divisionBn: "রাজশাহী", districtBn: "চাঁপাইনবাবগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "চাঁপাইনবাবগঞ্জ প্রধান ডাকঘর (আম নগরী)", postCode: "6300", isHeadOffice: true },
  { id: "pc-6340", divisionBn: "রাজশাহী", districtBn: "চাঁপাইনবাবগঞ্জ", upazilaOrThanaBn: "শিবগঞ্জ", postOfficeBn: "সোনামসজিদ স্থলবন্দর ও শিবগঞ্জ", postCode: "6340" },
  { id: "pc-5900", divisionBn: "রাজশাহী", districtBn: "জয়পুরহাট", upazilaOrThanaBn: "সদর", postOfficeBn: "জয়পুরহাট প্রধান ডাকঘর", postCode: "5900", isHeadOffice: true },
  { id: "pc-5920", divisionBn: "রাজশাহী", districtBn: "জয়পুরহাট", upazilaOrThanaBn: "পাঁচবিবি", postOfficeBn: "পাঁচবিবি সদর ও হিলি সংলগ্ন", postCode: "5920" },

  // =========================================================================
  // 4. KHULNA DIVISION
  // =========================================================================
  { id: "pc-9000", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "সদর", postOfficeBn: "খুলনা প্রধান ডাকঘর (পিপলস গোলচত্বর)", postCode: "9000", isHeadOffice: true },
  { id: "pc-9208", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "খান জাহান আলী", postOfficeBn: "খুলনা প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (KUET)", postCode: "9208" },
  { id: "pc-9203", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "খালিশপুর", postOfficeBn: "খালিশপুর হাউজিং এলাকা", postCode: "9203" },
  { id: "pc-9240", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "রূপসা", postOfficeBn: "রূপসা সেতু সংলগ্ন", postCode: "9240" },
  { id: "pc-7400", divisionBn: "খুলনা", districtBn: "যশোর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "যশোর প্রধান ডাকঘর (দড়াটানা)", postCode: "7400", isHeadOffice: true },
  { id: "pc-7420", divisionBn: "খুলনা", districtBn: "যশোর", upazilaOrThanaBn: "বেনাপোল", postOfficeBn: "বেনাপোল আন্তর্জাতিক চেকপোস্ট ও স্থলবন্দর", postCode: "7420" },
  { id: "pc-7430", divisionBn: "খুলনা", districtBn: "যশোর", upazilaOrThanaBn: "ঝিকরগাছা", postOfficeBn: "ঝিকরগাছা ও গদখালী ফুলনগরী", postCode: "7430" },
  { id: "pc-7000", divisionBn: "খুলনা", districtBn: "কুষ্টিয়া", upazilaOrThanaBn: "সদর", postOfficeBn: "কুষ্টিয়া প্রধান ডাকঘর", postCode: "7000", isHeadOffice: true },
  { id: "pc-7010", divisionBn: "খুলনা", districtBn: "কুষ্টিয়া", upazilaOrThanaBn: "কুমারখালী", postOfficeBn: "কুমারখালী ও শিলাইদহ রবীন্দ্র কুঠিবাড়ি", postCode: "7010" },
  { id: "pc-9400", divisionBn: "খুলনা", districtBn: "সাতক্ষীরা", upazilaOrThanaBn: "সদর", postOfficeBn: "সাতক্ষীরা প্রধান ডাকঘর", postCode: "9400", isHeadOffice: true },
  { id: "pc-9430", divisionBn: "খুলনা", districtBn: "সাতক্ষীরা", upazilaOrThanaBn: "শ্যামনগর", postOfficeBn: "শ্যামনগর ও সুন্দরবন সুন্দর প্রবেশদ্বার", postCode: "9430" },
  { id: "pc-9300", divisionBn: "খুলনা", districtBn: "বাগেরহাট", upazilaOrThanaBn: "সদর", postOfficeBn: "বাগেরহাট প্রধান ডাকঘর (ষাটগম্বুজ)", postCode: "9300", isHeadOffice: true },
  { id: "pc-9350", divisionBn: "খুলনা", districtBn: "বাগেরহাট", upazilaOrThanaBn: "মোংলা", postOfficeBn: "মোংলা সমুদ্র বন্দর ও ইপিজেড", postCode: "9350" },
  { id: "pc-7300", divisionBn: "খুলনা", districtBn: "ঝিনাইদহ", upazilaOrThanaBn: "সদর", postOfficeBn: "ঝিনাইদহ প্রধান ডাকঘর", postCode: "7300", isHeadOffice: true },
  { id: "pc-7200", divisionBn: "খুলনা", districtBn: "চুয়াডাঙ্গা", upazilaOrThanaBn: "সদর", postOfficeBn: "চুয়াডাঙ্গা প্রধান ডাকঘর", postCode: "7200", isHeadOffice: true },
  { id: "pc-7220", divisionBn: "খুলনা", districtBn: "চুয়াডাঙ্গা", upazilaOrThanaBn: "দর্শনা", postOfficeBn: "দর্শনা আন্তর্জাতিক রেলস্টেশন", postCode: "7220" },
  { id: "pc-7100", divisionBn: "খুলনা", districtBn: "মেহেরপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "মেহেরপুর প্রধান ডাকঘর", postCode: "7100", isHeadOffice: true },
  { id: "pc-7110", divisionBn: "খুলনা", districtBn: "মেহেরপুর", upazilaOrThanaBn: "মুজিবনগর", postOfficeBn: "মুজিবনগর স্মৃতিসৌধ সংলগ্ন", postCode: "7110" },
  { id: "pc-7600", divisionBn: "খুলনা", districtBn: "মাগুরা", upazilaOrThanaBn: "সদর", postOfficeBn: "মাগুরা প্রধান ডাকঘর", postCode: "7600", isHeadOffice: true },
  { id: "pc-7500", divisionBn: "খুলনা", districtBn: "নড়াইল", upazilaOrThanaBn: "সদর", postOfficeBn: "নড়াইল প্রধান ডাকঘর", postCode: "7500", isHeadOffice: true },

  // =========================================================================
  // 5. BARISHAL DIVISION
  // =========================================================================
  { id: "pc-8200", divisionBn: "বরিশাল", districtBn: "বরিশাল", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "বরিশাল প্রধান ডাকঘর (সদর রোড)", postCode: "8200", isHeadOffice: true },
  { id: "pc-8220", divisionBn: "বরিশাল", districtBn: "বরিশাল", upazilaOrThanaBn: "বাবুগঞ্জ", postOfficeBn: "বরিশাল বিশ্ববিদ্যালয় ও বাবুগঞ্জ", postCode: "8220" },
  { id: "pc-8230", divisionBn: "বরিশাল", districtBn: "বরিশাল", upazilaOrThanaBn: "উজিরপুর", postOfficeBn: "উজিরপুর শিকারপুর ব্রিজ সংলগ্ন", postCode: "8230" },
  { id: "pc-8300", divisionBn: "বরিশাল", districtBn: "ভোলা", upazilaOrThanaBn: "সদর", postOfficeBn: "ভোলা প্রধান ডাকঘর (ইলিশ দ্বীপ)", postCode: "8300", isHeadOffice: true },
  { id: "pc-8340", divisionBn: "বরিশাল", districtBn: "ভোলা", upazilaOrThanaBn: "চরফ্যাশন", postOfficeBn: "চরফ্যাশন জ্যাকব টাওয়ার সংলগ্ন", postCode: "8340" },
  { id: "pc-8600", divisionBn: "বরিশাল", districtBn: "পটুয়াখালী", upazilaOrThanaBn: "সদর", postOfficeBn: "পটুয়াখালী প্রধান ডাকঘর", postCode: "8600", isHeadOffice: true },
  { id: "pc-8640", divisionBn: "বরিশাল", districtBn: "পটুয়াখালী", upazilaOrThanaBn: "কলাপাড়া", postOfficeBn: "কুয়াকাটা সমুদ্র সৈকত ও কলাপাড়া", postCode: "8640" },
  { id: "pc-8650", divisionBn: "বরিশাল", districtBn: "পটুয়াখালী", upazilaOrThanaBn: "পায়রা", postOfficeBn: "পায়রা গভীর সমুদ্র বন্দর", postCode: "8650" },
  { id: "pc-8500", divisionBn: "বরিশাল", districtBn: "পিরোজপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "পিরোজপুর প্রধান ডাকঘর", postCode: "8500", isHeadOffice: true },
  { id: "pc-8510", divisionBn: "বরিশাল", districtBn: "পিরোজপুর", upazilaOrThanaBn: "স্বরূপকাঠি", postOfficeBn: "স্বরূপকাঠি পেয়ারা বাজার", postCode: "8510" },
  { id: "pc-8700", divisionBn: "বরিশাল", districtBn: "বরগুনা", upazilaOrThanaBn: "সদর", postOfficeBn: "বরগুনা প্রধান ডাকঘর", postCode: "8700", isHeadOffice: true },
  { id: "pc-8710", divisionBn: "বরিশাল", districtBn: "বরগুনা", upazilaOrThanaBn: "আমতলী", postOfficeBn: "আমতলী সদর", postCode: "8710" },
  { id: "pc-8400", divisionBn: "বরিশাল", districtBn: "ঝালকাঠি", upazilaOrThanaBn: "সদর", postOfficeBn: "ঝালকাঠি প্রধান ডাকঘর (সুগন্ধা নদীর তীর)", postCode: "8400", isHeadOffice: true },
  { id: "pc-8420", divisionBn: "বরিশাল", districtBn: "ঝালকাঠি", upazilaOrThanaBn: "নলছিটি", postOfficeBn: "নলছিটি সদর", postCode: "8420" },

  // =========================================================================
  // 6. SYLHET DIVISION
  // =========================================================================
  { id: "pc-3100", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "সিলেট প্রধান ডাকঘর (বন্দরবাজার)", postCode: "3100", isHeadOffice: true },
  { id: "pc-3114", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "জালালাবাদ", postOfficeBn: "শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (SUST)", postCode: "3114" },
  { id: "pc-3102", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "বিমানবন্দর", postOfficeBn: "ওসমানী আন্তর্জাতিক বিমানবন্দর (ZYL)", postCode: "3102" },
  { id: "pc-3150", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "গোয়াইনঘাট", postOfficeBn: "জাফলং পাথর অঞ্চল ও গোয়াইনঘাট", postCode: "3150" },
  { id: "pc-3170", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "বিয়ানীবাজার", postOfficeBn: "বিয়ানীবাজার গ্যাসফিল্ড ও সদর", postCode: "3170" },
  { id: "pc-3200", divisionBn: "সিলেট", districtBn: "মৌলভীবাজার", upazilaOrThanaBn: "সদর", postOfficeBn: "মৌলভীবাজার প্রধান ডাকঘর", postCode: "3200", isHeadOffice: true },
  { id: "pc-3210", divisionBn: "সিলেট", districtBn: "মৌলভীবাজার", upazilaOrThanaBn: "শ্রীমঙ্গল", postOfficeBn: "শ্রীমঙ্গল চায়ের রাজধানী ও লাউয়াছড়া", postCode: "3210" },
  { id: "pc-3220", divisionBn: "সিলেট", districtBn: "মৌলভীবাজার", upazilaOrThanaBn: "কমলগঞ্জ", postOfficeBn: "কমলগঞ্জ মাধবপুর লেক সংলগ্ন", postCode: "3220" },
  { id: "pc-3300", divisionBn: "সিলেট", districtBn: "হবিগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "হবিগঞ্জ প্রধান ডাকঘর", postCode: "3300", isHeadOffice: true },
  { id: "pc-3320", divisionBn: "সিলেট", districtBn: "হবিগঞ্জ", upazilaOrThanaBn: "মাধবপুর", postOfficeBn: "মাধবপুর শিল্পাঞ্চল", postCode: "3320" },
  { id: "pc-3330", divisionBn: "সিলেট", districtBn: "হবিগঞ্জ", upazilaOrThanaBn: "শায়েস্তাগঞ্জ", postOfficeBn: "শায়েস্তাগঞ্জ রেলওয়ে জংশন", postCode: "3330" },
  { id: "pc-3000", divisionBn: "সিলেট", districtBn: "সুনামগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "সুনামগঞ্জ প্রধান ডাকঘর (হাওর অঞ্চল)", postCode: "3000", isHeadOffice: true },
  { id: "pc-3030", divisionBn: "সিলেট", districtBn: "সুনামগঞ্জ", upazilaOrThanaBn: "তাহিরপুর", postOfficeBn: "টাঙ্গুয়ার হাওর ও তাহিরপুর", postCode: "3030" },

  // =========================================================================
  // 7. RANGPUR DIVISION
  // =========================================================================
  { id: "pc-5400", divisionBn: "রংপুর", districtBn: "রংপুর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "রংপুর প্রধান ডাকঘর (জাহাজ কোম্পানি মোড়)", postCode: "5400", isHeadOffice: true },
  { id: "pc-5404", divisionBn: "রংপুর", districtBn: "রংপুর", upazilaOrThanaBn: "তাজহাট", postOfficeBn: "বেগম রোকেয়া বিশ্ববিদ্যালয় (BRUR)", postCode: "5404" },
  { id: "pc-5420", divisionBn: "রংপুর", districtBn: "রংপুর", upazilaOrThanaBn: "বদরগঞ্জ", postOfficeBn: "বদরগঞ্জ সদর", postCode: "5420" },
  { id: "pc-5200", divisionBn: "রংপুর", districtBn: "দিনাজপুর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "দিনাজপুর প্রধান ডাকঘর (রাজবাড়ি)", postCode: "5200", isHeadOffice: true },
  { id: "pc-5210", divisionBn: "রংপুর", districtBn: "দিনাজপুর", upazilaOrThanaBn: "কাহারোল", postOfficeBn: "কান্তজিউ মন্দির ও কাহারোল", postCode: "5210" },
  { id: "pc-5230", divisionBn: "রংপুর", districtBn: "দিনাজপুর", upazilaOrThanaBn: "হাকিমপুর", postOfficeBn: "হিলি স্থলবন্দর ও হাকিমপুর", postCode: "5230" },
  { id: "pc-5000", divisionBn: "রংপুর", districtBn: "পঞ্চগড়", upazilaOrThanaBn: "সদর", postOfficeBn: "পঞ্চগড় প্রধান ডাকঘর", postCode: "5000", isHeadOffice: true },
  { id: "pc-5030", divisionBn: "রংপুর", districtBn: "পঞ্চগড়", upazilaOrThanaBn: "তেঁতুলিয়া", postOfficeBn: "তেঁতুলিয়া ও বাংলাবান্ধা জিরো পয়েন্ট", postCode: "5030" },
  { id: "pc-5300", divisionBn: "রংপুর", districtBn: "নীলফামারী", upazilaOrThanaBn: "সদর", postOfficeBn: "নীলফামারী প্রধান ডাকঘর", postCode: "5300", isHeadOffice: true },
  { id: "pc-5310", divisionBn: "রংপুর", districtBn: "নীলফামারী", upazilaOrThanaBn: "সৈয়দপুর", postOfficeBn: "সৈয়দপুর বিমানবন্দর ও রেলওয়ে ওয়ার্কশপ", postCode: "5310" },
  { id: "pc-5600", divisionBn: "রংপুর", districtBn: "কুড়িগ্রাম", upazilaOrThanaBn: "সদর", postOfficeBn: "কুড়িগ্রাম প্রধান ডাকঘর (ধরলা পাড়)", postCode: "5600", isHeadOffice: true },
  { id: "pc-5660", divisionBn: "রংপুর", districtBn: "কুড়িগ্রাম", upazilaOrThanaBn: "ভুরুঙ্গামারী", postOfficeBn: "সোনাহাট স্থলবন্দর ও ভুরুঙ্গামারী", postCode: "5660" },
  { id: "pc-5700", divisionBn: "রংপুর", districtBn: "গাইবান্ধা", upazilaOrThanaBn: "সদর", postOfficeBn: "গাইবান্ধা প্রধান ডাকঘর", postCode: "5700", isHeadOffice: true },
  { id: "pc-5720", divisionBn: "রংপুর", districtBn: "গাইবান্ধা", upazilaOrThanaBn: "গোবিন্দগঞ্জ", postOfficeBn: "গোবিন্দগঞ্জ সদর", postCode: "5720" },
  { id: "pc-5500", divisionBn: "রংপুর", districtBn: "লালমনিরহাট", upazilaOrThanaBn: "সদর", postOfficeBn: "লালমনিরহাট প্রধান ডাকঘর", postCode: "5500", isHeadOffice: true },
  { id: "pc-5540", divisionBn: "রংপুর", districtBn: "লালমনিরহাট", upazilaOrThanaBn: "পাটগ্রাম", postOfficeBn: "বুড়িমারী স্থলবন্দর ও পাটগ্রাম", postCode: "5540" },
  { id: "pc-5100", divisionBn: "রংপুর", districtBn: "ঠাকুরগাঁও", upazilaOrThanaBn: "সদর", postOfficeBn: "ঠাকুরগাঁও প্রধান ডাকঘর", postCode: "5100", isHeadOffice: true },
  { id: "pc-5120", divisionBn: "রংপুর", districtBn: "ঠাকুরগাঁও", upazilaOrThanaBn: "পীরগঞ্জ", postOfficeBn: "পীরগঞ্জ সদর", postCode: "5120" },

  // =========================================================================
  // 8. MYMENSINGH DIVISION
  // =========================================================================
  { id: "pc-2200", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "ময়মনসিংহ প্রধান ডাকঘর (টাউনহল মোড়)", postCode: "2200", isHeadOffice: true },
  { id: "pc-2202", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "সদর", postOfficeBn: "বাংলাদেশ কৃষি বিশ্ববিদ্যালয় ক্যাম্পাস (BAU)", postCode: "2202" },
  { id: "pc-2220", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "মুক্তাগাছা", postOfficeBn: "মুক্তাগাছা ঐতিহাসিক জমিদার বাড়ি", postCode: "2220" },
  { id: "pc-2260", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "ভালুকা", postOfficeBn: "ভালুকা শিল্পাঞ্চল ও মাস্টারবাড়ি", postCode: "2260" },
  { id: "pc-2000", divisionBn: "ময়মনসিংহ", districtBn: "জামালপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "জামালপুর প্রধান ডাকঘর", postCode: "2000", isHeadOffice: true },
  { id: "pc-2020", divisionBn: "ময়মনসিংহ", districtBn: "জামালপুর", upazilaOrThanaBn: "সরিষাবাড়ী", postOfficeBn: "তারাকান্দি যমুনা সার কারখানা ও সরিষাবাড়ী", postCode: "2020" },
  { id: "pc-2400", divisionBn: "ময়মনসিংহ", districtBn: "নেত্রকোণা", upazilaOrThanaBn: "সদর", postOfficeBn: "নেত্রকোণা প্রধান ডাকঘর", postCode: "2400", isHeadOffice: true },
  { id: "pc-2430", divisionBn: "ময়মনসিংহ", districtBn: "নেত্রকোণা", upazilaOrThanaBn: "দুর্গাপুর", postOfficeBn: "বিরিশিরি ও সাদা মাটির পাহাড় সংলগ্ন", postCode: "2430" },
  { id: "pc-2100", divisionBn: "ময়মনসিংহ", districtBn: "শেরপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "শেরপুর প্রধান ডাকঘর", postCode: "2100", isHeadOffice: true },
  { id: "pc-2110", divisionBn: "ময়মনসিংহ", districtBn: "শেরপুর", upazilaOrThanaBn: "নালিতাবাড়ী", postOfficeBn: "নালিতাবাড়ী নাকুগাঁও স্থলবন্দর", postCode: "2110" },
];

export const POSTAGE_RATES_GUIDE = [
  {
    typeBn: "সাধারণ চিঠি (Book Post / Postcard)",
    weightBn: "২০ গ্রাম পর্যন্ত",
    govtFeeBn: "৳২.০০ (দুই টাকা)",
    deliveryTimeBn: "২ – ৪ কার্যদিবস",
    descBn: "খামে সরকারি পোস্টাল স্ট্যাম্প যুক্ত করে যে কোনো লাল ডাকবাক্সে ফেলা যায়।",
  },
  {
    typeBn: "রেজিস্ট্রি ডাক (Registered Post)",
    weightBn: "২০ গ্রাম পর্যন্ত (অতিরিক্ত প্রতি ২০ গ্রামে ৳২)",
    govtFeeBn: "৳৮.০০ – ৳১০.০০",
    deliveryTimeBn: "২ – ৩ কার্যদিবস",
    descBn: "গ্রাহকের স্বাক্ষর গ্রহণসহ শতভাগ নিরাপদ ডেলিভারি ও মানি রসিদ প্রদান করা হয়।",
  },
  {
    typeBn: "জিইপি / ইএমএস এক্সপ্রেস কুরিয়ার (GEP Express)",
    weightBn: "৫০ গ্রাম পর্যন্ত (জরুরি পার্সেল)",
    govtFeeBn: "৳৩০.০০ – ৳৫০.০০",
    deliveryTimeBn: "২৪ – ৪৮ ঘণ্টা",
    descBn: "সারাদেশে বাংলাদেশ ডাক বিভাগের দ্রুততম ট্র্যাকযোগ্য পার্সেল ও ডকুমেন্ট সার্ভিস।",
  },
  {
    typeBn: "পার্সেল ডাক (Domestic Parcel Post)",
    weightBn: "১ কেজি পর্যন্ত (পরবর্তী প্রতি কেজিতে ৳১০)",
    govtFeeBn: "৳২০.০০ – ৳৩০.০০",
    deliveryTimeBn: "৩ – ৫ কার্যদিবস",
    descBn: "পণ্য, বই, ফাইল বা ই-কমার্স পণ্য পাঠানোর সবচেয়ে সাশ্রয়ী সরকারি ব্যবস্থা।",
  },
];
