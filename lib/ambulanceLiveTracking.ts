// lib/ambulanceLiveTracking.ts - Emergency Ambulance Live Readiness, Dispatch & Proximity Engine

export interface LiveAmbulanceUnit {
  id: string;
  nameBn: string;
  category: "ICU_VENTILATOR" | "CARDIAC_AC" | "FREEZING" | "AIR_HELICOPTER" | "BASIC_NON_AC";
  categoryBn: string;
  baseHospitalOrAreaBn: string;
  cityDivisionBn: string;
  currentLiveStatus: "প্রস্তুত (Ready Now)" | "কল আসছে (On Call)" | "রোগী নিয়ে চলমান (In Transit)" | "স্ট্যান্ডবাই (Standby)";
  statusBadgeColor: string;
  estArrivalMins: number; // e.g. 5-10 mins
  driverOrDoctorNameBn: string;
  primaryPhone: string;
  hotlineEmergency: string;
  hasVentilator: boolean;
  hasOxygenCylinder: boolean;
  hasDefibrillator: boolean;
  fareEstimateBn: string;
}

export const LIVE_AMBULANCE_FLEET: LiveAmbulanceUnit[] = [
  {
    id: "amb-live-01",
    nameBn: "ঢাকা সেন্ট্রাল আইসিইউ ভেন্টিলেটর ইউনিট-১",
    category: "ICU_VENTILATOR",
    categoryBn: "আইসিইউ ও ভেন্টিলেটর সাপোর্ট",
    baseHospitalOrAreaBn: "শাহবাগ (পিজি ও ঢাকা মেডিকেল সংলগ্ন)",
    cityDivisionBn: "ঢাকা",
    currentLiveStatus: "প্রস্তুত (Ready Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    estArrivalMins: 7,
    driverOrDoctorNameBn: "ডা. মাহমুদ (জরুরি মেডিকেল অফিসার) ও চালক রফিক",
    primaryPhone: "01713-205555",
    hotlineEmergency: "10616",
    hasVentilator: true,
    hasOxygenCylinder: true,
    hasDefibrillator: true,
    fareEstimateBn: "ঢাকা সিটির মধ্যে ৳৩,৫০০ – ৳৫,০০০ (লাইফ সাপোর্ট সহ)",
  },
  {
    id: "amb-live-02",
    nameBn: "এভারকেয়ার অ্যাডভান্সড কার্ডিয়াক এসি অ্যাম্বুলেন্স",
    category: "CARDIAC_AC",
    categoryBn: "কার্ডিয়াক ও ট্রমা কেয়ার",
    baseHospitalOrAreaBn: "বসুন্ধরা আবাসিক এলাকা (এভারকেয়ার হাসপাতাল)",
    cityDivisionBn: "ঢাকা",
    currentLiveStatus: "প্রস্তুত (Ready Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    estArrivalMins: 10,
    driverOrDoctorNameBn: "কন্ট্রোল রুম ডিসপ্যাচ ও প্যারামেডিক টিম",
    primaryPhone: "10678",
    hotlineEmergency: "02-8431661",
    hasVentilator: true,
    hasOxygenCylinder: true,
    hasDefibrillator: true,
    fareEstimateBn: "হাসপাতাল নির্ধারিত মিটার ও দূরত্ব অনুযায়ী",
  },
  {
    id: "amb-live-03",
    nameBn: "উত্তরা ট্রমা ও জরুরি এসি অ্যাম্বুলেন্স",
    category: "CARDIAC_AC",
    categoryBn: "স্ট্যান্ডার্ড এসি অ্যাম্বুলেন্স",
    baseHospitalOrAreaBn: "উত্তরা জসীমউদ্দীন মোড় ও কুয়েত মৈত্রী হাসপাতাল",
    cityDivisionBn: "ঢাকা",
    currentLiveStatus: "প্রস্তুত (Ready Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    estArrivalMins: 5,
    driverOrDoctorNameBn: "চালক মোজাম্মেল হক",
    primaryPhone: "01711-409911",
    hotlineEmergency: "999",
    hasVentilator: false,
    hasOxygenCylinder: true,
    hasDefibrillator: false,
    fareEstimateBn: "উত্তরা ও টঙ্গী লোকাল ৳১,৫০০ – ৳২,০০০",
  },
  {
    id: "amb-live-04",
    nameBn: "ধানমন্ডি-মিরপুর লাইফলাইন আইসিইউ অ্যাম্বুলেন্স",
    category: "ICU_VENTILATOR",
    categoryBn: "আইসিইউ ও ভেন্টিলেটর সাপোর্ট",
    baseHospitalOrAreaBn: "মিরপুর ১০ গোলচত্বর ও কল্যাণপুর",
    cityDivisionBn: "ঢাকা",
    currentLiveStatus: "প্রস্তুত (Ready Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800 animate-pulse",
    estArrivalMins: 8,
    driverOrDoctorNameBn: "প্যারামেডিক তারেক ও চালক করিম",
    primaryPhone: "01911-224466",
    hotlineEmergency: "999",
    hasVentilator: true,
    hasOxygenCylinder: true,
    hasDefibrillator: true,
    fareEstimateBn: "ঢাকা শহর ৳৩,০০০ – ৳৪,৫০০",
  },
  {
    id: "amb-live-05",
    nameBn: "আল-মদিনা ডেডবডি ফ্রিজিং ক্যারিয়ার (-২০°C)",
    category: "FREEZING",
    categoryBn: "মৃতদেহ ফ্রিজিং পরিবহন",
    baseHospitalOrAreaBn: "মহাখালী আইসিডিডিআর,বি সংলগ্ন",
    cityDivisionBn: "সারাদেশ",
    currentLiveStatus: "প্রস্তুত (Ready Now)",
    statusBadgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
    estArrivalMins: 15,
    driverOrDoctorNameBn: "ম্যানেজার হাজী সোহেল",
    primaryPhone: "01712-445566",
    hotlineEmergency: "01911-332211",
    hasVentilator: false,
    hasOxygenCylinder: false,
    hasDefibrillator: false,
    fareEstimateBn: "ঢাকা থেকে জেলা পর্যায়ে কিলোমিটার প্রতি ৳৩৫ – ৳৪০",
  },
  {
    id: "amb-live-06",
    nameBn: "সাউথ এশিয়ান এয়ার অ্যাম্বুলেন্স (হেলিকপ্টার)",
    category: "AIR_HELICOPTER",
    categoryBn: "জরুরি এয়ার অ্যাম্বুলেন্স (হেলিকপ্টার)",
    baseHospitalOrAreaBn: "তেজগাঁও পুরাতন বিমানবন্দর রানওয়ে / হ্যাঙ্গার",
    cityDivisionBn: "সারাদেশ",
    currentLiveStatus: "স্ট্যান্ডবাই (Standby)",
    statusBadgeColor: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800",
    estArrivalMins: 45,
    driverOrDoctorNameBn: "ফ্লাইট ক্যাপ্টেন ও অন-বোর্ড চিফ এভিয়েশন ডক্টর",
    primaryPhone: "01713-000000",
    hotlineEmergency: "01819-223344",
    hasVentilator: true,
    hasOxygenCylinder: true,
    hasDefibrillator: true,
    fareEstimateBn: "জেলা দূরত্ব অনুযায়ী ঘণ্টাভিত্তিক চার্টার রেট",
  },
];
