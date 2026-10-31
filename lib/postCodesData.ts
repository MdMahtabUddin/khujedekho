// lib/postCodesData.ts - Authentic Bangladesh Postal Codes & Parcel Guide
export interface PostCodeItem {
  id: string;
  divisionBn: string;
  districtBn: string;
  upazilaOrThanaBn: string;
  postOfficeBn: string;
  postCode: string;
  isHeadOffice?: boolean;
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

export const POST_CODES_DATA: PostCodeItem[] = [
  // --- DHAKA DIVISION ---
  // Dhaka Metro & District
  { id: "pc-1000", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মতিঝিল", postOfficeBn: "ঢাকা জিপিও (প্রধান ডাকঘর)", postCode: "1000", isHeadOffice: true },
  { id: "pc-1100", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "ঢাকা সদর (সদরঘাট)", postCode: "1100", isHeadOffice: true },
  { id: "pc-1205", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধানমন্ডি", postOfficeBn: "ধানমন্ডি (নিউমার্কেট সংলগ্ন)", postCode: "1205" },
  { id: "pc-1207", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মোহাম্মদপুর", postOfficeBn: "মোহাম্মদপুর উপ-ডাকঘর", postCode: "1207" },
  { id: "pc-1209", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধানমন্ডি", postOfficeBn: "ঝিগাতলা", postCode: "1209" },
  { id: "pc-1212", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "গুলশান", postOfficeBn: "গুলশান মডেল টাউন", postCode: "1212" },
  { id: "pc-1213", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "বনানী", postOfficeBn: "বনানী", postCode: "1213" },
  { id: "pc-1214", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "খিলগাঁও", postOfficeBn: "বাসাবো", postCode: "1214" },
  { id: "pc-1215", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "তেজগাঁও", postOfficeBn: "তেজগাঁও শিল্প এলাকা", postCode: "1215" },
  { id: "pc-1216", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মিরপুর", postOfficeBn: "মিরপুর-১ (সেকশন ১ ও ২)", postCode: "1216" },
  { id: "pc-1217", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "রমনা", postOfficeBn: "শান্তিনগর ও কাকরাইল", postCode: "1217" },
  { id: "pc-1219", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "খিলগাঁও", postOfficeBn: "খিলগাঁও", postCode: "1219" },
  { id: "pc-1221", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "মিরপুর", postOfficeBn: "মিরপুর-১২ (পল্লবী)", postCode: "1221" },
  { id: "pc-1222", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "বাড্ডা", postOfficeBn: "মধ্য বাড্ডা ও মেরুল বাড্ডা", postCode: "1222" },
  { id: "pc-1229", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ভাটারা", postOfficeBn: "বারিধারা ও বসুন্ধরা আ/এ", postCode: "1229" },
  { id: "pc-1230", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "উত্তরা", postOfficeBn: "উত্তরা মডেল টাউন (সেক্টর ১-১৪)", postCode: "1230" },
  { id: "pc-1236", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ডেমরা", postOfficeBn: "ডেমরা ও সারুলিয়া", postCode: "1236" },
  { id: "pc-1310", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "কেরানীগঞ্জ", postOfficeBn: "কেরানীগঞ্জ প্রধান ডাকঘর", postCode: "1310" },
  { id: "pc-1340", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "সাভার", postOfficeBn: "সাভার প্রধান ডাকঘর", postCode: "1340" },
  { id: "pc-1344", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "সাভার", postOfficeBn: "সাভার ইপিজেড (ডিইপিজেড)", postCode: "1344" },
  { id: "pc-1350", divisionBn: "ঢাকা", districtBn: "ঢাকা", upazilaOrThanaBn: "ধামরাই", postOfficeBn: "ধামরাই সদর", postCode: "1350" },

  // Gazipur
  { id: "pc-1700", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "জয়দেবপুর", postOfficeBn: "গাজীপুর প্রধান ডাকঘর (জয়দেবপুর)", postCode: "1700", isHeadOffice: true },
  { id: "pc-1710", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "টঙ্গী", postOfficeBn: "টঙ্গী প্রধান ডাকঘর", postCode: "1710" },
  { id: "pc-1703", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "জয়দেবপুর", postOfficeBn: "বাংলাদেশ ধান গবেষণা ইনস্টিটিউট (BRRI)", postCode: "1703" },
  { id: "pc-1720", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "কালিয়াকৈর", postOfficeBn: "কালিয়াকৈর সদর", postCode: "1720" },
  { id: "pc-1730", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "শ্রীপুর", postOfficeBn: "শ্রীপুর সদর", postCode: "1730" },
  { id: "pc-1740", divisionBn: "ঢাকা", districtBn: "গাজীপুর", upazilaOrThanaBn: "কাপাসিয়া", postOfficeBn: "কাপাসিয়া সদর", postCode: "1740" },

  // Narayanganj
  { id: "pc-1400", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "নারায়ণগঞ্জ প্রধান ডাকঘর", postCode: "1400", isHeadOffice: true },
  { id: "pc-1411", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "ফতুল্লা", postOfficeBn: "ফতুল্লা শিল্পাঞ্চল", postCode: "1411" },
  { id: "pc-1420", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "বন্দর", postOfficeBn: "বন্দর প্রধান ডাকঘর", postCode: "1420" },
  { id: "pc-1430", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "রূপগঞ্জ", postOfficeBn: "রূপগঞ্জ সদর", postCode: "1430" },
  { id: "pc-1440", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "সোনারগাঁও", postOfficeBn: "সোনারগাঁও সদর", postCode: "1440" },
  { id: "pc-1450", divisionBn: "ঢাকা", districtBn: "নারায়ণগঞ্জ", upazilaOrThanaBn: "আড়াইহাজার", postOfficeBn: "আড়াইহাজার সদর", postCode: "1450" },

  // Tangail
  { id: "pc-1900", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "সদর", postOfficeBn: "টাঙ্গাইল প্রধান ডাকঘর", postCode: "1900", isHeadOffice: true },
  { id: "pc-1970", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "মির্জাপুর", postOfficeBn: "মির্জাপুর সদর", postCode: "1970" },
  { id: "pc-1980", divisionBn: "ঢাকা", districtBn: "টাঙ্গাইল", upazilaOrThanaBn: "মধুপুর", postOfficeBn: "মধুপুর সদর", postCode: "1980" },

  // Faridpur
  { id: "pc-7800", divisionBn: "ঢাকা", districtBn: "ফরিদপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "ফরিদপুর প্রধান ডাকঘর", postCode: "7800", isHeadOffice: true },
  { id: "pc-7830", divisionBn: "ঢাকা", districtBn: "ফরিদপুর", upazilaOrThanaBn: "ভাঙ্গা", postOfficeBn: "ভাঙ্গা এক্সপ্রেসওয়ে জংশন", postCode: "7830" },

  // Narsingdi & Manikganj
  { id: "pc-1600", divisionBn: "ঢাকা", districtBn: "নরসিংদী", upazilaOrThanaBn: "সদর", postOfficeBn: "নরসিংদী প্রধান ডাকঘর", postCode: "1600", isHeadOffice: true },
  { id: "pc-1800", divisionBn: "ঢাকা", districtBn: "মানিকগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "মানিকগঞ্জ প্রধান ডাকঘর", postCode: "1800", isHeadOffice: true },
  { id: "pc-1500", divisionBn: "ঢাকা", districtBn: "মুন্সিগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "মুন্সিগঞ্জ প্রধান ডাকঘর", postCode: "1500", isHeadOffice: true },

  // --- CHATTOGRAM DIVISION ---
  // Chattogram City & District
  { id: "pc-4000", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "চট্টগ্রাম জিপিও (প্রধান ডাকঘর)", postCode: "4000", isHeadOffice: true },
  { id: "pc-4100", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পাঁচলাইশ", postOfficeBn: "চট্টগ্রাম মেডিকেল কলেজ ও পাঁচলাইশ", postCode: "4100" },
  { id: "pc-4202", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "বন্দর", postOfficeBn: "চট্টগ্রাম বন্দর ও আগ্রাবাদ বাণিজ্যিক এলাকা", postCode: "4202" },
  { id: "pc-4204", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "হালিশহর", postOfficeBn: "হালিশহর হাউজিং এস্টেট", postCode: "4204" },
  { id: "pc-4217", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পতেঙ্গা", postOfficeBn: "শাহ আমানত বিমানবন্দর ও পতেঙ্গা", postCode: "4217" },
  { id: "pc-4340", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "সীতাকুণ্ড", postOfficeBn: "সীতাকুণ্ড সদর", postCode: "4340" },
  { id: "pc-4370", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "পটিয়া", postOfficeBn: "পটিয়া সদর", postCode: "4370" },
  { id: "pc-4390", divisionBn: "চট্টগ্রাম", districtBn: "চট্টগ্রাম", upazilaOrThanaBn: "লোহাগাড়া", postOfficeBn: "লোহাগাড়া সদর", postCode: "4390" },

  // Cox's Bazar
  { id: "pc-4700", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "সদর", postOfficeBn: "কক্সবাজার প্রধান ডাকঘর (ঝাউতলা)", postCode: "4700", isHeadOffice: true },
  { id: "pc-4750", divisionBn: "চট্টগ্রাম", districtBn: "কক্সবাজার", upazilaOrThanaBn: "টেকনাফ", postOfficeBn: "টেকনাফ সদর", postCode: "4750" },

  // Cumilla & Feni
  { id: "pc-3500", divisionBn: "চট্টগ্রাম", districtBn: "কুমিল্লা", upazilaOrThanaBn: "সদর", postOfficeBn: "কুমিল্লা প্রধান ডাকঘর (কান্দিরপাড়)", postCode: "3500", isHeadOffice: true },
  { id: "pc-3900", divisionBn: "চট্টগ্রাম", districtBn: "ফেনী", upazilaOrThanaBn: "সদর", postOfficeBn: "ফেনী প্রধান ডাকঘর", postCode: "3900", isHeadOffice: true },
  { id: "pc-3800", divisionBn: "চট্টগ্রাম", districtBn: "নোয়াখালী", upazilaOrThanaBn: "সদর", postOfficeBn: "নোয়াখালী প্রধান ডাকঘর (মাইজদী কোর্ট)", postCode: "3800", isHeadOffice: true },
  { id: "pc-3600", divisionBn: "চট্টগ্রাম", districtBn: "চাঁদপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "চাঁদপুর প্রধান ডাকঘর", postCode: "3600", isHeadOffice: true },
  { id: "pc-3400", divisionBn: "চট্টগ্রাম", districtBn: "ব্রাহ্মণবাড়িয়া", upazilaOrThanaBn: "সদর", postOfficeBn: "ব্রাহ্মণবাড়িয়া প্রধান ডাকঘর", postCode: "3400", isHeadOffice: true },

  // Hill Tracts
  { id: "pc-4500", divisionBn: "চট্টগ্রাম", districtBn: "রাঙ্গামাটি", upazilaOrThanaBn: "সদর", postOfficeBn: "রাঙ্গামাটি প্রধান ডাকঘর", postCode: "4500", isHeadOffice: true },
  { id: "pc-4400", divisionBn: "চট্টগ্রাম", districtBn: "খাগড়াছড়ি", upazilaOrThanaBn: "সদর", postOfficeBn: "খাগড়াছড়ি প্রধান ডাকঘর", postCode: "4400", isHeadOffice: true },
  { id: "pc-4600", divisionBn: "চট্টগ্রাম", districtBn: "বান্দরবান", upazilaOrThanaBn: "সদর", postOfficeBn: "বান্দরবান প্রধান ডাকঘর", postCode: "4600", isHeadOffice: true },

  // --- SYLHET DIVISION ---
  { id: "pc-3100", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "সিলেট প্রধান ডাকঘর (বন্দরবাজার)", postCode: "3100", isHeadOffice: true },
  { id: "pc-3114", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "জালালাবাদ", postOfficeBn: "শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (SUST)", postCode: "3114" },
  { id: "pc-3150", divisionBn: "সিলেট", districtBn: "সিলেট", upazilaOrThanaBn: "গোয়াইনঘাট", postOfficeBn: "জাফলং ও গোয়াইনঘাট", postCode: "3150" },
  { id: "pc-3200", divisionBn: "সিলেট", districtBn: "মৌলভীবাজার", upazilaOrThanaBn: "সদর", postOfficeBn: "মৌলভীবাজার প্রধান ডাকঘর", postCode: "3200", isHeadOffice: true },
  { id: "pc-3210", divisionBn: "সিলেট", districtBn: "মৌলভীবাজার", upazilaOrThanaBn: "শ্রীমঙ্গল", postOfficeBn: "শ্রীমঙ্গল (চা বাগান অঞ্চল)", postCode: "3210" },
  { id: "pc-3300", divisionBn: "সিলেট", districtBn: "হবিগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "হবিগঞ্জ প্রধান ডাকঘর", postCode: "3300", isHeadOffice: true },
  { id: "pc-3000", divisionBn: "সিলেট", districtBn: "সুনামগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "সুনামগঞ্জ প্রধান ডাকঘর (হাওর অঞ্চল)", postCode: "3000", isHeadOffice: true },

  // --- RAJSHAHI DIVISION ---
  { id: "pc-6000", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "বোয়ালিয়া", postOfficeBn: "রাজশাহী প্রধান ডাকঘর (সাহেববাজার)", postCode: "6000", isHeadOffice: true },
  { id: "pc-6205", divisionBn: "রাজশাহী", districtBn: "রাজশাহী", upazilaOrThanaBn: "মতিহার", postOfficeBn: "রাজশাহী বিশ্ববিদ্যালয় ক্যাম্পাস (RU)", postCode: "6205" },
  { id: "pc-5800", divisionBn: "রাজশাহী", districtBn: "বগুড়া", upazilaOrThanaBn: "সদর", postOfficeBn: "বগুড়া প্রধান ডাকঘর (সাতমাথা)", postCode: "5800", isHeadOffice: true },
  { id: "pc-6600", divisionBn: "রাজশাহী", districtBn: "পাবনা", upazilaOrThanaBn: "সদর", postOfficeBn: "পাবনা প্রধান ডাকঘর", postCode: "6600", isHeadOffice: true },
  { id: "pc-6700", divisionBn: "রাজশাহী", districtBn: "সিরাজগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "সিরাজগঞ্জ প্রধান ডাকঘর", postCode: "6700", isHeadOffice: true },
  { id: "pc-6400", divisionBn: "রাজশাহী", districtBn: "নাটোর", upazilaOrThanaBn: "সদর", postOfficeBn: "নাটোর প্রধান ডাকঘর", postCode: "6400", isHeadOffice: true },
  { id: "pc-6500", divisionBn: "রাজশাহী", districtBn: "নওগাঁ", upazilaOrThanaBn: "সদর", postOfficeBn: "নওগাঁ প্রধান ডাকঘর", postCode: "6500", isHeadOffice: true },
  { id: "pc-6300", divisionBn: "রাজশাহী", districtBn: "চাঁপাইনবাবগঞ্জ", upazilaOrThanaBn: "সদর", postOfficeBn: "চাঁপাইনবাবগঞ্জ প্রধান ডাকঘর", postCode: "6300", isHeadOffice: true },
  { id: "pc-5900", divisionBn: "রাজশাহী", districtBn: "জয়পুরহাট", upazilaOrThanaBn: "সদর", postOfficeBn: "জয়পুরহাট প্রধান ডাকঘর", postCode: "5900", isHeadOffice: true },

  // --- KHULNA DIVISION ---
  { id: "pc-9000", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "সদর", postOfficeBn: "খুলনা প্রধান ডাকঘর (পিপলস গোলচত্বর)", postCode: "9000", isHeadOffice: true },
  { id: "pc-9208", divisionBn: "খুলনা", districtBn: "খুলনা", upazilaOrThanaBn: "খান জাহান আলী", postOfficeBn: "খুলনা প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (KUET)", postCode: "9208" },
  { id: "pc-7400", divisionBn: "খুলনা", districtBn: "যশোর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "যশোর প্রধান ডাকঘর (দড়াটানা)", postCode: "7400", isHeadOffice: true },
  { id: "pc-7000", divisionBn: "খুলনা", districtBn: "কুষ্টিয়া", upazilaOrThanaBn: "সদর", postOfficeBn: "কুষ্টিয়া প্রধান ডাকঘর", postCode: "7000", isHeadOffice: true },
  { id: "pc-9400", divisionBn: "খুলনা", districtBn: "সাতক্ষীরা", upazilaOrThanaBn: "সদর", postOfficeBn: "সাতক্ষীরা প্রধান ডাকঘর", postCode: "9400", isHeadOffice: true },
  { id: "pc-9300", divisionBn: "খুলনা", districtBn: "বাগেরহাট", upazilaOrThanaBn: "সদর", postOfficeBn: "বাগেরহাট প্রধান ডাকঘর (ষাটগম্বুজ)", postCode: "9300", isHeadOffice: true },

  // --- BARISHAL DIVISION ---
  { id: "pc-8200", divisionBn: "বরিশাল", districtBn: "বরিশাল", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "বরিশাল প্রধান ডাকঘর (সদর রোড)", postCode: "8200", isHeadOffice: true },
  { id: "pc-8300", divisionBn: "বরিশাল", districtBn: "ভোলা", upazilaOrThanaBn: "সদর", postOfficeBn: "ভোলা প্রধান ডাকঘর", postCode: "8300", isHeadOffice: true },
  { id: "pc-8600", divisionBn: "বরিশাল", districtBn: "পটুয়াখালী", upazilaOrThanaBn: "সদর", postOfficeBn: "পটুয়াখালী প্রধান ডাকঘর", postCode: "8600", isHeadOffice: true },
  { id: "pc-8640", divisionBn: "বরিশাল", districtBn: "পটুয়াখালী", upazilaOrThanaBn: "কুয়াকাটা", postOfficeBn: "কুয়াকাটা সমুদ্র সৈকত", postCode: "8640" },
  { id: "pc-8500", divisionBn: "বরিশাল", districtBn: "পিরোজপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "পিরোজপুর প্রধান ডাকঘর", postCode: "8500", isHeadOffice: true },

  // --- RANGPUR DIVISION ---
  { id: "pc-5400", divisionBn: "রংপুর", districtBn: "রংপুর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "রংপুর প্রধান ডাকঘর (জাহাজ কোম্পানি মোড়)", postCode: "5400", isHeadOffice: true },
  { id: "pc-5200", divisionBn: "রংপুর", districtBn: "দিনাজপুর", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "দিনাজপুর প্রধান ডাকঘর", postCode: "5200", isHeadOffice: true },
  { id: "pc-5000", divisionBn: "রংপুর", districtBn: "পঞ্চগড়", upazilaOrThanaBn: "সদর", postOfficeBn: "পঞ্চগড় প্রধান ডাকঘর (তেঁতুলিয়া সংলগ্ন)", postCode: "5000", isHeadOffice: true },
  { id: "pc-5300", divisionBn: "রংপুর", districtBn: "নীলফামারী", upazilaOrThanaBn: "সদর", postOfficeBn: "নীলফামারী প্রধান ডাকঘর (সৈয়দপুর)", postCode: "5300", isHeadOffice: true },
  { id: "pc-5600", divisionBn: "রংপুর", districtBn: "কুড়িগ্রাম", upazilaOrThanaBn: "সদর", postOfficeBn: "কুড়িগ্রাম প্রধান ডাকঘর", postCode: "5600", isHeadOffice: true },

  // --- MYMENSINGH DIVISION ---
  { id: "pc-2200", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "কোতোয়ালি", postOfficeBn: "ময়মনসিংহ প্রধান ডাকঘর (টাউনহল মোড়)", postCode: "2200", isHeadOffice: true },
  { id: "pc-2202", divisionBn: "ময়মনসিংহ", districtBn: "ময়মনসিংহ", upazilaOrThanaBn: "সদর", postOfficeBn: "বাংলাদেশ কৃষি বিশ্ববিদ্যালয় ক্যাম্পাস (BAU)", postCode: "2202" },
  { id: "pc-2100", divisionBn: "ময়মনসিংহ", districtBn: "জামালপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "জামালপুর প্রধান ডাকঘর", postCode: "2100", isHeadOffice: true },
  { id: "pc-2400", divisionBn: "ময়মনসিংহ", districtBn: "নেত্রকোণা", upazilaOrThanaBn: "সদর", postOfficeBn: "নেত্রকোণা প্রধান ডাকঘর", postCode: "2400", isHeadOffice: true },
  { id: "pc-2300", divisionBn: "ময়মনসিংহ", districtBn: "শেরপুর", upazilaOrThanaBn: "সদর", postOfficeBn: "শেরপুর প্রধান ডাকঘর", postCode: "2300", isHeadOffice: true },
];

export const POSTAGE_RATES_GUIDE = [
  {
    typeBn: "সাধারণ চিঠি (Book Post / Postcard)",
    weightBn: "২০ গ্রাম পর্যন্ত",
    govtFeeBn: "৳২.০০ (দুই টাকা)",
    deliveryTimeBn: "২ – ৪ কার্যদিবস",
    descBn: "খামে পোস্টাল স্ট্যাম্প যুক্ত করে ডাকবাক্সে ফেলা যায়।",
  },
  {
    typeBn: "রেজিস্ট্রি ডাক (Registered Post)",
    weightBn: "২০ গ্রাম পর্যন্ত (অতিরিক্ত প্রতি ২০ গ্রামে ৳২)",
    govtFeeBn: "৳৮.০০ – ৳১০.০০",
    deliveryTimeBn: "২ – ৩ কার্যদিবস",
    descBn: "স্বাক্ষর গ্রহণসহ নিরাপদ ডেলিভারি ও রসিদ প্রদান করা হয়।",
  },
  {
    typeBn: "জিইপি / ইএমএস এক্সপ্রেস কুরিয়ার (GEP Express)",
    weightBn: "৫০ গ্রাম পর্যন্ত",
    govtFeeBn: "৳৩০.০০ – ৳৫০.০০",
    deliveryTimeBn: "২৪ – ৪৮ ঘণ্টা",
    descBn: "সারাদেশে বাংলাদেশ ডাক বিভাগের দ্রুততম ট্র্যাকযোগ্য পার্সেল সার্ভিস।",
  },
  {
    typeBn: "পার্সেল ডাক (Parcel Post)",
    weightBn: "১ কেজি পর্যন্ত",
    govtFeeBn: "৳২০.০০ – ৳৩০.০০",
    deliveryTimeBn: "৩ – ৫ কার্যদিবস",
    descBn: "পণ্য, বই বা ডকুমেন্ট পাঠানোর সাশ্রয়ী সরকারি ব্যবস্থা।",
  },
];
