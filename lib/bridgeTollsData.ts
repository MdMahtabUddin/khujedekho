// lib/bridgeTollsData.ts - Major Bridges, Elevated Expressways and Tunnels Toll Rates in Bangladesh
export interface TollFacility {
  id: string;
  name: string;
  nameBn: string;
  typeBn: string;
  locationBn: string;
  connectingRouteBn: string;
  lengthKm: string;
  tollOperatorBn: string;
  rates: {
    vehicleTypeBn: string;
    rateTk: number | string;
    noteBn?: string;
  }[];
  prohibitedVehiclesBn: string;
  paymentMethodsBn: string[];
}

export const bangladeshTollFacilities: TollFacility[] = [
  {
    id: "padma-bridge",
    name: "Padma Multipurpose Bridge",
    nameBn: "পদ্মা বহুমুখী সেতু",
    typeBn: "মেগা সেতু",
    locationBn: "মাওয়া (মুন্সীগঞ্জ) ⇋ জাজিরা (শরীয়তপুর)",
    connectingRouteBn: "ঢাকা-মাওয়া-ভাঙ্গা এক্সপ্রেসওয়ে (দক্ষিণাঞ্চলের ২১ জেলার প্রধান প্রবেশপথ)",
    lengthKm: "৬.১৫ কিমি",
    tollOperatorBn: "বাংলাদেশ সেতু কর্তৃপক্ষ (BBA)",
    rates: [
      { vehicleTypeBn: "মোটরসাইকেল", rateTk: 100, noteBn: "নির্ধারিত লেন ও সর্বোচ্চ গতি ৬০ কিমি/ঘণ্টা" },
      { vehicleTypeBn: "কার / জিপ", rateTk: 750, noteBn: "ব্যক্তিগত হালকা যানবাহন" },
      { vehicleTypeBn: "পিকআপ ভ্যান", rateTk: 1200, noteBn: "পণ্যবাহী হালকা যান" },
      { vehicleTypeBn: "মাইক্রোবাস", rateTk: 1300, noteBn: "যাত্রীবাহী মাইক্রোবাস" },
      { vehicleTypeBn: "ছোট বাস (৩১ আসন বা কম)", rateTk: 1400 },
      { vehicleTypeBn: "মাঝারি বাস (৩২ আসন বা বেশি)", rateTk: 2000 },
      { vehicleTypeBn: "বড় বাস (৩ এক্সেল)", rateTk: 2400 },
      { vehicleTypeBn: "ছোট ট্রাক (৫ টন পর্যন্ত)", rateTk: 1600 },
      { vehicleTypeBn: "মাঝারি ট্রাক (৫ থেকে ৮ টন)", rateTk: 2100 },
      { vehicleTypeBn: "মাঝারি ট্রাক (৮ থেকে ১১ টন)", rateTk: 2800 },
      { vehicleTypeBn: "বড় ট্রাক (৩ এক্সেল)", rateTk: 5500 },
      { vehicleTypeBn: "ট্রেইলার (৪ এক্সেল বা তদূর্ধ্ব)", rateTk: "৬,০০০ + অতিরিক্ত এক্সেল প্রতি ১,৫০০" }
    ],
    prohibitedVehiclesBn: "পায়ে চালিত ভ্যান, রিকশা, ব্যাটারিচালিত ইজিবাইক, বাইসাইকেল এবং হেঁটে পারাপার সম্পূর্ণ নিষিদ্ধ।",
    paymentMethodsBn: ["নগদ টাকা (Cash)", "ইটিসি আরএফআইডি ফাস্ট ট্যাগ (ETC FastPass Touch & Go)"]
  },
  {
    id: "dhaka-elevated-expressway",
    name: "Dhaka Elevated Expressway",
    nameBn: "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে",
    typeBn: "দ্রুতগতির উড়াল মহাসড়ক",
    locationBn: "কাওয়ালী / এয়ারপোর্ট ⇋ কুড়িল ⇋ বনানী ⇋ তেজগাঁও (ফার্মগেট)",
    connectingRouteBn: "বিমানবন্দর থেকে ফার্মগেট ইন্দিরা রোড (সরাসরি ১০-১২ মিনিটে যানজটহীন যাতায়াত)",
    lengthKm: "১১.৫ কিমি (প্রথম ধাপ)",
    tollOperatorBn: "ফার্স্ট ঢাকা এলিভেটেড এক্সপ্রেসওয়ে কোম্পানি লিমিটেড",
    rates: [
      { vehicleTypeBn: "কার, ট্যাক্সি, জিপ, এসইউভি, মাইক্রোবাস ও পিকআপ (ক্যাটাগরি-১)", rateTk: 80, noteBn: "হালকা ৪ চাকার সাধারণ যানবাহন" },
      { vehicleTypeBn: "মাঝারি ট্রাক (৬ চাকা পর্যন্ত, ক্যাটাগরি-২)", rateTk: 320, noteBn: "মাঝারি পণ্যবাহী যানবাহন" },
      { vehicleTypeBn: "বড় ট্রাক (৬ চাকার অধিক, ক্যাটাগরি-৩)", rateTk: 400, noteBn: "ভারী পণ্যবাহী যানবাহন" },
      { vehicleTypeBn: "সব ধরণের বাস (১৬ আসন বা তদূর্ধ্ব, ক্যাটাগরি-৪)", rateTk: 160, noteBn: "সিটি ও দূরপাল্লার বাস" }
    ],
    prohibitedVehiclesBn: "মোটরসাইকেল, সিএনজি অটোরিকশা, সাইকেল ও ৩ চাকার যেকোনো যান সম্পূর্ণ নিষিদ্ধ।",
    paymentMethodsBn: ["নগদ টাকা (ক্যাশ)", "স্বয়ংক্রিয় টি-পাস (T-Pass) আরএফআইডি কার্ড"]
  },
  {
    id: "karnafuli-tunnel",
    name: "Bangabandhu Sheikh Mujibur Rahman Tunnel",
    nameBn: "বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেল (কর্ণফুলী টানেল)",
    typeBn: "নদীর তলদেশের আন্ডারওয়াটার টানেল",
    locationBn: "পতেঙ্গা (চট্টগ্রাম শহর) ⇋ আনোয়ারা",
    connectingRouteBn: "চট্টগ্রাম বিমানবন্দর রোড থেকে আনোয়ারা-কক্সবাজার বিকল্প মহাসড়ক",
    lengthKm: "৩.৩২ কিমি",
    tollOperatorBn: "বাংলাদেশ সেতু কর্তৃপক্ষ (BBA)",
    rates: [
      { vehicleTypeBn: "কার ও জিপ", rateTk: 200 },
      { vehicleTypeBn: "পিকআপ ভ্যান", rateTk: 200 },
      { vehicleTypeBn: "মাইক্রোবাস", rateTk: 250 },
      { vehicleTypeBn: "ছোট বাস (৩১ আসন বা কম)", rateTk: 300 },
      { vehicleTypeBn: "বড় বাস (৩২ আসন বা বেশি)", rateTk: 400 },
      { vehicleTypeBn: "ছোট ট্রাক (৫ টন পর্যন্ত)", rateTk: 400 },
      { vehicleTypeBn: "মাঝারি ট্রাক (৫ থেকে ৮ টন)", rateTk: 500 },
      { vehicleTypeBn: "মাঝারি ট্রাক (৮ থেকে ১১ টন)", rateTk: 600 },
      { vehicleTypeBn: "ট্রেইলার", rateTk: "১,০০০ + অতিরিক্ত এক্সেল প্রতি ২০০" }
    ],
    prohibitedVehiclesBn: "মোটরসাইকেল ও ৩ চাকার যান সম্পূর্ণ নিষিদ্ধ। সর্বোচ্চ অনুমোদিত গতি ৬০ কিমি/ঘণ্টা।",
    paymentMethodsBn: ["নগদ ক্যাশ", "স্মার্ট ইলেকট্রনিক টোল সিস্টেম (ETC)"]
  },
  {
    id: "jamuna-bridge",
    name: "Bangabandhu Jamuna Bridge",
    nameBn: "বঙ্গবন্ধু যমুনা বহুমুখী সেতু",
    typeBn: "যমুনা নদী সংযোগ সেতু",
    locationBn: "ভূঞাপুর (টাঙ্গাইল) ⇋ সিরাজগঞ্জ",
    connectingRouteBn: "ঢাকা ⇋ উত্তরবঙ্গ (১৬ জেলা) প্রধান যোগাযোগ মহাসড়ক",
    lengthKm: "৪.৮ কিমি",
    tollOperatorBn: "বাংলাদেশ সেতু কর্তৃপক্ষ",
    rates: [
      { vehicleTypeBn: "মোটরসাইকেল", rateTk: 50 },
      { vehicleTypeBn: "কার ও জিপ", rateTk: 550 },
      { vehicleTypeBn: "মাইক্রোবাস ও পিকআপ", rateTk: 600 },
      { vehicleTypeBn: "ছোট বাস", rateTk: 750 },
      { vehicleTypeBn: "বড় বাস", rateTk: 1000 },
      { vehicleTypeBn: "মাঝারি ট্রাক", rateTk: 1250 },
      { vehicleTypeBn: "বড় ট্রাক (৩ এক্সেল)", rateTk: 1600 }
    ],
    prohibitedVehiclesBn: "ধীরগতির রিকশা ও পথচারী হাঁটা নিষিদ্ধ।",
    paymentMethodsBn: ["নগদ ক্যাশ", "ফাস্টট্যাগ আরএফআইডি ট্যাগ লেন"]
  }
];
