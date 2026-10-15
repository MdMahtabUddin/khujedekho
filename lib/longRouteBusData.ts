// lib/longRouteBusData.ts - Bangladesh Long Route Inter-District Buses
export interface CoachFare {
  typeBn: string;
  typeEn: string;
  fareBn: string;
  vehicleModel: string;
}

export interface LongRouteBus {
  id: string;
  operatorBn: string;
  operatorEn: string;
  routeBn: string;
  originCityBn: string;
  destinationCityBn: string;
  destinationCityEn: string;
  divisionBn: string;
  countersDhaka: string[];
  countersDestination: string[];
  coachTypes: CoachFare[];
  departureScheduleBn: string;
  durationHoursBn: string;
  highwayRouteBn: string;
  contactNumber: string;
  hotline: string;
  onlineBookingUrl: string;
  tagBn: string;
  badgeClass: string;
}

export const BANGLADESH_LONG_ROUTE_BUSES: LongRouteBus[] = [
  // 1. Green Line - Dhaka to Cox's Bazar
  {
    id: "lrb-greenline-cxb",
    operatorBn: "গ্রিন লাইন পরিবহন",
    operatorEn: "Green Line Paribahan",
    routeBn: "ঢাকা ⇋ কক্সবাজার (বিরতিহীন)",
    originCityBn: "ঢাকা",
    destinationCityBn: "কক্সবাজার",
    destinationCityEn: "Cox's Bazar",
    divisionBn: "চট্টগ্রাম",
    countersDhaka: ["পান্থপথ সেন্ট্রাল", "আরামবাগ", "সায়েদাবাদ", "রাজারবাগ", "উত্তরা"],
    countersDestination: ["ঝাউতলা প্রধান কাউন্টার", "কলাতলী বিচ সার্কেল", "লাবণী পয়েন্ট"],
    coachTypes: [
      { typeBn: "এসি স্লিপার ক্লাস (ডাবল ডেকার)", typeEn: "AC Sleeper Double Decker", fareBn: "২,২০০ – ২,৫০০ ৳", vehicleModel: "MAN Double Decker Sleeper" },
      { typeBn: "এসি মাল্টি-অ্যাক্সেল বিজনেস", typeEn: "AC Multi-Axle Business Class", fareBn: "১,৫০০ – ১,৭০০ ৳", vehicleModel: "Scania Multi-Axle K410" },
      { typeBn: "এসি ইকোনমি", typeEn: "AC Economy", fareBn: "১,১০০ – ১,৩০০ ৳", vehicleModel: "Hyundai Universe" },
    ],
    departureScheduleBn: "সকাল ৮:০০, রাত ৯:৩০, রাত ১০:০০, রাত ১১:১৫",
    durationHoursBn: "৮ – ৯ ঘণ্টা",
    highwayRouteBn: "ঢাকা-চট্টগ্রাম চারলেন হাইওয়ে ➔ চট্টগ্রাম বাইপাস ➔ কক্সবাজার লিঙ্ক রোড",
    contactNumber: "01730-060000, 02-9339623",
    hotline: "16301",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "প্রিমিয়াম স্লিপার ও স্ক্যানিয়া",
    badgeClass: "bg-emerald-600 text-white",
  },

  // 2. Ena Transport - Dhaka to Sylhet
  {
    id: "lrb-ena-sylhet",
    operatorBn: "এনা ট্রান্সপোর্ট",
    operatorEn: "Ena Transport",
    routeBn: "ঢাকা ⇋ সিলেট (কদমতলী / আম্বরখানা)",
    originCityBn: "ঢাকা",
    destinationCityBn: "সিলেট",
    destinationCityEn: "Sylhet",
    divisionBn: "সিলেট",
    countersDhaka: ["মহাখালী বাস টার্মিনাল", "আব্দুল্লাহপুর", "ফকিরাপুল", "সায়েদাবাদ"],
    countersDestination: ["কদমতলী কেন্দ্রীয় বাস টার্মিনাল", "আম্বরখানা", "সুবিদবাজার"],
    coachTypes: [
      { typeBn: "হুন্দাই এসি বিজনেস ক্লাস", typeEn: "Hyundai AC Business Class", fareBn: "১,১০০ – ১,৩০০ ৳", vehicleModel: "Hyundai Universe Noble" },
      { typeBn: "নন-এসি চেয়ার কোচ (রেগুলার)", typeEn: "Non-AC Chair Coach", fareBn: "৬৫০ – ৭৫০ ৳", vehicleModel: "Hino 1J Plus" },
    ],
    departureScheduleBn: "প্রতি ২০ মিনিট পর পর (২৪ ঘণ্টা দিন-রাত সার্ভিস)",
    durationHoursBn: "৫ – ৬ ঘণ্টা",
    highwayRouteBn: "ঢাকা-সিলেট চারলেন হাইওয়ে ➔ কাঁচপুর ➔ ভৈরব ➔ শায়েস্তাগঞ্জ ➔ সিলেট",
    contactNumber: "01869-808080, 01760-737607",
    hotline: "16578",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "প্রতি ২০ মিনিটে বাস",
    badgeClass: "bg-blue-600 text-white",
  },

  // 3. Hanif Enterprise - Dhaka to Chittagong
  {
    id: "lrb-hanif-ctg",
    operatorBn: "হানিফ এন্টারপ্রাইজ",
    operatorEn: "Hanif Enterprise",
    routeBn: "ঢাকা ⇋ চট্টগ্রাম (দামপাড়া / জিইসি)",
    originCityBn: "ঢাকা",
    destinationCityBn: "চট্টগ্রাম",
    destinationCityEn: "Chattogram",
    divisionBn: "চট্টগ্রাম",
    countersDhaka: ["আরামবাগ", "সায়েদাবাদ", "পান্থপথ", "গাবতলী", "উত্তরা"],
    countersDestination: ["দামপাড়া কেন্দ্রীয় কাউন্টার", "একে খান মোড়", "জিইসি মোড়", "সিনেমা প্যালেস"],
    coachTypes: [
      { typeBn: "ভলভো এসি মাল্টি-অ্যাক্সেল", typeEn: "Volvo AC Multi-Axle", fareBn: "১,৪০০ – ১,৬০০ ৳", vehicleModel: "Volvo B11R Multi-Axle" },
      { typeBn: "এসি এক্সক্লুসিভ", typeEn: "AC Exclusive", fareBn: "১,১০০ – ১,২০০ ৳", vehicleModel: "Hino RM2 AC" },
      { typeBn: "নন-এসি চেয়ার কোচ", typeEn: "Non-AC Deluxe", fareBn: "৬৫০ – ৭০০ ৳", vehicleModel: "Hino 1J" },
    ],
    departureScheduleBn: "সকাল ৬:০০ থেকে রাত ১২:৩০ পর্যন্ত প্রতি ১৫ মিনিট পর পর",
    durationHoursBn: "৫ – ৬ ঘণ্টা",
    highwayRouteBn: "ঢাকা-চট্টগ্রাম চারলেন এক্সপ্রেসওয়ে ➔ মেঘনা সেতু ➔ গোমতী সেতু ➔ ফেনী ➔ চট্টগ্রাম",
    contactNumber: "01713-049555, 02-9005470",
    hotline: "01713-049555",
    onlineBookingUrl: "https://busbd.com.bd",
    tagBn: "দেশের সর্ববৃহৎ বহর",
    badgeClass: "bg-rose-600 text-white",
  },

  // 4. National Travels & Desh Travels - Dhaka to Rajshahi / Chapainawabganj
  {
    id: "lrb-national-rajshahi",
    operatorBn: "ন্যাশনাল ট্রাভেলস",
    operatorEn: "National Travels",
    routeBn: "ঢাকা ⇋ রাজশাহী ⇋ চাঁপাইনবাবগঞ্জ",
    originCityBn: "ঢাকা",
    destinationCityBn: "রাজশাহী",
    destinationCityEn: "Rajshahi",
    divisionBn: "রাজশাহী",
    countersDhaka: ["কল্যাণপুর সেন্ট্রাল", "গাবতলী", "আব্দুল্লাহপুর"],
    countersDestination: ["শিরোইল বাস টার্মিনাল", "রেলগেট কাউন্টার", "চাঁপাইনবাবগঞ্জ বিশ্বরোড"],
    coachTypes: [
      { typeBn: "হুন্দাই এসি বিজনেস ক্লাস", typeEn: "Hyundai AC Business Class", fareBn: "১,১০০ – ১,৩০০ ৳", vehicleModel: "Hyundai Universe" },
      { typeBn: "নন-এসি সুপার ডিলাক্স", typeEn: "Non-AC Super Deluxe", fareBn: "৬৫০ – ৭০০ ৳", vehicleModel: "Hino 1J Plus" },
    ],
    departureScheduleBn: "সকাল ৭:০০, সকাল ৯:৩০, দুপুর ১২:০০, রাত ১০:০০, রাত ১১:৩০",
    durationHoursBn: "৫ – ৬ ঘণ্টা",
    highwayRouteBn: "ঢাকা-টাঙ্গাইল চারলেন এক্সপ্রেসওয়ে ➔ বঙ্গবন্ধু যমুনা সেতু ➔ নাটোর ➔ রাজশাহী",
    contactNumber: "01711-447545, 01711-394982",
    hotline: "01711-447545",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "রাজশাহীর এক নম্বর সার্ভিস",
    badgeClass: "bg-amber-600 text-white",
  },

  // 5. Tungipara Express / Emad - Dhaka to Khulna (via Padma Bridge)
  {
    id: "lrb-tungipara-khulna",
    operatorBn: "টুঙ্গিপাড়া এক্সপ্রেস (পদ্মা সেতু রুট)",
    operatorEn: "Tungipara Express (Padma Bridge)",
    routeBn: "ঢাকা ⇋ খুলনা (সোনারডাঙ্গা বাস টার্মিনাল)",
    originCityBn: "ঢাকা",
    destinationCityBn: "খুলনা",
    destinationCityEn: "Khulna",
    divisionBn: "খুলনা",
    countersDhaka: ["সায়েদাবাদ সেন্ট্রাল", "গুলিস্তান", "ধোলাইপাড়", "যাত্রাবাড়ী", "গাবতলী"],
    countersDestination: ["সোনারডাঙ্গা কেন্দ্রীয় বাস টার্মিনাল", "রয়েল মোড়", "দৌলতপুর"],
    coachTypes: [
      { typeBn: "এসি এক্সক্লুসিভ বিজনেস", typeEn: "AC Exclusive Business Class", fareBn: "১,১০০ – ১,৩০০ ৳", vehicleModel: "Hino AK AC" },
      { typeBn: "নন-এসি ডিলাক্স", typeEn: "Non-AC Deluxe", fareBn: "৬৫০ – ৭০০ ৳", vehicleModel: "Hino 1J" },
    ],
    departureScheduleBn: "ভোর ৫:০০ থেকে রাত ১১:০০ পর্যন্ত প্রতি ৩০ মিনিট পর পর",
    durationHoursBn: "৩.৫ – ৪ ঘণ্টা (পদ্মা সেতু দিয়ে দ্রুততম)",
    highwayRouteBn: "ঢাকা-মাওয়া জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমান এক্সপ্রেসওয়ে ➔ পদ্মা সেতু ➔ ভাঙ্গা ➔ গোপালগঞ্জ ➔ খুলনা",
    contactNumber: "01712-882233, 01914-001122",
    hotline: "01712-882233",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "পদ্মা সেতু হয়ে ৩.৫ ঘণ্টায়",
    badgeClass: "bg-teal-600 text-white",
  },

  // 6. Sakura Paribahan - Dhaka to Barishal / Kuakata (via Padma Bridge)
  {
    id: "lrb-sakura-barishal",
    operatorBn: "সাকুরা পরিবহন (পদ্মা সেতু রুট)",
    operatorEn: "Sakura Paribahan (Padma Bridge)",
    routeBn: "ঢাকা ⇋ বরিশাল ⇋ কুয়াকাটা (সমুদ্র সৈকত)",
    originCityBn: "ঢাকা",
    destinationCityBn: "বরিশাল / কুয়াকাটা",
    destinationCityEn: "Barishal / Kuakata",
    divisionBn: "বরিশাল",
    countersDhaka: ["সায়েদাবাদ", "যাত্রাবাড়ী", "গাবতলী", "গুলিস্তান"],
    countersDestination: ["নথুল্লাবাদ কেন্দ্রীয় বাস টার্মিনাল", "রুপাতলী", "পটুয়াখালী", "কুয়াকাটা সৈকত জিরো পয়েন্ট"],
    coachTypes: [
      { typeBn: "এসি বিজনেস ক্লাস (কুয়াকাটা ডিরেক্ট)", typeEn: "AC Business Class Direct", fareBn: "১,২০০ – ১,৪০০ ৳", vehicleModel: "Hyundai AC" },
      { typeBn: "নন-এসি চেয়ার কোচ", typeEn: "Non-AC Deluxe", fareBn: "৫৫০ – ৬৫০ ৳", vehicleModel: "Hino 1J" },
    ],
    departureScheduleBn: "সকাল ৬:৩০, সকাল ৮:০০, দুপুর ২:০০, রাত ১০:৩০, রাত ১১:৪৫",
    durationHoursBn: "বরিশাল ৩ ঘণ্টা • কুয়াকাটা ৫.৫ ঘণ্টা",
    highwayRouteBn: "ঢাকা-মাওয়া এক্সপ্রেসওয়ে ➔ পদ্মা সেতু ➔ ভাঙ্গা ➔ বরিশাল ➔ পায়রা সেতু ➔ কুয়াকাটা",
    contactNumber: "01729-556677, 01711-234567",
    hotline: "01729-556677",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "বরিশাল ও কুয়াকাটা এক্সপ্রেস",
    badgeClass: "bg-pink-600 text-white",
  },

  // 7. Shyamoli NR Travels - Dhaka to Rangpur / Dinajpur / Bogura
  {
    id: "lrb-shyamoli-rangpur",
    operatorBn: "শ্যামলী এন আর ট্রাভেলস",
    operatorEn: "Shyamoli NR Travels",
    routeBn: "ঢাকা ⇋ বগুড়া ⇋ রংপুর ⇋ দিনাজপুর",
    originCityBn: "ঢাকা",
    destinationCityBn: "রংপুর / দিনাজপুর",
    destinationCityEn: "Rangpur / Dinajpur",
    divisionBn: "রংপুর",
    countersDhaka: ["কল্যাণপুর", "গাবতলী", "আব্দুল্লাহপুর", "মহাখালী"],
    countersDestination: ["বগুড়া চারমাথা", "রংপুর কামারপাড়া বাস টার্মিনাল", "দিনাজপুর বালুবাড়ি"],
    coachTypes: [
      { typeBn: "ভলভো এসি মাল্টি-অ্যাক্সেল", typeEn: "Volvo AC Multi-Axle", fareBn: "১,৩০০ – ১,৫০০ ৳", vehicleModel: "Volvo B11R" },
      { typeBn: "নন-এসি ডিলাক্স", typeEn: "Non-AC Chair Coach", fareBn: "৭০০ – ৮০০ ৳", vehicleModel: "Hino 1J Plus" },
    ],
    departureScheduleBn: "সকাল ৮:০০, সকাল ১০:৩০, দুপুর ১২:০০, রাত ৯:০০, রাত ১০:০০, রাত ১১:৩০",
    durationHoursBn: "৬ – ৮ ঘণ্টা",
    highwayRouteBn: "ঢাকা ➔ টাঙ্গাইল ➔ বঙ্গবন্ধু যমুনা সেতু ➔ সিরাজগঞ্জ ➔ বগুড়া ➔ রংপুর",
    contactNumber: "01711-131313, 02-9003310",
    hotline: "16323",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "উত্তরবঙ্গের বিশ্বস্ত বাহন",
    badgeClass: "bg-indigo-600 text-white",
  },

  // 8. Saudia Air Con - Dhaka to Cox's Bazar / Bandarban
  {
    id: "lrb-saudia-bandarban",
    operatorBn: "সৌদিয়া এয়ারকন",
    operatorEn: "Saudia Air Con",
    routeBn: "ঢাকা ⇋ চট্টগ্রাম ⇋ বান্দরবান / কক্সবাজার",
    originCityBn: "ঢাকা",
    destinationCityBn: "বান্দরবান",
    destinationCityEn: "Bandarban",
    divisionBn: "চট্টগ্রাম",
    countersDhaka: ["আরামবাগ সেন্ট্রাল", "সায়েদাবাদ", "পান্থপথ"],
    countersDestination: ["বান্দরবান বাস টার্মিনাল", "হিল ভিউ মোড়"],
    coachTypes: [
      { typeBn: "মার্সিডিজ-বেঞ্জ এসি ক্লাস", typeEn: "Mercedes-Benz AC Coach", fareBn: "১,৩০০ – ১,৫০০ ৳", vehicleModel: "Mercedes-Benz OH 1621" },
      { typeBn: "নন-এসি ইকোনমি", typeEn: "Non-AC Deluxe", fareBn: "৭৫০ – ৮০০ ৳", vehicleModel: "Hino 1J" },
    ],
    departureScheduleBn: "সকাল ৮:৩০, রাত ১০:০০, রাত ১১:০০",
    durationHoursBn: "৭.৫ – ৮.৫ ঘণ্টা",
    highwayRouteBn: "ঢাকা ➔ চট্টগ্রাম হাইওয়ে ➔ চন্দনাইশ ➔ কেরানীহাট ➔ বান্দরবান",
    contactNumber: "01711-720890, 01919-654876",
    hotline: "01711-720890",
    onlineBookingUrl: "https://busbd.com.bd",
    tagBn: "বান্দরবান পাহাড়ি রুট স্পেশাল",
    badgeClass: "bg-purple-600 text-white",
  },

  // 9. Desh Travels - Dhaka to Benapole / Kolkata Route
  {
    id: "lrb-desh-benapole",
    operatorBn: "দেশ ট্রাভেলস (পদ্মা সেতু রুট)",
    operatorEn: "Desh Travels (Padma Bridge)",
    routeBn: "ঢাকা ⇋ যশোর ⇋ বেনাপোল (ভারত বর্ডার)",
    originCityBn: "ঢাকা",
    destinationCityBn: "বেনাপোল (ভারত সীমান্ত)",
    destinationCityEn: "Benapole",
    divisionBn: "খুলনা",
    countersDhaka: ["কমলাপুর", "আরামবাগ", "সায়েদাবাদ", "কল্যাণপুর"],
    countersDestination: ["যশোর মনিহার", "বেনাপোল আন্তর্জাতিক চেকপোস্ট"],
    coachTypes: [
      { typeBn: "হুন্দাই এসি ক্লাস", typeEn: "Hyundai AC Class", fareBn: "১,১০০ – ১,৩০০ ৳", vehicleModel: "Hyundai Universe" },
      { typeBn: "নন-এসি চেয়ার কোচ", typeEn: "Non-AC Deluxe", fareBn: "৬৫০ – ৭৫০ ৳", vehicleModel: "Hino 1J" },
    ],
    departureScheduleBn: "সকাল ৭:০০, রাত ১১:০০, রাত ১১:৪৫",
    durationHoursBn: "৪.৫ – ৫ ঘণ্টা (পদ্মা সেতু হয়ে)",
    highwayRouteBn: "ঢাকা ➔ পদ্মা সেতু ➔ ভাঙ্গা ➔ নড়াইল ➔ যশোর ➔ বেনাপোল বর্ডার",
    contactNumber: "01762-684400, 01762-684401",
    hotline: "01762-684400",
    onlineBookingUrl: "https://www.shohoz.com/bus-tickets",
    tagBn: "বেনাপোল ও কলকাতা যাত্রী স্পেশাল",
    badgeClass: "bg-cyan-600 text-white",
  },
];
