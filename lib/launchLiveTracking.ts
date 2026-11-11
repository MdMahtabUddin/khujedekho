// lib/launchLiveTracking.ts - Real-Time Dynamic Riverine Launch Tracking Engine for Bangladesh Waterways
export interface LaunchLiveStop {
  stopNameBn: string;
  stopNameEn: string;
  distanceKm: number;
  scheduledTimeStr: string;
  isPassed: boolean;
  isCurrent: boolean;
}

export interface LaunchCabinInfo {
  typeBn: string;
  typeEn: string;
  fareBn: string;
  fareEn: string;
  availabilityBn: "উপলব্ধ" | "সীমিত আসন" | "বুকড";
  availabilityEn: "Available" | "Limited Seats" | "Sold Out";
  colorClass: string;
}

export interface DynamicLaunchTracking {
  id: string;
  vesselNameBn: string;
  vesselNameEn: string;
  routeBn: string;
  routeEn: string;
  departurePointBn: string;
  departurePointEn: string;
  destinationBn: string;
  destinationEn: string;
  departureTimeStr: string;
  expectedArrivalTimeStr: string;
  currentRiverLocationBn: string;
  currentRiverLocationEn: string;
  liveSpeedKnots: number;
  liveSpeedKmH: number;
  progressPercent: number;
  liveStatusBn: "ঘাট ছাড়ার প্রস্তুতি" | "নদীতে দ্রুতগতিতে চলমান" | "মধ্যবর্তী ঘাটে নোঙর" | "গন্তব্যে পৌঁছার প্রস্তুতি";
  liveStatusEn: "Boarding at Terminal" | "Cruising River Channel" | "At Transit Ghat" | "Arriving Destination";
  liveStatusColor: string;
  nextStoppageBn: string;
  nextStoppageEn: string;
  etaNextStopBn: string;
  etaNextStopEn: string;
  riverDepthWarning: "safe" | "caution" | "hazard";
  passengerCapacity: number;
  contactNumber: string;
  stoppages: LaunchLiveStop[];
  cabins: LaunchCabinInfo[];
  onlineBookingUrl: string;
  serviceCategory: "night_luxury" | "day_highspeed" | "biwtc_steamer" | "tourist_cruise";
  direction: "up" | "down";
  directionNameBn: string;
  directionNameEn: string;
}

// Master list of all major Bangladesh Passenger Launches
export const BANGLADESH_LAUNCH_DATABASE = [
  // 1. MV Manami - Barishal VIP Luxury
  {
    id: "mv-manami",
    vesselNameBn: "এমভি মানামী",
    vesselNameEn: "MV Manami",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 3",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.75, // 8:45 PM
    durationHours: 8.5,
    passengerCapacity: 1250,
    contactNumber: "01712-488820, 01713-982144",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি সুইট (প্রেসিডেন্সিয়াল)", typeEn: "VIP Presidential Suite", fareBn: "৮,৫০০ ৳", fareEn: "৳ 8,500", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক টিকিট", typeEn: "Regular Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "ধলেশ্বরী মোহনা (মুন্সীগঞ্জ)", nameEn: "Dhaleshwari Junction", km: 28 },
      { nameBn: "মেঘনা মোহনা (চাঁদপুর সংকেত বয়া)", nameEn: "Meghna Junction (Chandpur)", km: 68 },
      { nameBn: "হিজলা চ্যানেল", nameEn: "Hijla Channel", km: 115 },
      { nameBn: "মেহেন্দিগঞ্জ সংযোগ", nameEn: "Mehendiganj Link", km: 140 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 2. MV Parabat 12 - Barishal Mega Cruiser
  {
    id: "mv-parabat-12",
    vesselNameBn: "এমভি পারাবত-১২",
    vesselNameEn: "MV Parabat 12",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ২ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 2",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.0, // 9:00 PM
    durationHours: 8.25,
    passengerCapacity: 1450,
    contactNumber: "01711-344211, 01712-112233",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ফ্যামিলি কেবিন", typeEn: "VIP Family Cabin", fareBn: "৬,৫০০ ৳", fareEn: "৳ 6,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "সাধারণ ডেক টিকিট", typeEn: "Regular Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "ষাটনল মেঘনা সংযোগ", nameEn: "Shatnol Meghna Junction", km: 55 },
      { nameBn: "চাঁদপুর তিন নদীর মোহনা", nameEn: "Chandpur Estuary", km: 70 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 118 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 3. MV Sundarban 16 - Patuakhali & Barishal
  {
    id: "mv-sundarban-16",
    vesselNameBn: "এমভি সুন্দরবন-১৬",
    vesselNameEn: "MV Sundarban 16",
    routeBn: "ঢাকা ⇋ পটুয়াখালী (বগা ঘাট হয়ে)",
    routeEn: "Dhaka ⇋ Patuakhali (via Boga Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ১ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 1",
    destinationBn: "পটুয়াখালী লঞ্চ ঘাট",
    destinationEn: "Patuakhali River Port",
    baseDepartureHour: 19.5, // 7:30 PM
    durationHours: 10.5,
    passengerCapacity: 1300,
    contactNumber: "01713-982144, 01711-889900",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ডিলাক্স কেবিন", typeEn: "VIP Deluxe Cabin", fareBn: "৭,০০০ ৳", fareEn: "৳ 7,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৭০০ ৳", fareEn: "৳ 2,700", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক টিকিট", typeEn: "Regular Deck Class", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর তিন নদী মোহনা", nameEn: "Chandpur Estuary", km: 70 },
      { nameBn: "তেঁতুলিয়া নদী", nameEn: "Tentulia River", km: 140 },
      { nameBn: "বগা ঘাট", nameEn: "Boga Ghat", km: 180 },
      { nameBn: "পটুয়াখালী লঞ্চ ঘাট", nameEn: "Patuakhali Launch Ghat", km: 215 },
    ]
  },

  // 4. MV Kirtankhola 10 - Barishal
  {
    id: "mv-kirtankhola-10",
    vesselNameBn: "এমভি কীর্তনখোলা-১০",
    vesselNameEn: "MV Kirtankhola 10",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 4",
    destinationBn: "বরিশাল নদীবন্দর",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.5, // 8:30 PM
    durationHours: 8.5,
    passengerCapacity: 1200,
    contactNumber: "01712-654321",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি স্যুট", typeEn: "VIP Suite", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর সংকেত বয়া", nameEn: "Chandpur Buoy", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "কীর্তনখোলা নদী মোহনা", nameEn: "Kirtankhola River Junction", km: 155 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 5. MV Farhan 7 - Hatiya & Betua (Bhola)
  {
    id: "mv-farhan-7",
    vesselNameBn: "এমভি ফারহান-৭",
    vesselNameEn: "MV Farhan 7",
    routeBn: "ঢাকা ⇋ বেতুয়া ⇋ হাতিয়া (নলচিরা ঘাট)",
    routeEn: "Dhaka ⇋ Betua ⇋ Hatiya (Nalchira)",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "হাতিয়া নলচিরা ঘাট",
    destinationEn: "Hatiya Nalchira Ghat",
    baseDepartureHour: 18.5, // 6:30 PM
    durationHours: 12.0,
    passengerCapacity: 1100,
    contactNumber: "01711-233445",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৮০০ ৳", fareEn: "৳ 2,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক টিকিট", typeEn: "Regular Deck Class", fareBn: "৪৫০ ৳", fareEn: "৳ 450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 70 },
      { nameBn: "রামগতি চ্যানেল", nameEn: "Ramgati Channel", km: 130 },
      { nameBn: "বেতুয়া ঘাট (চরফ্যাশন)", nameEn: "Betua Ghat (Char Fasson)", km: 195 },
      { nameBn: "হাতিয়া নলচিরা ঘাট", nameEn: "Hatiya Nalchira Ghat", km: 250 },
    ]
  },

  // 6. MV Tasrif 4 - Monpura & Char Fasson
  {
    id: "mv-tasrif-4",
    vesselNameBn: "এমভি তাশরিফ-৪",
    vesselNameEn: "MV Tasrif 4",
    routeBn: "ঢাকা ⇋ মনপুরা ⇋ চরফ্যাশন",
    routeEn: "Dhaka ⇋ Monpura ⇋ Char Fasson",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 6",
    destinationBn: "মনপুরা রামনেওয়াজ ঘাট",
    destinationEn: "Monpura Ramnewaz Ghat",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 12.5,
    passengerCapacity: 1050,
    contactNumber: "01712-990011",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৪২০ ৳", fareEn: "৳ 420", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 70 },
      { nameBn: "তজুমদ্দিন ঘাট", nameEn: "Tazumuddin Ghat", km: 165 },
      { nameBn: "মনপুরা রামনেওয়াজ ঘাট", nameEn: "Monpura Ramnewaz Ghat", km: 230 },
    ]
  },

  // 7. MV Karnaphuli 12 - Bhola Ilisha Ghat
  {
    id: "mv-karnaphuli-12",
    vesselNameBn: "এমভি কর্ণফুলী-১২",
    vesselNameEn: "MV Karnaphuli 12",
    routeBn: "ঢাকা ⇋ ভোলা (ইলিশা ঘাট)",
    routeEn: "Dhaka ⇋ Bhola (Ilisha Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ৭ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 7",
    destinationBn: "ভোলা ইলিশা লঞ্চ ঘাট",
    destinationEn: "Bhola Ilisha Launch Ghat",
    baseDepartureHour: 20.0, // 8:00 PM
    durationHours: 6.5,
    passengerCapacity: 1150,
    contactNumber: "01713-339245",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি সুইট", typeEn: "VIP Suite", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,২০০ ৳", fareEn: "৳ 1,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩০০ ৳", fareEn: "৳ 300", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর তিন নদীর মোহনা", nameEn: "Chandpur Estuary", km: 68 },
      { nameBn: "ভোলা ইলিশা লঞ্চ ঘাট", nameEn: "Bhola Ilisha Ghat", km: 135 },
    ]
  },

  // 8. MV Sonartori 7 - Dhaka to Chandpur High-Speed Day Launch
  {
    id: "mv-sonartori-7",
    vesselNameBn: "এমভি সোনার তরী-৭",
    vesselNameEn: "MV Sonartori 7",
    routeBn: "ঢাকা ⇋ চাঁদপুর (হাইস্পিড ডে সার্ভিস)",
    routeEn: "Dhaka ⇋ Chandpur (High-Speed Day)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 10.5, // 10:30 AM
    durationHours: 3.25,
    passengerCapacity: 750,
    contactNumber: "01711-456789",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি বিজনেস চেয়ার", typeEn: "AC Business Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ নন-এসি চেয়ার", typeEn: "Non-AC Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "ফতুল্লা", nameEn: "Fatullah", km: 12 },
      { nameBn: "মুন্সীগঞ্জ লঞ্চ ঘাট", nameEn: "Munshiganj Launch Ghat", km: 28 },
      { nameBn: "মোহনপুর", nameEn: "Mohanpur", km: 50 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 9. MV Mayur 7 - Dhaka to Chandpur High-Speed
  {
    id: "mv-mayur-7",
    vesselNameBn: "এমভি ময়ূর-৭",
    vesselNameEn: "MV Mayur 7",
    routeBn: "ঢাকা ⇋ চাঁদপুর (সরাসরি দ্রুতগামী)",
    routeEn: "Dhaka ⇋ Chandpur (Direct Express)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 14.0, // 2:00 PM
    durationHours: 3.25,
    passengerCapacity: 700,
    contactNumber: "01712-334455",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি বিজনেস চেয়ার", typeEn: "AC Business Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ নন-এসি চেয়ার", typeEn: "Non-AC Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ ঘাট", nameEn: "Munshiganj Ghat", km: 28 },
      { nameBn: "মতলব", nameEn: "Matlab", km: 52 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 10. Green Line Water Bus - Dhaka to Barishal Day Catamaran
  {
    id: "greenline-waterbus",
    vesselNameBn: "গ্রিন লাইন ওয়াটার বাস (ক্যাটামারান)",
    vesselNameEn: "Green Line Water Bus (Catamaran)",
    routeBn: "ঢাকা ⇋ বরিশাল (দিনের দ্রুততম নৌযান)",
    routeEn: "Dhaka ⇋ Barishal (Day Catamaran)",
    departurePointBn: "সদরঘাট লালকুঠি ঘাট",
    departurePointEn: "Sadarghat Lalkuthi Ghat",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 8.0, // 8:00 AM
    durationHours: 5.5,
    passengerCapacity: 600,
    contactNumber: "01730-060000, 16301",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি বিজনেস ক্লাস চেয়ার", typeEn: "AC Business Class Seat", fareBn: "১,২০০ ৳", fareEn: "৳ 1,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ইকোনমি চেয়ার", typeEn: "AC Economy Seat", fareBn: "৯০০ ৳", fareEn: "৳ 900", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ সংযোগ", nameEn: "Munshiganj Link", km: 30 },
      { nameBn: "চাঁদপুর তিন নদীর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "হিজলা মোহনা", nameEn: "Hijla Junction", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর ঘাট", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 11. BIWTC MV Madhumati - National Luxury River Cruiser
  {
    id: "biwtc-madhumati",
    vesselNameBn: "বিআইডব্লিউটিসি এমভি মধুমতী",
    vesselNameEn: "BIWTC MV Madhumati",
    routeBn: "ঢাকা ⇋ চাঁদপুর ⇋ বরিশাল ⇋ মোড়েলগঞ্জ",
    routeEn: "Dhaka ⇋ Chandpur ⇋ Barishal ⇋ Morelganj",
    departurePointBn: "সদরঘাট বিআইডব্লিউটিসি ঘাট",
    departurePointEn: "Sadarghat BIWTC Terminal",
    destinationBn: "মোড়েলগঞ্জ / বরিশাল ঘাট",
    destinationEn: "Barishal / Morelganj Port",
    baseDepartureHour: 19.0, // 7:00 PM
    durationHours: 14.0,
    passengerCapacity: 850,
    contactNumber: "02-9559779, 16111",
    onlineBookingUrl: "https://biwtc.gov.bd",
    serviceCategory: "biwtc_steamer" as const,
    cabins: [
      { typeBn: "প্রথম শ্রেণি ভিআইপি কেবিন", typeEn: "1st Class VIP Cabin", fareBn: "৪,৫০০ ৳", fareEn: "৳ 4,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "দ্বিতীয় শ্রেণি কেবিন", typeEn: "2nd Class Cabin", fareBn: "২,০০০ ৳", fareEn: "৳ 2,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "General Deck Ticket", fareBn: "৩২০ ৳", fareEn: "৳ 320", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর ঘাট", nameEn: "Chandpur Ghat", km: 68 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
      { nameBn: "ঝালকাঠি", nameEn: "Jhalakathi", km: 210 },
      { nameBn: "পিরোজপুর হুলারহাট", nameEn: "Hularhat (Pirojpur)", km: 255 },
      { nameBn: "মোড়েলগঞ্জ ঘাট", nameEn: "Morelganj Ghat", km: 310 },
    ]
  },

  // 12. MV Parabat 9 - Barishal
  {
    id: "mv-parabat-9",
    vesselNameBn: "এমভি পারাবত-৯",
    vesselNameEn: "MV Parabat 9",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ২ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 2",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.5, // 8:30 PM
    durationHours: 8.5,
    passengerCapacity: 1200,
    contactNumber: "01711-344211, 01712-112233",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর সংকেত বয়া", nameEn: "Chandpur Buoy", km: 68 },
      { nameBn: "হিজলা মোহনা", nameEn: "Hijla Junction", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 13. MV Parabat 11 - Barishal
  {
    id: "mv-parabat-11",
    vesselNameBn: "এমভি পারাবত-১১",
    vesselNameEn: "MV Parabat 11",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ২ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 2",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.25, // 9:15 PM
    durationHours: 8.25,
    passengerCapacity: 1350,
    contactNumber: "01711-344211",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ডিলাক্স কেবিন", typeEn: "VIP Deluxe Cabin", fareBn: "৭,০০০ ৳", fareEn: "৳ 7,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "ধলেশ্বরী মোহনা", nameEn: "Dhaleshwari Junction", km: 28 },
      { nameBn: "চাঁদপুর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "হিজলা সংযোগ", nameEn: "Hijla Link", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 14. MV Parabat 18 - Barishal
  {
    id: "mv-parabat-18",
    vesselNameBn: "এমভি পারাবত-১৮",
    vesselNameEn: "MV Parabat 18",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ২ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 2",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.5, // 9:30 PM
    durationHours: 8.0,
    passengerCapacity: 1400,
    contactNumber: "01711-344211",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি প্রেসিডেন্সিয়াল স্যুট", typeEn: "VIP Presidential Suite", fareBn: "৮,০০০ ৳", fareEn: "৳ 8,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর সংকেত বয়া", nameEn: "Chandpur Buoy", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 15. MV Sundarban 10 - Barishal
  {
    id: "mv-sundarban-10",
    vesselNameBn: "এমভি সুন্দরবন-১০",
    vesselNameEn: "MV Sundarban 10",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ১ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 1",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.75, // 8:45 PM
    durationHours: 8.5,
    passengerCapacity: 1300,
    contactNumber: "01713-982144",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি স্যুট", typeEn: "VIP Suite", fareBn: "৭,৫০০ ৳", fareEn: "৳ 7,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "হিজলা চ্যানেল", nameEn: "Hijla Channel", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 16. MV Sundarban 12 - Barishal & Jhalakathi
  {
    id: "mv-sundarban-12",
    vesselNameBn: "এমভি সুন্দরবন-১২",
    vesselNameEn: "MV Sundarban 12",
    routeBn: "ঢাকা ⇋ বরিশাল ⇋ ঝালকাঠি",
    routeEn: "Dhaka ⇋ Barishal ⇋ Jhalakathi",
    departurePointBn: "সদরঘাট টার্মিনাল ১ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 1",
    destinationBn: "ঝালকাঠি লঞ্চ ঘাট",
    destinationEn: "Jhalakathi Launch Ghat",
    baseDepartureHour: 19.75, // 7:45 PM
    durationHours: 9.5,
    passengerCapacity: 1250,
    contactNumber: "01713-982144",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৭০ ৳", fareEn: "৳ 370", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal Port", km: 175 },
      { nameBn: "নলছিটি ঘাট", nameEn: "Nalchity Ghat", km: 195 },
      { nameBn: "ঝালকাঠি লঞ্চ ঘাট", nameEn: "Jhalakathi Launch Ghat", km: 210 },
    ]
  },

  // 17. MV Sundarban 14 - Patuakhali
  {
    id: "mv-sundarban-14",
    vesselNameBn: "এমভি সুন্দরবন-১৪",
    vesselNameEn: "MV Sundarban 14",
    routeBn: "ঢাকা ⇋ পটুয়াখালী (বগা ঘাট হয়ে)",
    routeEn: "Dhaka ⇋ Patuakhali (via Boga Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ১ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 1",
    destinationBn: "পটুয়াখালী লঞ্চ ঘাট",
    destinationEn: "Patuakhali Launch Ghat",
    baseDepartureHour: 19.0, // 7:00 PM
    durationHours: 10.5,
    passengerCapacity: 1200,
    contactNumber: "01713-982144",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,৫০০ ৳", fareEn: "৳ 6,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৭০০ ৳", fareEn: "৳ 2,700", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "তেঁতুলিয়া নদী", nameEn: "Tentulia River", km: 140 },
      { nameBn: "বগা ঘাট", nameEn: "Boga Ghat", km: 180 },
      { nameBn: "পটুয়াখালী লঞ্চ ঘাট", nameEn: "Patuakhali Launch Ghat", km: 215 },
    ]
  },

  // 18. MV Surabhi 7 - Barishal
  {
    id: "mv-surabhi-7",
    vesselNameBn: "এমভি সুরভী-৭",
    vesselNameEn: "MV Surabhi 7",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 3",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.75, // 8:45 PM
    durationHours: 8.5,
    passengerCapacity: 1250,
    contactNumber: "01712-887766",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি স্যুট", typeEn: "VIP Suite", fareBn: "৭,০০০ ৳", fareEn: "৳ 7,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ সংযোগ", nameEn: "Munshiganj Link", km: 30 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 19. MV Surabhi 8 - Barishal
  {
    id: "mv-surabhi-8",
    vesselNameBn: "এমভি সুরভী-৮",
    vesselNameEn: "MV Surabhi 8",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 3",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.0, // 9:00 PM
    durationHours: 8.25,
    passengerCapacity: 1300,
    contactNumber: "01712-887766",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৭,০০০ ৳", fareEn: "৳ 7,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 20. MV Surabhi 9 - Barishal
  {
    id: "mv-surabhi-9",
    vesselNameBn: "এমভি সুরভী-৯",
    vesselNameEn: "MV Surabhi 9",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 3",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.25, // 9:15 PM
    durationHours: 8.0,
    passengerCapacity: 1350,
    contactNumber: "01712-887766",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ডিলাক্স স্যুট", typeEn: "VIP Deluxe Suite", fareBn: "৭,৫০০ ৳", fareEn: "৳ 7,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "হিজলা চ্যানেল", nameEn: "Hijla Channel", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 21. MV Kuakata 1 - Barishal
  {
    id: "mv-kuakata-1",
    vesselNameBn: "এমভি কুয়াকাটা-১",
    vesselNameEn: "MV Kuakata 1",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 4",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.85, // 8:50 PM
    durationHours: 8.5,
    passengerCapacity: 1200,
    contactNumber: "01715-554433",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,৫০০ ৳", fareEn: "৳ 6,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 22. MV Kuakata 2 - Barishal
  {
    id: "mv-kuakata-2",
    vesselNameBn: "এমভি কুয়াকাটা-২",
    vesselNameEn: "MV Kuakata 2",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 4",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.15, // 9:10 PM
    durationHours: 8.25,
    passengerCapacity: 1250,
    contactNumber: "01715-554433",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি প্রেসিডেন্সিয়াল কেবিন", typeEn: "VIP Presidential Cabin", fareBn: "৭,৫০০ ৳", fareEn: "৳ 7,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 23. MV Adventure 1 - Barishal
  {
    id: "mv-adventure-1",
    vesselNameBn: "এমভি অ্যাডভেঞ্চার-১",
    vesselNameEn: "MV Adventure 1",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 4",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.75, // 8:45 PM
    durationHours: 8.5,
    passengerCapacity: 1200,
    contactNumber: "01711-998877",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,৫০০ ৳", fareEn: "৳ 6,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর সংকেত বয়া", nameEn: "Chandpur Buoy", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 24. MV Adventure 9 - Barishal
  {
    id: "mv-adventure-9",
    vesselNameBn: "এমভি অ্যাডভেঞ্চার-৯",
    vesselNameEn: "MV Adventure 9",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৪ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 4",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 21.0, // 9:00 PM
    durationHours: 8.25,
    passengerCapacity: 1300,
    contactNumber: "01711-998877",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ফ্যামিলি স্যুট", typeEn: "VIP Family Suite", fareBn: "৭,০০০ ৳", fareEn: "৳ 7,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 25. MV Prince Awlad 10 - Barishal
  {
    id: "mv-prince-awlad-10",
    vesselNameBn: "এমভি প্রিন্স আওলাদ-১০",
    vesselNameEn: "MV Prince Awlad 10",
    routeBn: "ঢাকা ⇋ বরিশাল (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barishal River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৩ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 3",
    destinationBn: "বরিশাল নদীবন্দর ঘাট",
    destinationEn: "Barishal River Port",
    baseDepartureHour: 20.5, // 8:30 PM
    durationHours: 8.5,
    passengerCapacity: 1250,
    contactNumber: "01712-445566",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "হিজলা", nameEn: "Hijla", km: 115 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
    ]
  },

  // 26. MV AR Khan 1 - Patuakhali & Boga
  {
    id: "mv-ar-khan-1",
    vesselNameBn: "এমভি এ আর খান-১",
    vesselNameEn: "MV AR Khan 1",
    routeBn: "ঢাকা ⇋ বগা ⇋ পটুয়াখালী",
    routeEn: "Dhaka ⇋ Boga ⇋ Patuakhali",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "পটুয়াখালী লঞ্চ ঘাট",
    destinationEn: "Patuakhali Launch Ghat",
    baseDepartureHour: 18.75, // 6:45 PM
    durationHours: 11.0,
    passengerCapacity: 1100,
    contactNumber: "01711-667788",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "তেঁতুলিয়া নদী", nameEn: "Tentulia River", km: 140 },
      { nameBn: "বগা ঘাট", nameEn: "Boga Ghat", km: 180 },
      { nameBn: "পটুয়াখালী লঞ্চ ঘাট", nameEn: "Patuakhali Launch Ghat", km: 215 },
    ]
  },

  // 27. MV Sattar Khan 1 - Patuakhali
  {
    id: "mv-sattar-khan-1",
    vesselNameBn: "এমভি ছাত্তার খান-১",
    vesselNameEn: "MV Sattar Khan 1",
    routeBn: "ঢাকা ⇋ পটুয়াখালী (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Patuakhali River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "পটুয়াখালী লঞ্চ ঘাট",
    destinationEn: "Patuakhali Launch Ghat",
    baseDepartureHour: 19.25, // 7:15 PM
    durationHours: 10.75,
    passengerCapacity: 1150,
    contactNumber: "01712-556677",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর মোহনা", nameEn: "Chandpur Junction", km: 68 },
      { nameBn: "বগা ঘাট", nameEn: "Boga Ghat", km: 180 },
      { nameBn: "পটুয়াখালী লঞ্চ ঘাট", nameEn: "Patuakhali Launch Ghat", km: 215 },
    ]
  },

  // 28. MV Karnaphuli 13 - Bhola Ilisha Ghat
  {
    id: "mv-karnaphuli-13",
    vesselNameBn: "এমভি কর্ণফুলী-১৩",
    vesselNameEn: "MV Karnaphuli 13",
    routeBn: "ঢাকা ⇋ ভোলা (ইলিশা ঘাট)",
    routeEn: "Dhaka ⇋ Bhola (Ilisha Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ৭ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 7",
    destinationBn: "ভোলা ইলিশা লঞ্চ ঘাট",
    destinationEn: "Bhola Ilisha Launch Ghat",
    baseDepartureHour: 20.5, // 8:30 PM
    durationHours: 6.5,
    passengerCapacity: 1200,
    contactNumber: "01713-339245",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি সুইট", typeEn: "VIP Suite", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,২০০ ৳", fareEn: "৳ 1,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩০০ ৳", fareEn: "৳ 300", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "ভোলা ইলিশা লঞ্চ ঘাট", nameEn: "Bhola Ilisha Ghat", km: 135 },
    ]
  },

  // 29. MV Karnaphuli 14 - Bhola Ilisha Ghat
  {
    id: "mv-karnaphuli-14",
    vesselNameBn: "এমভি কর্ণফুলী-১৪",
    vesselNameEn: "MV Karnaphuli 14",
    routeBn: "ঢাকা ⇋ ভোলা (ইলিশা ঘাট)",
    routeEn: "Dhaka ⇋ Bhola (Ilisha Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ৭ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 7",
    destinationBn: "ভোলা ইলিশা লঞ্চ ঘাট",
    destinationEn: "Bhola Ilisha Launch Ghat",
    baseDepartureHour: 21.0, // 9:00 PM
    durationHours: 6.5,
    passengerCapacity: 1250,
    contactNumber: "01713-339245",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি সুইট", typeEn: "VIP Suite", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,২০০ ৳", fareEn: "৳ 1,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৩০০ ৳", fareEn: "৳ 300", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ চ্যানেল", nameEn: "Munshiganj Channel", km: 30 },
      { nameBn: "ভোলা ইলিশা লঞ্চ ঘাট", nameEn: "Bhola Ilisha Ghat", km: 135 },
    ]
  },

  // 30. MV Tipu 7 - Bhola Ghoshpur
  {
    id: "mv-tipu-7",
    vesselNameBn: "এমভি টিপু-৭",
    vesselNameEn: "MV Tipu 7",
    routeBn: "ঢাকা ⇋ ভোলা (ঘোষেরহাট ⇋ বোরহানউদ্দিন)",
    routeEn: "Dhaka ⇋ Bhola (Ghosherhat / Borhanuddin)",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 6",
    destinationBn: "ঘোষেরহাট লঞ্চ ঘাট",
    destinationEn: "Ghosherhat Launch Ghat",
    baseDepartureHour: 18.5, // 6:30 PM
    durationHours: 10.5,
    passengerCapacity: 1050,
    contactNumber: "01711-123456",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৪০০ ৳", fareEn: "৳ 2,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩০০ ৳", fareEn: "৳ 1,300", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "বোরহানউদ্দিন ঘাট", nameEn: "Borhanuddin Ghat", km: 160 },
      { nameBn: "ঘোষেরহাট লঞ্চ ঘাট", nameEn: "Ghosherhat Launch Ghat", km: 185 },
    ]
  },

  // 31. MV Tipu 12 - Char Fasson & Betua
  {
    id: "mv-tipu-12",
    vesselNameBn: "এমভি টিপু-১২",
    vesselNameEn: "MV Tipu 12",
    routeBn: "ঢাকা ⇋ চরফ্যাশন (বেতুয়া ঘাট)",
    routeEn: "Dhaka ⇋ Char Fasson (Betua Ghat)",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 6",
    destinationBn: "বেতুয়া লঞ্চ ঘাট (চরফ্যাশন)",
    destinationEn: "Betua Launch Ghat (Char Fasson)",
    baseDepartureHour: 18.75, // 6:45 PM
    durationHours: 11.5,
    passengerCapacity: 1100,
    contactNumber: "01711-123456",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "রামগতি", nameEn: "Ramgati", km: 130 },
      { nameBn: "বেতুয়া ঘাট (চরফ্যাশন)", nameEn: "Betua Ghat (Char Fasson)", km: 195 },
    ]
  },

  // 32. MV Farhan 8 - Char Fasson & Hatiya
  {
    id: "mv-farhan-8",
    vesselNameBn: "এমভি ফারহান-৮",
    vesselNameEn: "MV Farhan 8",
    routeBn: "ঢাকা ⇋ চরফ্যাশন ⇋ হাতিয়া",
    routeEn: "Dhaka ⇋ Char Fasson ⇋ Hatiya",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "হাতিয়া নলচিরা ঘাট",
    destinationEn: "Hatiya Nalchira Ghat",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 12.0,
    passengerCapacity: 1150,
    contactNumber: "01711-233445",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৮০০ ৳", fareEn: "৳ 2,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪৫০ ৳", fareEn: "৳ 450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "বেতুয়া ঘাট", nameEn: "Betua Ghat", km: 195 },
      { nameBn: "হাতিয়া নলচিরা ঘাট", nameEn: "Hatiya Nalchira Ghat", km: 250 },
    ]
  },

  // 33. MV Tasrif 1 - Monpura & Hatiya
  {
    id: "mv-tasrif-1",
    vesselNameBn: "এমভি তাশরিফ-১",
    vesselNameEn: "MV Tasrif 1",
    routeBn: "ঢাকা ⇋ মনপুরা ⇋ হাতিয়া",
    routeEn: "Dhaka ⇋ Monpura ⇋ Hatiya",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 6",
    destinationBn: "মনপুরা রামনেওয়াজ ঘাট",
    destinationEn: "Monpura Ramnewaz Ghat",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 12.5,
    passengerCapacity: 1050,
    contactNumber: "01712-990011",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৪২০ ৳", fareEn: "৳ 420", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "তজুমদ্দিন", nameEn: "Tazumuddin", km: 165 },
      { nameBn: "মনপুরা রামনেওয়াজ ঘাট", nameEn: "Monpura Ramnewaz Ghat", km: 230 },
    ]
  },

  // 34. MV Sonartori 1 - Dhaka to Chandpur
  {
    id: "mv-sonartori-1",
    vesselNameBn: "এমভি সোনার তরী-১",
    vesselNameEn: "MV Sonartori 1",
    routeBn: "ঢাকা ⇋ চাঁদপুর (সকাল সার্ভিস)",
    routeEn: "Dhaka ⇋ Chandpur (Morning Service)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 8.0, // 8:00 AM
    durationHours: 3.25,
    passengerCapacity: 750,
    contactNumber: "01711-456789",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি বিজনেস চেয়ার", typeEn: "AC Business Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ নন-এসি চেয়ার", typeEn: "Non-AC Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ লঞ্চ ঘাট", nameEn: "Munshiganj Launch Ghat", km: 28 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 35. MV Mayur 2 - Dhaka to Chandpur
  {
    id: "mv-mayur-2",
    vesselNameBn: "এমভি ময়ূর-২",
    vesselNameEn: "MV Mayur 2",
    routeBn: "ঢাকা ⇋ চাঁদপুর (দুপুর এক্সপ্রেস)",
    routeEn: "Dhaka ⇋ Chandpur (Noon Express)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 12.5, // 12:30 PM
    durationHours: 3.25,
    passengerCapacity: 700,
    contactNumber: "01712-334455",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি চেয়ার", typeEn: "AC Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "নন-এসি চেয়ার", typeEn: "Non-AC Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক", typeEn: "Deck", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ ঘাট", nameEn: "Munshiganj Ghat", km: 28 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 36. MV Bogdadia 7 - Dhaka to Chandpur
  {
    id: "mv-bogdadia-7",
    vesselNameBn: "এমভি বোগদাদিয়া-৭",
    vesselNameEn: "MV Bogdadia 7",
    routeBn: "ঢাকা ⇋ চাঁদপুর (বিকেল সার্ভিস)",
    routeEn: "Dhaka ⇋ Chandpur (Afternoon Service)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 14.5, // 2:30 PM
    durationHours: 3.25,
    passengerCapacity: 750,
    contactNumber: "01713-778899",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি বিজনেস চেয়ার", typeEn: "AC Business Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ চেয়ার", typeEn: "General Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ", nameEn: "Munshiganj", km: 28 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 37. MV Rafraf 7 - Dhaka to Chandpur
  {
    id: "mv-rafraf-7",
    vesselNameBn: "এমভি রফরফ-৭",
    vesselNameEn: "MV Rafraf 7",
    routeBn: "ঢাকা ⇋ চাঁদপুর (সকাল সার্ভিস)",
    routeEn: "Dhaka ⇋ Chandpur (Morning Service)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 9.5, // 9:30 AM
    durationHours: 3.25,
    passengerCapacity: 720,
    contactNumber: "01712-114477",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি চেয়ার", typeEn: "AC Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "নন-এসি চেয়ার", typeEn: "Non-AC Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক", typeEn: "Deck", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ", nameEn: "Munshiganj", km: 28 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 38. MV Mitali 4 - Dhaka to Chandpur
  {
    id: "mv-mitali-4",
    vesselNameBn: "এমভি মিতালী-৪",
    vesselNameEn: "MV Mitali 4",
    routeBn: "ঢাকা ⇋ চাঁদপুর (দুপুর সার্ভিস)",
    routeEn: "Dhaka ⇋ Chandpur (Afternoon Service)",
    departurePointBn: "সদরঘাট চাঁদপুর পন্টুন",
    departurePointEn: "Sadarghat Chandpur Pontoon",
    destinationBn: "চাঁদপুর মাদ্রাসা ঘাট",
    destinationEn: "Chandpur Madrasa Ghat",
    baseDepartureHour: 13.5, // 1:30 PM
    durationHours: 3.25,
    passengerCapacity: 700,
    contactNumber: "01711-882233",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "day_highspeed" as const,
    cabins: [
      { typeBn: "এসি চেয়ার", typeEn: "AC Chair", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ চেয়ার", typeEn: "General Chair", fareBn: "২৫০ ৳", fareEn: "৳ 250", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
      { typeBn: "ডেক", typeEn: "Deck", fareBn: "১৮০ ৳", fareEn: "৳ 180", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ ঘাট", nameEn: "Munshiganj Ghat", km: 28 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Madrasa Ghat", km: 68 },
    ]
  },

  // 39. MV Ab-e-Zamzam - Barguna & Amtali
  {
    id: "mv-abe-zamzam",
    vesselNameBn: "এমভি আবে জমজম",
    vesselNameEn: "MV Ab-e-Zamzam",
    routeBn: "ঢাকা ⇋ বরগুনা ⇋ আমতলী",
    routeEn: "Dhaka ⇋ Barguna ⇋ Amtali",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "বরগুনা লঞ্চ ঘাট",
    destinationEn: "Barguna Launch Ghat",
    baseDepartureHour: 17.75, // 5:45 PM
    durationHours: 13.5,
    passengerCapacity: 1100,
    contactNumber: "01712-339900",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৮০০ ৳", fareEn: "৳ 2,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪৫০ ৳", fareEn: "৳ 450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "আমতলী ঘাট", nameEn: "Amtali Ghat", km: 235 },
      { nameBn: "বরগুনা লঞ্চ ঘাট", nameEn: "Barguna Launch Ghat", km: 265 },
    ]
  },

  // 40. MV Royel Cruise 2 - Barguna
  {
    id: "mv-royel-cruise-2",
    vesselNameBn: "এমভি রয়েল ক্রুজ-২",
    vesselNameEn: "MV Royel Cruise 2",
    routeBn: "ঢাকা ⇋ বরগুনা (নদীবন্দর)",
    routeEn: "Dhaka ⇋ Barguna River Port",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "বরগুনা লঞ্চ ঘাট",
    destinationEn: "Barguna Launch Ghat",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 13.5,
    passengerCapacity: 1050,
    contactNumber: "01711-224466",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৮০০ ৳", fareEn: "৳ 2,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক", typeEn: "Deck", fareBn: "৪৫০ ৳", fareEn: "৳ 450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "কাকচিড়া", nameEn: "Kakchira", km: 230 },
      { nameBn: "বরগুনা লঞ্চ ঘাট", nameEn: "Barguna Launch Ghat", km: 265 },
    ]
  },

  // 41. MV Pubali 1 - Barguna & Kakchira
  {
    id: "mv-pubali-1",
    vesselNameBn: "এমভি পূবালী-১",
    vesselNameEn: "MV Pubali 1",
    routeBn: "ঢাকা ⇋ কাকচিড়া ⇋ বরগুনা",
    routeEn: "Dhaka ⇋ Kakchira ⇋ Barguna",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "বরগুনা লঞ্চ ঘাট",
    destinationEn: "Barguna Launch Ghat",
    baseDepartureHour: 17.25, // 5:15 PM
    durationHours: 14.0,
    passengerCapacity: 1000,
    contactNumber: "01712-441133",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৭০০ ৳", fareEn: "৳ 2,700", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৪৫০ ৳", fareEn: "৳ 450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "কাকচিড়া ঘাট", nameEn: "Kakchira Ghat", km: 230 },
      { nameBn: "বরগুনা ঘাট", nameEn: "Barguna Ghat", km: 265 },
    ]
  },

  // 42. MV Tipu 4 - Jhalakathi & Nalchity
  {
    id: "mv-tipu-4",
    vesselNameBn: "এমভি টিপু-৪",
    vesselNameEn: "MV Tipu 4",
    routeBn: "ঢাকা ⇋ নলছিটি ⇋ ঝালকাঠি",
    routeEn: "Dhaka ⇋ Nalchity ⇋ Jhalakathi",
    departurePointBn: "সদরঘাট টার্মিনাল ৬ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 6",
    destinationBn: "ঝালকাঠি লঞ্চ ঘাট",
    destinationEn: "Jhalakathi Launch Ghat",
    baseDepartureHour: 18.5, // 6:30 PM
    durationHours: 10.0,
    passengerCapacity: 1050,
    contactNumber: "01711-123456",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক ক্লাস", typeEn: "Deck Class", fareBn: "৩৭০ ৳", fareEn: "৳ 370", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "নলছিটি ঘাট", nameEn: "Nalchity Ghat", km: 195 },
      { nameBn: "ঝালকাঠি লঞ্চ ঘাট", nameEn: "Jhalakathi Launch Ghat", km: 210 },
    ]
  },

  // 43. PS Mahsud - BIWTC Heritage Rocket Steamer
  {
    id: "ps-mahsud-steamer",
    vesselNameBn: "পিএস মাহসুদ (বিআইডব্লিউটিসি ঐতিহ্যবাহী রকেট স্টিমার)",
    vesselNameEn: "PS Mahsud (BIWTC Heritage Rocket Steamer)",
    routeBn: "ঢাকা ⇋ চাঁদপুর ⇋ বরিশাল ⇋ হুলারহাট ⇋ মোরেলগঞ্জ",
    routeEn: "Dhaka ⇋ Chandpur ⇋ Barishal ⇋ Hularhat ⇋ Morelganj",
    departurePointBn: "সদরঘাট বিআইডব্লিউটিসি টার্মিনাল",
    departurePointEn: "Sadarghat BIWTC Terminal",
    destinationBn: "মোরেলগঞ্জ ঘাট (বাগেরহাট)",
    destinationEn: "Morelganj Ghat (Bagerhat)",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 15.0,
    passengerCapacity: 750,
    contactNumber: "02-9559779, 16111",
    onlineBookingUrl: "https://biwtc.gov.bd",
    serviceCategory: "biwtc_steamer" as const,
    cabins: [
      { typeBn: "প্রথম শ্রেণি এসি কেবিন", typeEn: "1st Class AC Cabin", fareBn: "৪,৫০০ ৳", fareEn: "৳ 4,500", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "দ্বিতীয় শ্রেণি কেবিন", typeEn: "2nd Class Cabin", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "General Deck Ticket", fareBn: "৩৫০ ৳", fareEn: "৳ 350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
      { nameBn: "ঝালকাঠি", nameEn: "Jhalakathi", km: 210 },
      { nameBn: "পিরোজপুর হুলারহাট", nameEn: "Hularhat", km: 255 },
      { nameBn: "মোরেলগঞ্জ ঘাট", nameEn: "Morelganj Ghat", km: 310 },
    ]
  },

  // 44. Karnafuly Express - Saint Martin Island Sea Cruise
  {
    id: "karnafuly-express",
    vesselNameBn: "কর্ণফুলী এক্সপ্রেস (সেন্টমার্টিন সি-ক্রুজ)",
    vesselNameEn: "Karnafuly Express (Saint Martin Sea Cruise)",
    routeBn: "কক্সবাজার (নুনিয়ারছড়া বিআইডব্লিউটিএ ঘাট) ⇋ সেন্টমার্টিন দ্বীপ",
    routeEn: "Cox's Bazar (Nuniyarchhara BIWTA Ghat) ⇋ Saint Martin Island",
    departurePointBn: "কক্সবাজার নুনিয়ারছড়া বিআইডব্লিউটিএ ঘাট",
    departurePointEn: "Cox's Bazar Nuniyarchhara BIWTA Ghat",
    destinationBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট",
    destinationEn: "Saint Martin Island Jetty",
    baseDepartureHour: 7.0, // 7:00 AM
    durationHours: 5.5,
    passengerCapacity: 550,
    contactNumber: "01870-739660, 01870-739661",
    onlineBookingUrl: "https://karnafullyexpress.com",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন (লাক্সারি)", typeEn: "VIP Luxury Cabin", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "বিজনেস ক্লাস এসি চেয়ার", typeEn: "Business Class AC Chair", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ইকোনমি ক্লাস চেয়ার", typeEn: "Economy Class Chair", fareBn: "২,০০০ ৳", fareEn: "৳ 2,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ওপেন ডেক ভিউ সিট", typeEn: "Open Deck View Seat", fareBn: "১,৮০০ ৳", fareEn: "৳ 1,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "কক্সবাজার নুনিয়ারছড়া ঘাট", nameEn: "Cox's Bazar Nuniyarchhara Ghat", km: 0 },
      { nameBn: "মহেশখালী চ্যানেল মোহনা", nameEn: "Moheshkhali Channel", km: 15 },
      { nameBn: "ইনানী উপকূল জলসীমা", nameEn: "Inani Coastal Waters", km: 38 },
      { nameBn: "শাহপরীর দ্বীপ মোহনা", nameEn: "Shah Porir Dwip Estuary", km: 75 },
      { nameBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট", nameEn: "Saint Martin Island Jetty", km: 95 },
    ]
  },

  // 45. MV Bay Cruise 1 - Teknaf to Saint Martin
  {
    id: "mv-bay-cruise",
    vesselNameBn: "এমভি বে ক্রুজ-১ (টেকনাফ-সেন্টমার্টিন হাই-স্পিড)",
    vesselNameEn: "MV Bay Cruise 1 (Teknaf-Saint Martin High-Speed)",
    routeBn: "টেকনাফ (দমদমিয়া ঘাট) ⇋ সেন্টমার্টিন দ্বীপ",
    routeEn: "Teknaf (Damdamia Ghat) ⇋ Saint Martin Island",
    departurePointBn: "টেকনাফ দমদমিয়া জেটিঘাট",
    departurePointEn: "Teknaf Damdamia Jetty",
    destinationBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট",
    destinationEn: "Saint Martin Island Jetty",
    baseDepartureHour: 9.5, // 9:30 AM
    durationHours: 2.25,
    passengerCapacity: 350,
    contactNumber: "01817-211720, 01819-011222",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "প্রিমিয়াম আপার ডেক এসি", typeEn: "Premium Upper Deck AC", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "মেইন ডেক এসি চেয়ার", typeEn: "Main Deck AC Chair", fareBn: "১,৮০০ ৳", fareEn: "৳ 1,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
    ],
    routeStops: [
      { nameBn: "টেকনাফ দমদমিয়া জেটিঘাট", nameEn: "Teknaf Damdamia Jetty", km: 0 },
      { nameBn: "নাফ নদী মোহনা", nameEn: "Naf River Estuary", km: 12 },
      { nameBn: "বঙ্গোপসাগর কোস্টাল চ্যানেল", nameEn: "Bay of Bengal Channel", km: 22 },
      { nameBn: "সেন্টমার্টিন দ্বীপ জেটি", nameEn: "Saint Martin Island Jetty", km: 34 },
    ]
  },

  // 46. MV Baro Aulia - Saint Martin Cruise Liner
  {
    id: "mv-baro-aulia",
    vesselNameBn: "এমভি বারো আউলিয়া (সেন্টমার্টিন মেগা ক্রুজ)",
    vesselNameEn: "MV Baro Aulia (Saint Martin Mega Cruise)",
    routeBn: "টেকনাফ (দমদমিয়া) ⇋ সেন্টমার্টিন দ্বীপ",
    routeEn: "Teknaf (Damdamia) ⇋ Saint Martin Island",
    departurePointBn: "টেকনাফ দমদমিয়া জেটি",
    departurePointEn: "Teknaf Damdamia Jetty",
    destinationBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট",
    destinationEn: "Saint Martin Island Jetty",
    baseDepartureHour: 9.75, // 9:45 AM
    durationHours: 2.5,
    passengerCapacity: 850,
    contactNumber: "01819-011222, 01811-414141",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "ভিআইপি লাউঞ্জ সিট", typeEn: "VIP Lounge Seat", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "বিজনেস্ ক্লাস এসি চেয়ার", typeEn: "Business Class AC Chair", fareBn: "১,৯৫০ ৳", fareEn: "৳ 1,950", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ইকোনমি ক্লাস চেয়ার", typeEn: "Economy Class Chair", fareBn: "১,৬৫০ ৳", fareEn: "৳ 1,650", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "টেকনাফ দমদমিয়া জেটি", nameEn: "Teknaf Damdamia Jetty", km: 0 },
      { nameBn: "নাফ নদী সীমান্ত চ্যানেল", nameEn: "Naf Border Channel", km: 14 },
      { nameBn: "সেন্টমার্টিন দ্বীপ উত্তর জেটি", nameEn: "Saint Martin North Jetty", km: 34 },
    ]
  },

  // 47. Keari Sindbad - Saint Martin Luxury Sea Liner
  {
    id: "keari-sindbad",
    vesselNameBn: "কেয়ারী সিন্দাবাদ ও ক্রুজ ডাইন (সেন্টমার্টিন লাক্সারি)",
    vesselNameEn: "Keari Sindbad & Cruise Dine (Saint Martin Luxury)",
    routeBn: "টেকনাফ কেয়ারী ঘাট ⇋ সেন্টমার্টিন দ্বীপ",
    routeEn: "Teknaf Keari Ghat ⇋ Saint Martin Island",
    departurePointBn: "টেকনাফ কেয়ারী ঘাট",
    departurePointEn: "Teknaf Keari Ghat",
    destinationBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট",
    destinationEn: "Saint Martin Island Jetty",
    baseDepartureHour: 9.25, // 9:15 AM
    durationHours: 2.5,
    passengerCapacity: 450,
    contactNumber: "01817-142491, 01817-210424",
    onlineBookingUrl: "https://kearitours.com",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "লাক্সারি লাউঞ্জ সিট", typeEn: "Luxury Lounge Seat", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি চেয়ার", typeEn: "AC Chair", fareBn: "১,৮০০ ৳", fareEn: "৳ 1,800", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "নন-এসি ডেক চেয়ার", typeEn: "Non-AC Deck Chair", fareBn: "১,৫০০ ৳", fareEn: "৳ 1,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "টেকনাফ কেয়ারী ঘাট", nameEn: "Teknaf Keari Ghat", km: 0 },
      { nameBn: "নাফ মোহনা", nameEn: "Naf Estuary", km: 12 },
      { nameBn: "সেন্টমার্টিন জেটিঘাট", nameEn: "Saint Martin Jetty", km: 34 },
    ]
  },

  // 48. Green Line Water Bus - Saint Martin High-Speed Catamaran
  {
    id: "green-line-saint-martin",
    vesselNameBn: "গ্রিন লাইন ওয়াটার বাস (সেন্টমার্টিন হাই-স্পিড ক্যাটামারান)",
    vesselNameEn: "Green Line Water Bus (Saint Martin High-Speed Catamaran)",
    routeBn: "টেকনাফ জেটিঘাট ⇋ সেন্টমার্টিন দ্বীপ",
    routeEn: "Teknaf Jetty ⇋ Saint Martin Island",
    departurePointBn: "টেকনাফ গ্রিন লাইন জেটিঘাট",
    departurePointEn: "Teknaf Green Line Jetty",
    destinationBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট",
    destinationEn: "Saint Martin Island Jetty",
    baseDepartureHour: 9.5, // 9:30 AM
    durationHours: 2.0,
    passengerCapacity: 280,
    contactNumber: "01711-454555, 01970-004455",
    onlineBookingUrl: "https://greenlinebd.com",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "রয়েল বিজনেস ক্লাস এসি", typeEn: "Royal Business Class AC", fareBn: "২,৪০০ ৳", fareEn: "৳ 2,400", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "এক্সিকিউটিভ এসি চেয়ার", typeEn: "Executive AC Chair", fareBn: "১,৯৫০ ৳", fareEn: "৳ 1,950", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
    ],
    routeStops: [
      { nameBn: "টেকনাফ জেটিঘাট", nameEn: "Teknaf Jetty", km: 0 },
      { nameBn: "নাফ চ্যানেল ও বঙ্গোপসাগর সংযোগ", nameEn: "Naf & Sea Junction", km: 15 },
      { nameBn: "সেন্টমার্টিন দ্বীপ জেটিঘাট", nameEn: "Saint Martin Jetty", km: 34 },
    ]
  },

  // 49. ML Bawali - Sundarban Eco Safari Cruise
  {
    id: "ml-bawali-sundarban",
    vesselNameBn: "এমএল বাওয়ালী (সুন্দরবন ইকো-ট্যুরিজম সাফারি ক্রুজ)",
    vesselNameEn: "ML Bawali (Sundarban Eco Safari Cruise)",
    routeBn: "মোংলা পোর্ট ⇋ করমজল ⇋ হারবাড়িয়া ⇋ কটকা অভয়ারণ্য",
    routeEn: "Mongla Port ⇋ Karamjal ⇋ Harbaria ⇋ Kotka Sanctuary",
    departurePointBn: "মোংলা বিআইডব্লিউটিএ ফরেস্ট জেটিঘাট",
    departurePointEn: "Mongla BIWTA Forest Jetty",
    destinationBn: "সুন্দরবন কটকা ও হিরণ পয়েন্ট",
    destinationEn: "Sundarban Kotka & Hiron Point",
    baseDepartureHour: 8.0, // 8:00 AM
    durationHours: 7.0,
    passengerCapacity: 120,
    contactNumber: "01711-923344, 01911-384455",
    onlineBookingUrl: "https://sundarbantours.com",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "ভিআইপি ফ্যামিলি স্যুট (৩ দিন ২ রাত প্যাকেজ)", typeEn: "VIP Family Suite (3D2N)", fareBn: "২৫,০০০ ৳", fareEn: "৳ 25,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "ডিলাক্স টুইন কেবিন প্যাকেজ", typeEn: "Deluxe Twin Cabin Package", fareBn: "১৮,০০০ ৳", fareEn: "৳ 18,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "একদিনের ইকো ডে-ট্যুর (করমজল-হারবাড়িয়া)", typeEn: "1-Day Eco Tour (Karamjal-Harbaria)", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
    ],
    routeStops: [
      { nameBn: "মোংলা বিআইডব্লিউটিএ জেটি", nameEn: "Mongla BIWTA Jetty", km: 0 },
      { nameBn: "করমজল কুমির ও হরিণ প্রজনন কেন্দ্র", nameEn: "Karamjal Wildlife Center", km: 12 },
      { nameBn: "হারবাড়িয়া ইকো-ট্যুরিজম স্পট", nameEn: "Harbaria Eco Spot", km: 35 },
      { nameBn: "কটকা বন্যপ্রাণী অভয়ারণ্য", nameEn: "Kotka Wildlife Sanctuary", km: 85 },
      { nameBn: "হিরণ পয়েন্ট ফরেস্ট রেঞ্জ", nameEn: "Hiron Point Forest Range", km: 110 },
    ]
  },

  // 50. Silver Cruise Sundarbans - Premium Wildlife Cruise
  {
    id: "silver-cruise-sundarban",
    vesselNameBn: "সিলভার ক্রুজ (খুলনা-সুন্দরবন প্রিমিয়াম সাফারি ক্রুজ)",
    vesselNameEn: "Silver Cruise (Khulna-Sundarbans Premium Safari)",
    routeBn: "খুলনা বিআইডব্লিউটিএ ঘাট ⇋ মোংলা ⇋ সুন্দরবন হিরণ পয়েন্ট",
    routeEn: "Khulna BIWTA Ghat ⇋ Mongla ⇋ Sundarbans Hiron Point",
    departurePointBn: "খুলনা ফরেস্ট ঘাট / বিআইডব্লিউটিএ টার্মিনাল",
    departurePointEn: "Khulna Forest Ghat / BIWTA Terminal",
    destinationBn: "সুন্দরবন হিরণ পয়েন্ট ও দুবলার চর",
    destinationEn: "Sundarban Hiron Point & Dublar Char",
    baseDepartureHour: 7.5, // 7:30 AM
    durationHours: 9.0,
    passengerCapacity: 95,
    contactNumber: "01712-887766, 01819-445566",
    onlineBookingUrl: "https://silvercruises.com",
    serviceCategory: "tourist_cruise" as const,
    cabins: [
      { typeBn: "রয়েল রিভার স্যুট (৩ দিন প্যাকেজ)", typeEn: "Royal River Suite (3D2N)", fareBn: "২৮,০০০ ৳", fareEn: "৳ 28,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "ডিলাক্স কাপল কেবিন", typeEn: "Deluxe Couple Cabin", fareBn: "১৯,৫০০ ৳", fareEn: "৳ 19,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সুন্দরবন প্রিমিয়াম লাউঞ্জ সিট", typeEn: "Sundarban Premium Lounge Seat", fareBn: "৩,২০০ ৳", fareEn: "৳ 3,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
    ],
    routeStops: [
      { nameBn: "খুলনা বিআইডব্লিউটিএ টার্মিনাল", nameEn: "Khulna BIWTA Terminal", km: 0 },
      { nameBn: "রূপসা ও পশুর নদী মোহনা", nameEn: "Rupsha-Poshur Junction", km: 22 },
      { nameBn: "মোংলা বন্দর চ্যানেল", nameEn: "Mongla Port Channel", km: 55 },
      { nameBn: "করমজল ও হাড়বাড়িয়া", nameEn: "Karamjal & Harbaria", km: 85 },
      { nameBn: "দুবলার চর ও হিরণ পয়েন্ট", nameEn: "Dublar Char & Hiron Point", km: 145 },
    ]
  },

  // 51. MV Farhan 3 - Monpura Island Express
  {
    id: "mv-farhan-3-monpura",
    vesselNameBn: "এমভি ফারহান-৩ (ঢাকা-মনপুরা আইল্যান্ড এক্সপ্রেস)",
    vesselNameEn: "MV Farhan 3 (Dhaka-Monpura Island Express)",
    routeBn: "ঢাকা (সদরঘাট) ⇋ চাঁদপুর ⇋ তজুমদ্দিন ⇋ মনপুরা (রামনেওয়াজ ঘাট)",
    routeEn: "Dhaka (Sadarghat) ⇋ Chandpur ⇋ Tajumuddin ⇋ Monpura (Ramnewaz)",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "মনপুরা রামনেওয়াজ লঞ্চ ঘাট",
    destinationEn: "Monpura Ramnewaz Launch Ghat",
    baseDepartureHour: 17.5, // 5:30 PM
    durationHours: 12.5,
    passengerCapacity: 1100,
    contactNumber: "01712-345678, 01720-998877",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি এসি কেবিন", typeEn: "VIP AC Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "Deck Ticket", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "মুন্সীগঞ্জ ও ধলেশ্বরী মোহনা", nameEn: "Dhaleshwari Junction", km: 28 },
      { nameBn: "চাঁদপুর সংকেত বয়া", nameEn: "Chandpur Buoy", km: 68 },
      { nameBn: "ভোলার তজুমদ্দিন ঘাট", nameEn: "Tajumuddin Ghat (Bhola)", km: 185 },
      { nameBn: "মনপুরা রামনেওয়াজ লঞ্চ ঘাট", nameEn: "Monpura Ramnewaz Ghat", km: 230 },
    ]
  },

  // 52. MV Farhan 4 - Monpura Hajirhat Island Liner
  {
    id: "mv-farhan-4-monpura",
    vesselNameBn: "এমভি ফারহান-৪ (মনপুরা হাজিরহাট আইল্যান্ড লাইনার)",
    vesselNameEn: "MV Farhan 4 (Monpura Hajirhat Island Liner)",
    routeBn: "ঢাকা ⇋ চাঁদপুর ⇋ মনপুরা (রামনেওয়াজ ও হাজিরহাট ঘাট)",
    routeEn: "Dhaka ⇋ Chandpur ⇋ Monpura (Ramnewaz & Hajirhat)",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "মনপুরা হাজিরহাট ঘাট",
    destinationEn: "Monpura Hajirhat Ghat",
    baseDepartureHour: 18.0, // 6:00 PM
    durationHours: 13.0,
    passengerCapacity: 1050,
    contactNumber: "01711-667788, 01713-889900",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,৫০০ ৳", fareEn: "৳ 5,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৬০০ ৳", fareEn: "৳ 2,600", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪০০ ৳", fareEn: "৳ 1,400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "General Deck", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর মাদ্রাসা ঘাট", nameEn: "Chandpur Ghat", km: 68 },
      { nameBn: "তজুমদ্দিন ঘাট", nameEn: "Tajumuddin Ghat", km: 185 },
      { nameBn: "মনপুরা রামনেওয়াজ ঘাট", nameEn: "Monpura Ramnewaz Ghat", km: 230 },
      { nameBn: "মনপুরা হাজিরহাট ঘাট", nameEn: "Monpura Hajirhat Ghat", km: 245 },
    ]
  },

  // 53. MV Sonar Tori - Dhaka to Monpura Island
  {
    id: "mv-sonar-tori-monpura",
    vesselNameBn: "এমভি সোনার তরী (ঢাকা-মনপুরা সুপার ফাস্ট)",
    vesselNameEn: "MV Sonar Tori (Dhaka-Monpura Super Fast)",
    routeBn: "ঢাকা (সদরঘাট) ⇋ তজুমদ্দিন ⇋ মনপুরা দ্বীপ",
    routeEn: "Dhaka (Sadarghat) ⇋ Tajumuddin ⇋ Monpura Island",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "মনপুরা রামনেওয়াজ ঘাট",
    destinationEn: "Monpura Ramnewaz Ghat",
    baseDepartureHour: 17.75, // 5:45 PM
    durationHours: 12.5,
    passengerCapacity: 980,
    contactNumber: "01714-556677, 01815-334455",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি কেবিন", typeEn: "VIP Cabin", fareBn: "৫,০০০ ৳", fareEn: "৳ 5,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৫০০ ৳", fareEn: "৳ 2,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৩৫০ ৳", fareEn: "৳ 1,350", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "Deck", fareBn: "৪০০ ৳", fareEn: "৳ 400", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "তজুমদ্দিন", nameEn: "Tajumuddin", km: 185 },
      { nameBn: "মনপুরা রামনেওয়াজ", nameEn: "Monpura Ramnewaz", km: 230 },
    ]
  },

  // 54. MV Farhan 10 - Hatiya & Nijhum Dwip
  {
    id: "mv-farhan-10-nijhum-dwip",
    vesselNameBn: "এমভি ফারহান-১০ (হাতিয়া ও নিঝুম দ্বীপ স্পেশাল)",
    vesselNameEn: "MV Farhan 10 (Hatiya & Nijhum Dwip Special)",
    routeBn: "ঢাকা ⇋ চাঁদপুর ⇋ হাতিয়া (নলচিরা) ⇋ নিঝুম দ্বীপ সংযোগ",
    routeEn: "Dhaka ⇋ Chandpur ⇋ Hatiya (Nalchira) ⇋ Nijhum Dwip Link",
    departurePointBn: "সদরঘাট টার্মিনাল ৫ নং পন্টুন",
    departurePointEn: "Sadarghat Terminal Pontoon 5",
    destinationBn: "হাতিয়া নলচিরা ও মোক্তারিয়া ঘাট (নিঝুম দ্বীপ ট্রলার সংযোগ)",
    destinationEn: "Hatiya Nalchira & Moktaria Ghat (Nijhum Dwip)",
    baseDepartureHour: 17.0, // 5:00 PM
    durationHours: 14.5,
    passengerCapacity: 1150,
    contactNumber: "01715-998811, 01816-778899",
    onlineBookingUrl: "https://shohoz.com/launch-tickets",
    serviceCategory: "night_luxury" as const,
    cabins: [
      { typeBn: "ভিআইপি ফ্যামিলি কেবিন", typeEn: "VIP Family Cabin", fareBn: "৬,০০০ ৳", fareEn: "৳ 6,000", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি ডাবল কেবিন", typeEn: "AC Double Cabin", fareBn: "২,৭০০ ৳", fareEn: "৳ 2,700", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "এসি সিঙ্গেল কেবিন", typeEn: "AC Single Cabin", fareBn: "১,৪৫০ ৳", fareEn: "৳ 1,450", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "সাধারণ ডেক টিকিট", typeEn: "Deck Ticket", fareBn: "৪২০ ৳", fareEn: "৳ 420", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "মনপুরা চ্যানেল", nameEn: "Monpura Channel", km: 210 },
      { nameBn: "হাতিয়া নলচিরা ঘাট", nameEn: "Hatiya Nalchira Ghat", km: 255 },
      { nameBn: "মোক্তারিয়া ঘাট (নিঝুম দ্বীপ সংযোগ)", nameEn: "Moktaria Ghat (Nijhum Dwip Link)", km: 285 },
    ]
  },

  // 55. MV Modhumoti - BIWTC Heritage Cruise Steamer
  {
    id: "mv-modhumoti-biwtc",
    vesselNameBn: "এমভি মধুমতী (বিআইডব্লিউটিসি ক্রুজ স্টিমার)",
    vesselNameEn: "MV Modhumoti (BIWTC Cruise Steamer)",
    routeBn: "ঢাকা (সদরঘাট) ⇋ চাঁদপুর ⇋ বরিশাল ⇋ মোরেলগঞ্জ ⇋ মোংলা (সুন্দরবন গেটওয়ে)",
    routeEn: "Dhaka (Sadarghat) ⇋ Chandpur ⇋ Barishal ⇋ Morelganj ⇋ Mongla (Sundarban)",
    departurePointBn: "সদরঘাট বিআইডব্লিউটিসি ঘাট",
    departurePointEn: "Sadarghat BIWTC Terminal",
    destinationBn: "মোংলা বন্দর ঘাট (সুন্দরবন গেটওয়ে)",
    destinationEn: "Mongla Port Ghat (Sundarban Gateway)",
    baseDepartureHour: 18.5, // 6:30 PM
    durationHours: 16.0,
    passengerCapacity: 800,
    contactNumber: "02-9559779, 16111",
    onlineBookingUrl: "https://biwtc.gov.bd",
    serviceCategory: "biwtc_steamer" as const,
    cabins: [
      { typeBn: "ভিআইপি সুইট (প্রেসিডেন্সিয়াল)", typeEn: "VIP Presidential Suite", fareBn: "৮,০০০ ৳", fareEn: "৳ 8,000", availabilityBn: "সীমিত আসন" as const, availabilityEn: "Limited Seats" as const, colorClass: "text-amber-600" },
      { typeBn: "প্রথম শ্রেণি এসি ডাবল", typeEn: "1st Class AC Double", fareBn: "৪,৫০০ ৳", fareEn: "৳ 4,500", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "দ্বিতীয় শ্রেণি কেবিন", typeEn: "2nd Class Cabin", fareBn: "২,২০০ ৳", fareEn: "৳ 2,200", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-emerald-600" },
      { typeBn: "ডেক সাধারণ টিকিট", typeEn: "Deck Ticket", fareBn: "৩৮০ ৳", fareEn: "৳ 380", availabilityBn: "উপলব্ধ" as const, availabilityEn: "Available" as const, colorClass: "text-blue-600" },
    ],
    routeStops: [
      { nameBn: "সদরঘাট (ঢাকা)", nameEn: "Sadarghat (Dhaka)", km: 0 },
      { nameBn: "চাঁদপুর", nameEn: "Chandpur", km: 68 },
      { nameBn: "বরিশাল নদীবন্দর", nameEn: "Barishal River Port", km: 175 },
      { nameBn: "পিরোজপুর হুলারহাট", nameEn: "Pirojpur Hularhat", km: 255 },
      { nameBn: "মোরেলগঞ্জ ঘাট", nameEn: "Morelganj Ghat", km: 310 },
      { nameBn: "মোংলা বন্দর ঘাট (সুন্দরবন)", nameEn: "Mongla Port Ghat", km: 350 },
    ]
  },
];

// Calculate dynamic real-time tracking for any launch based on BST & Direction
export function getLiveLaunchStatus(launchId: string, direction: "up" | "down" = "up"): DynamicLaunchTracking {
  const baseId = launchId.replace(/-up$|-down$/, "");
  const launch = BANGLADESH_LAUNCH_DATABASE.find((l) => l.id === baseId) || BANGLADESH_LAUNCH_DATABASE[0];
  
  const now = new Date();
  // BST is UTC + 6 hours
  const bstTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);
  const currentHourFloat = bstTime.getUTCHours() + bstTime.getUTCMinutes() / 60;
  const currentSec = bstTime.getUTCSeconds();

  // For down-line, slight offset in departure hour (e.g. 8:00 PM - 9:30 PM from Barishal/Chandpur)
  const baseDepHour = direction === "down" ? (launch.baseDepartureHour + 0.5) % 24 : launch.baseDepartureHour;

  // Calculate hours elapsed since departure
  let hoursSinceDeparture = currentHourFloat - baseDepHour;
  if (hoursSinceDeparture < 0) {
    hoursSinceDeparture += 24; // Cycle through 24-hour day
  }

  // Progress logic
  let progressPercent = 0;
  let statusBn: DynamicLaunchTracking["liveStatusBn"] = "ঘাট ছাড়ার প্রস্তুতি";
  let statusEn: DynamicLaunchTracking["liveStatusEn"] = "Boarding at Terminal";
  let statusColor = "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800";
  let locationBn = "";
  let locationEn = "";
  let speedKnots = 0;
  let nextStopBn = "";
  let nextStopEn = "";
  let etaNextStopBn = "";
  let etaNextStopEn = "";
  let riverDepthWarning: "safe" | "caution" | "hazard" = "safe";

  const departurePointBn = direction === "up" ? launch.departurePointBn : `${launch.destinationBn} ১ নং ঘাট`;
  const departurePointEn = direction === "up" ? launch.departurePointEn : `${launch.destinationEn} Ghat 1`;
  const destinationBn = direction === "up" ? launch.destinationBn : "ঢাকা সদরঘাট লঞ্চ টার্মিনাল";
  const destinationEn = direction === "up" ? launch.destinationEn : "Dhaka Sadarghat Launch Terminal";
  const routeBn = direction === "up" ? `ঢাকা সদরঘাট ➔ ${launch.destinationBn}` : `${launch.destinationBn} ➔ ঢাকা সদরঘাট`;
  const routeEn = direction === "up" ? `Dhaka Sadarghat ➔ ${launch.destinationEn}` : `${launch.destinationEn} ➔ Dhaka Sadarghat`;
  const directionNameBn = direction === "up" ? "আপ-লাইন (ঢাকা সদরঘাট ➔ দক্ষিণাঞ্চল)" : "ডাউন-লাইন (দক্ষিণাঞ্চল ➔ ঢাকা সদরঘাট)";
  const directionNameEn = direction === "up" ? "Up-Line (Dhaka ➔ South)" : "Down-Line (South ➔ Dhaka)";

  // Check if within voyage duration
  if (hoursSinceDeparture <= launch.durationHours) {
    progressPercent = Math.min(98, Math.max(2, Math.round((hoursSinceDeparture / launch.durationHours) * 100)));
    
    // Fluctuating realistic nautical speed (11 to 15.5 knots)
    const baseKnot = launch.serviceCategory === "day_highspeed" ? 17.5 : 13.5;
    const knotVar = ((currentSec % 10) - 5) * 0.2;
    speedKnots = parseFloat((baseKnot + knotVar).toFixed(1));

    if (direction === "up") {
      if (progressPercent < 15) {
        statusBn = "ঘাট ছাড়ার প্রস্তুতি";
        statusEn = "Boarding at Terminal";
        statusColor = "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800";
        locationBn = `বুড়িগঙ্গা নদী (${launch.departurePointBn} ছেড়েছে)`;
        locationEn = `Buriganga River (Navigating past ${launch.departurePointEn})`;
        nextStopBn = launch.routeStops[1]?.nameBn || "ধলেশ্বরী সংযোগ";
        nextStopEn = launch.routeStops[1]?.nameEn || "Dhaleshwari Junction";
        etaNextStopBn = "২৫ মিনিটে";
        etaNextStopEn = "In 25 mins";
      } else if (progressPercent < 45) {
        statusBn = "নদীতে দ্রুতগতিতে চলমান";
        statusEn = "Cruising River Channel";
        statusColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
        locationBn = "মেঘনা নদী (চাঁদপুর তিন নদীর মোহনা ও ষাটনল সংলগ্ন)";
        locationEn = "Meghna River (Near Chandpur 3-River Estuary & Shatnol)";
        nextStopBn = "চাঁদপুর সংকেত বয়া";
        nextStopEn = "Chandpur Navigational Buoy";
        etaNextStopBn = "৩৫ মিনিটে";
        etaNextStopEn = "In 35 mins";
        riverDepthWarning = "caution";
      } else if (progressPercent < 80) {
        statusBn = "নদীতে দ্রুতগতিতে চলমান";
        statusEn = "Cruising River Channel";
        statusColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
        locationBn = "পদ্মা-মেঘনা-কীর্তনখোলা সংযোগ চ্যানেল অতিক্রম করছে";
        locationEn = "Cruising Padma-Meghna-Kirtankhola confluence channel";
        nextStopBn = launch.routeStops[launch.routeStops.length - 2]?.nameBn || "হিজলা মোহনা";
        nextStopEn = launch.routeStops[launch.routeStops.length - 2]?.nameEn || "Hijla Estuary";
        etaNextStopBn = "৪০ মিনিটে";
        etaNextStopEn = "In 40 mins";
      } else {
        statusBn = "গন্তব্যে পৌঁছার প্রস্তুতি";
        statusEn = "Arriving Destination";
        statusColor = "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800";
        locationBn = `${launch.destinationBn} সংলগ্ন চ্যানেলে নোঙরের প্রস্তুতি নিচ্ছে`;
        locationEn = `Approaching berthing channel near ${launch.destinationEn}`;
        nextStopBn = launch.destinationBn;
        nextStopEn = launch.destinationEn;
        etaNextStopBn = "১৫ মিনিটে";
        etaNextStopEn = "In 15 mins";
        speedKnots = Math.max(5.5, speedKnots - 6);
      }
    } else {
      // Down direction (South to Dhaka)
      if (progressPercent < 15) {
        statusBn = "ঘাট ছাড়ার প্রস্তুতি";
        statusEn = "Boarding at Terminal";
        statusColor = "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800";
        locationBn = `${departurePointBn} ছেড়ে ঢাকার উদ্দেশ্যে যাত্রা শুরু করেছে`;
        locationEn = `Departing ${departurePointEn} heading towards Dhaka`;
        nextStopBn = launch.routeStops[launch.routeStops.length - 2]?.nameBn || "হিজলা চ্যানেল";
        nextStopEn = launch.routeStops[launch.routeStops.length - 2]?.nameEn || "Hijla Channel";
        etaNextStopBn = "৩০ মিনিটে";
        etaNextStopEn = "In 30 mins";
      } else if (progressPercent < 45) {
        statusBn = "নদীতে দ্রুতগতিতে চলমান";
        statusEn = "Cruising River Channel";
        statusColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
        locationBn = "কীর্তনখোলা ও মেঘনা মোহনা পাড় হয়ে চাঁদপুর অভিমুখে ধাবমান";
        locationEn = "Cruising Meghna channel towards Chandpur estuary";
        nextStopBn = "চাঁদপুর তিন নদীর মোহনা";
        nextStopEn = "Chandpur 3-River Estuary";
        etaNextStopBn = "৪৫ মিনিটে";
        etaNextStopEn = "In 45 mins";
        riverDepthWarning = "caution";
      } else if (progressPercent < 80) {
        statusBn = "নদীতে দ্রুতগতিতে চলমান";
        statusEn = "Cruising River Channel";
        statusColor = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800";
        locationBn = "মুন্সীগঞ্জ ধলেশ্বরী মোহনা অতিক্রম করে ঢাকার দিকে অগ্রসরমান";
        locationEn = "Passing Munshiganj Dhaleshwari junction towards Dhaka";
        nextStopBn = "বুড়িগঙ্গা নদী প্রবেশদ্বার";
        nextStopEn = "Buriganga River Gateway";
        etaNextStopBn = "৩৫ মিনিটে";
        etaNextStopEn = "In 35 mins";
      } else {
        statusBn = "গন্তব্যে পৌঁছার প্রস্তুতি";
        statusEn = "Arriving Destination";
        statusColor = "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-800";
        locationBn = "বুড়িগঙ্গা নদী সদরঘাট ১-৬ নং পন্টুনে নোঙরের প্রস্তুতি নিচ্ছে";
        locationEn = "Buriganga River approaching Sadarghat Pontoons 1-6";
        nextStopBn = "ঢাকা সদরঘাট লঞ্চ টার্মিনাল";
        nextStopEn = "Dhaka Sadarghat Launch Terminal";
        etaNextStopBn = "১০ মিনিটে";
        etaNextStopEn = "In 10 mins";
        speedKnots = Math.max(5.5, speedKnots - 6);
      }
    }
  } else {
    // Docked or preparing for next turnaround
    progressPercent = 100;
    statusBn = "মধ্যবর্তী ঘাটে নোঙর";
    statusEn = "At Transit Ghat";
    statusColor = "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-800";
    locationBn = `${destinationBn} ঘাটে যাত্রাবিরতি ও পরবর্তী ট্রিপের প্রস্তুতি`;
    locationEn = `Docked at ${destinationEn}, preparing for next departure`;
    speedKnots = 0;
    nextStopBn = "পরবর্তী নির্ধারিত ট্রিপ";
    nextStopEn = "Next Scheduled Trip";
    etaNextStopBn = "শিডিউল অনুযায়ী";
    etaNextStopEn = "As per schedule";
  }

  const liveSpeedKmH = Math.round(speedKnots * 1.852);

  // Generate dynamic stoppage progression (reversed for down-line)
  const stopsSource = direction === "up" ? launch.routeStops : [...launch.routeStops].reverse();
  const stoppages: LaunchLiveStop[] = stopsSource.map((stop, idx) => {
    const totalStops = stopsSource.length;
    const stopProgressThreshold = (idx / (totalStops - 1)) * 100;
    const isPassed = progressPercent > stopProgressThreshold;
    const isCurrent = !isPassed && (idx === 0 || progressPercent >= ((idx - 1) / (totalStops - 1)) * 100);

    return {
      stopNameBn: stop.nameBn,
      stopNameEn: stop.nameEn,
      distanceKm: stop.km,
      scheduledTimeStr: `${(Math.floor(baseDepHour + (idx * 1.5)) % 12 || 12)}:${idx % 2 === 0 ? "০০" : "৩০"} ${baseDepHour + idx * 1.5 >= 12 && baseDepHour + idx * 1.5 < 24 ? "PM" : "AM"}`,
      isPassed,
      isCurrent,
    };
  });

  const depHour = Math.floor(baseDepHour);
  const depMin = Math.round((baseDepHour - depHour) * 60);
  const depAmPm = depHour >= 12 ? "PM" : "AM";
  const depHour12 = depHour % 12 || 12;
  const departureTimeStr = `${depHour12}:${depMin < 10 ? "0" : ""}${depMin} ${depAmPm}`;

  const arrHour = Math.floor((baseDepHour + launch.durationHours) % 24);
  const arrMin = Math.round(((baseDepHour + launch.durationHours) % 1) * 60);
  const arrAmPm = arrHour >= 12 ? "PM" : "AM";
  const arrHour12 = arrHour % 12 || 12;
  const expectedArrivalTimeStr = `${arrHour12}:${arrMin < 10 ? "0" : ""}${arrMin} ${arrAmPm}`;

  return {
    id: `${launch.id}-${direction}`,
    vesselNameBn: launch.vesselNameBn,
    vesselNameEn: launch.vesselNameEn,
    routeBn,
    routeEn,
    departurePointBn,
    departurePointEn,
    destinationBn,
    destinationEn,
    departureTimeStr,
    expectedArrivalTimeStr,
    currentRiverLocationBn: locationBn,
    currentRiverLocationEn: locationEn,
    liveSpeedKnots: speedKnots,
    liveSpeedKmH,
    progressPercent,
    liveStatusBn: statusBn,
    liveStatusEn: statusEn,
    liveStatusColor: statusColor,
    nextStoppageBn: nextStopBn,
    nextStoppageEn: nextStopEn,
    etaNextStopBn: etaNextStopBn,
    etaNextStopEn: etaNextStopEn,
    riverDepthWarning,
    passengerCapacity: launch.passengerCapacity,
    contactNumber: launch.contactNumber,
    stoppages,
    cabins: launch.cabins,
    onlineBookingUrl: launch.onlineBookingUrl,
    serviceCategory: launch.serviceCategory,
    direction,
    directionNameBn,
    directionNameEn,
  };
}

export function getAllLiveLaunches(direction: "up" | "down" = "up"): DynamicLaunchTracking[] {
  return BANGLADESH_LAUNCH_DATABASE.map((l) => getLiveLaunchStatus(l.id, direction));
}
