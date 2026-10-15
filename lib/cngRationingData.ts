// lib/cngRationingData.ts - Government CNG Refueling Station Daily Rationing Tracker & Fuel Guide
import { getBstDate } from "./metroLiveTracking";

export interface CngStationStatus {
  isRationingActive: boolean; // true if between 5:00 PM and 9:00 PM BST
  statusTitleBn: string;
  statusBadgeColor: string;
  statusMessageBn: string;
  timeRemainingStr: string;
  nextEventTimeStr: string;
  nationalRulesBn: string[];
  hotlines: { titleBn: string; number: string }[];
}

export interface ProminentCngStation {
  id: string;
  nameBn: string;
  areaBn: string;
  cityBn: string;
  addressBn: string;
  hasAutoGasLpg: boolean;
  hasOctanePetrol: boolean;
  pressureState: "উচ্চ প্রেশার (High Pressure)" | "মাঝারি (Moderate)" | "লো প্রেশার (Low Pressure)";
  pressureColor: string;
  queueCarsEst: number;
  phone: string;
}

export function getLiveCngRationingStatus(bstDate: Date = getBstDate()): CngStationStatus {
  const hour = bstDate.getHours();
  const minute = bstDate.getMinutes();
  const totalMins = hour * 60 + minute;

  // Government Rationing window: 17:00 (5 PM = 1020 mins) to 21:00 (9 PM = 1260 mins)
  const rationingStartMins = 17 * 60; // 1020
  const rationingEndMins = 21 * 60; // 1260

  const isRationingActive = totalMins >= rationingStartMins && totalMins < rationingEndMins;

  if (isRationingActive) {
    const minsLeft = rationingEndMins - totalMins;
    const hoursLeft = Math.floor(minsLeft / 60);
    const remainderMins = minsLeft % 60;
    const timeRemainingStr = `${hoursLeft > 0 ? `${hoursLeft} ঘণ্টা ` : ""}${remainderMins} মিনিট`;

    return {
      isRationingActive: true,
      statusTitleBn: "সিএনজি রেশনিং চলছে (পাম্প বন্ধ)",
      statusBadgeColor: "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800",
      statusMessageBn:
        "সরকারি নিয়মে সান্ধ্যকালীন বিদ্যুৎ উৎপাদনের সুবিধার্থে প্রতিদিন বিকাল ৫:০০ টা থেকে রাত ৯:০০ টা পর্যন্ত সারা দেশের সকল সিএনজি স্টেশনে গ্যাস সরবরাহ বন্ধ থাকে।",
      timeRemainingStr,
      nextEventTimeStr: "আজ রাত ০৯:০০ টায় গ্যাস পুনরায় চালু হবে",
      nationalRulesBn: [
        "প্রতিদিন বিকাল ৫টা থেকে রাত ৯টা পর্যন্ত (৪ ঘণ্টা) সিএনজি সরবরাহ বাধ্যতামূলক বন্ধ।",
        "অটোগ্যাস (এলপিজি), পেট্রোল ও অকটেন ডিসপেন্সার এই সময়ে স্বাভাবিকভাবে খোলা থাকবে।",
        "সিলিন্ডার রি-টেস্টিং ছাড়া ৫ বছরের পুরোনো সিএনজি সিলিন্ডারে গ্যাস নেওয়া আইনত দণ্ডনীয়।",
        "সরকারি নির্ধারিত সিএনজি প্রতি ঘনমিটার দর ৪৩.০০ টাকা।",
      ],
      hotlines: [
        { titleBn: "তিতাস গ্যাস জরুরি কন্ট্রোল রুম", number: "16496" },
        { titleBn: "বাখরাবাদ গ্যাস হেল্পলাইন", number: "16223" },
        { titleBn: "পেট্রোবাংলা হটলাইন", number: "02-55012555" },
      ],
    };
  } else {
    // Determine time until next rationing
    let minsUntilNext = 0;
    let nextStr = "";
    if (totalMins < rationingStartMins) {
      minsUntilNext = rationingStartMins - totalMins;
      nextStr = "আজ বিকাল ০৫:০০ টা";
    } else {
      minsUntilNext = 24 * 60 - totalMins + rationingStartMins;
      nextStr = "আগামীকাল বিকাল ০৫:০০ টা";
    }
    const hoursUntil = Math.floor(minsUntilNext / 60);
    const remainderMins = minsUntilNext % 60;
    const timeRemainingStr = `${hoursUntil > 0 ? `${hoursUntil} ঘণ্টা ` : ""}${remainderMins} মিনিট`;

    return {
      isRationingActive: false,
      statusTitleBn: "গ্যাস সরবরাহ স্বাভাবিক ও চালু",
      statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
      statusMessageBn:
        "বর্তমানে দেশের সকল সিএনজি রিফুয়েলিং স্টেশনে গ্যাস সরবরাহ সচল রয়েছে। পরবর্তী রেশনিং শুরুর পূর্বে রিফুয়েলিং সম্পন্ন করে নিন।",
      timeRemainingStr,
      nextEventTimeStr: `পরবর্তী রেশনিং বন্ধ শুরু: ${nextStr}`,
      nationalRulesBn: [
        "প্রতিদিন বিকাল ৫টা থেকে রাত ৯টা পর্যন্ত (৪ ঘণ্টা) সিএনজি সরবরাহ বাধ্যতামূলক বন্ধ।",
        "অটোগ্যাস (এলপিজি), পেট্রোল ও অকটেন ডিসপেন্সার ২৪ ঘণ্টা স্বাভাবিকভাবে খোলা থাকবে।",
        "সিলিন্ডার রি-টেস্টিং ছাড়া ৫ বছরের পুরোনো সিএনজি সিলিন্ডারে গ্যাস নেওয়া আইনত দণ্ডনীয়।",
        "সরকারি নির্ধারিত সিএনজি প্রতি ঘনমিটার দর ৪৩.০০ টাকা।",
      ],
      hotlines: [
        { titleBn: "তিতাস গ্যাস জরুরি কন্ট্রোল রুম", number: "16496" },
        { titleBn: "বাখরাবাদ গ্যাস হেল্পলাইন", number: "16223" },
        { titleBn: "পেট্রোবাংলা হটলাইন", number: "02-55012555" },
      ],
    };
  }
}

// Major CNG & AutoGas stations list in Dhaka & Highways
export const PROMINENT_CNG_STATIONS: ProminentCngStation[] = [
  {
    id: "clean-fuel-kakrail",
    nameBn: "ক্লিন ফুয়েল সিএনজি ও পেট্রোল পাম্প",
    areaBn: "কাকরাইল মোড়",
    cityBn: "ঢাকা",
    addressBn: "কাকরাইল মোড়, রমনা, ঢাকা (হেয়ার রোড সংলগ্ন)",
    hasAutoGasLpg: true,
    hasOctanePetrol: true,
    pressureState: "উচ্চ প্রেশার (High Pressure)",
    pressureColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    queueCarsEst: 8,
    phone: "01711-239401",
  },
  {
    id: "sonargaon-cng-tejgaon",
    nameBn: "সোনারগাঁও সিএনজি রিফুয়েলিং স্টেশন",
    areaBn: "তেজগাঁও শিল্প এলাকা",
    cityBn: "ঢাকা",
    addressBn: "তেজগাঁও লিঙ্ক রোড, শান্তা পিনাকল সংলগ্ন",
    hasAutoGasLpg: true,
    hasOctanePetrol: true,
    pressureState: "উচ্চ প্রেশার (High Pressure)",
    pressureColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    queueCarsEst: 14,
    phone: "01713-094122",
  },
  {
    id: "trust-cng-mohakhali",
    nameBn: "ট্রাস্ট ফিলিং ও সিএনজি স্টেশন (সেনাকল্যাণ)",
    areaBn: "মহাখালী বাস টার্মিনাল সংলগ্ন",
    cityBn: "ঢাকা",
    addressBn: "মহাখালী ফ্লাইওভার সংলগ্ন, ঢাকা",
    hasAutoGasLpg: false,
    hasOctanePetrol: true,
    pressureState: "মাঝারি (Moderate)",
    pressureColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    queueCarsEst: 18,
    phone: "01769-012345",
  },
  {
    id: "southern-cng-uttara",
    nameBn: "সাউদার্ন সিএনজি ও এলপিজি অটোগ্যাস",
    areaBn: "উত্তরা আব্দুল্লাহপুর",
    cityBn: "ঢাকা",
    addressBn: "ঢাকা-ময়মনসিংহ মহাসড়ক, আব্দুল্লাহপুর বাসস্ট্যান্ড",
    hasAutoGasLpg: true,
    hasOctanePetrol: true,
    pressureState: "উচ্চ প্রেশার (High Pressure)",
    pressureColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    queueCarsEst: 20,
    phone: "01712-887733",
  },
  {
    id: "padma-express-highway-cng",
    nameBn: "পদ্মা এক্সপ্রেসওয়ে রিফুয়েলিং স্টেশন",
    areaBn: "মাওয়া টোল প্লাজা সংলগ্ন",
    cityBn: "মুন্সীগঞ্জ",
    addressBn: "ঢাকা-মাওয়া এক্সপ্রেসওয়ে, পদ্মা সেতু টোল প্লাজার ১ কিমি পূর্বে",
    hasAutoGasLpg: true,
    hasOctanePetrol: true,
    pressureState: "উচ্চ প্রেশার (High Pressure)",
    pressureColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    queueCarsEst: 6,
    phone: "01711-552233",
  },
];
