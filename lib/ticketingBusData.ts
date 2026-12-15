// lib/ticketingBusData.ts
// Intercity bus details collected from the Shohoz and BDTickets
// booking platforms, keyed by district id (lib/intercityBusData).
//
// Honesty rules:
// - Shohoz figures come from the collected listing snapshot of
//   17 November 2026 (lib/shohozScrapedData.json, same data behind
//   /api/shohoz-buses): listed trip counts, fare range of the
//   sampled schedules (outliers removed), sample departure times
//   and frequent boarding points. This is NOT live data — times,
//   fares and seats for a travel date are final only on the
//   booking page.
// - BDTickets entries use the collected route/operator directory
//   (lib/bdticketsData.ts) for platform availability, operator
//   names and the booking deep link only. Its templated price
//   fields are NOT shown, because they were never verified
//   against live listings.
// - Booking buttons deep-link to the platforms' own search pages
//   (Shohoz search URL pattern and BDTickets route URL verified
//   Dec 2026). Platform hotlines: Shohoz 16374, BDTickets 16460
//   (shown on their sites, checked 15 Dec 2026).

export interface ShohozRouteDetail {
  cityEn: string;
  labelBn: string | null;
  labelEn: string | null;
  trips: number;
  fareMin: number | null;
  fareMax: number | null;
  operators: string[];
  sampleTimes: string[];
  boarding: string[];
  acTrips: number;
  sampleTrips: number;
}

export interface BdTicketsRouteDetail {
  slug: string;
  url: string;
  labelBn: string | null;
  labelEn: string | null;
  operators: string[];
}

export interface DistrictTicketing {
  shohoz: ShohozRouteDetail[];
  bdtickets: BdTicketsRouteDetail | null;
}

export const SHOHOZ_COLLECTED_BN = "১৭ নভেম্বর ২০২৬";
export const SHOHOZ_COLLECTED_EN = "17 November 2026";

export const TICKETING_BY_DISTRICT: Record<string, DistrictTicketing> = {
 "chattogram": {
  "shohoz": [
   {
    "cityEn": "Chittagong",
    "labelBn": null,
    "labelEn": null,
    "trips": 123,
    "fareMin": 700,
    "fareMax": 1200,
    "operators": [
     "Hanif Enterprise",
     "SHOHAGH PARIBAHAN",
     "Soudia Coach Service",
     "Relax Transport",
     "Royal Coach",
     "Saintmartin Hyundai (Robi Express)",
     "Qatar Paribahan",
     "Evergreen Transport Ltd"
    ],
    "sampleTimes": [
     "04:00",
     "05:30",
     "07:00",
     "08:00",
     "09:00",
     "10:00"
    ],
    "boarding": [
     "Kallyanpur BRTC Counter",
     "Gabtoli AC Counter",
     "Saydabad B 5 Counter",
     "Fokirapool B 4 Counter"
    ],
    "acTrips": 7,
    "sampleTrips": 25
   }
  ],
  "bdtickets": null
 },
 "coxs-bazar": {
  "shohoz": [
   {
    "cityEn": "Cox's Bazar",
    "labelBn": null,
    "labelEn": null,
    "trips": 51,
    "fareMin": 700,
    "fareMax": 2200,
    "operators": [
     "Soudia Coach Service",
     "Hanif Enterprise",
     "Saintmartin Hyundai (Robi Express)",
     "ROYAL COX SERVICE",
     "SHYAMOLI PARIBAHAN",
     "Qatar Paribahan",
     "Evergreen Transport Ltd",
     "Saintmartin Travels"
    ],
    "sampleTimes": [
     "06:00",
     "18:30",
     "19:45",
     "20:30",
     "21:00",
     "21:15"
    ],
    "boarding": [
     "Bishmile bus point",
     "Arambag Bus Point",
     "Chandra Bus Point",
     "Nabinagar Bus Point"
    ],
    "acTrips": 15,
    "sampleTrips": 25
   },
   {
    "cityEn": "Teknaf",
    "labelBn": "টেকনাফ",
    "labelEn": "Teknaf",
    "trips": 1,
    "fareMin": 2200,
    "fareMax": 2200,
    "operators": [
     "Saintmartin Travels"
    ],
    "sampleTimes": [
     "20:00"
    ],
    "boarding": [
     "Arambag Bus Point"
    ],
    "acTrips": 1,
    "sampleTrips": 1
   }
  ],
  "bdtickets": {
   "slug": "coxs-bazar",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-coxs-bazar",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Shohagh Paribahan",
    "London Express",
    "Saintmartin Paribahan",
    "Soudia Coach Service"
   ]
  }
 },
 "sylhet": {
  "shohoz": [
   {
    "cityEn": "Sylhet",
    "labelBn": null,
    "labelEn": null,
    "trips": 108,
    "fareMin": 700,
    "fareMax": 1000,
    "operators": [
     "Hanif Enterprise",
     "Ena Transport (Pvt) Ltd",
     "Bilash Paribahan",
     "SHYAMOLI PARIBAHAN",
     "Paradise Express"
    ],
    "sampleTimes": [
     "04:30",
     "06:00",
     "07:30",
     "08:40",
     "10:00",
     "11:00"
    ],
    "boarding": [
     "Airport Bus Point",
     "Abdullahpur Bus Point",
     "Mohakhali Bus Point",
     "BGB Market (Uttara)"
    ],
    "acTrips": 4,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "sylhet",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-sylhet",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Green Line Paribahan",
    "Shyamoli N.R. Travels",
    "Hanif Enterprise",
    "London Express",
    "Econo Service"
   ]
  }
 },
 "rajshahi": {
  "shohoz": [
   {
    "cityEn": "Rajshahi",
    "labelBn": null,
    "labelEn": null,
    "trips": 75,
    "fareMin": 790,
    "fareMax": 900,
    "operators": [
     "Akota Transport",
     "Hanif Enterprise",
     "KTC Hanif",
     "Rohonpur Travels",
     "Evergreen Transport Ltd"
    ],
    "sampleTimes": [
     "05:00",
     "06:15",
     "07:30",
     "09:00",
     "11:00",
     "12:00"
    ],
    "boarding": [
     "Kallyanpur KP1",
     "Mohakhali Bus Point",
     "Abdullahpur Bus Point",
     "Baipail Bus point"
    ],
    "acTrips": 1,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "rajshahi",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-rajshahi",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Desh Travels",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Silk Line Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "khulna": {
  "shohoz": [
   {
    "cityEn": "Khulna",
    "labelBn": null,
    "labelEn": null,
    "trips": 138,
    "fareMin": 730,
    "fareMax": 1050,
    "operators": [
     "Tungipara Express",
     "Dola Paribahan Ltd",
     "SHOHAGH PARIBAHAN",
     "Ena Transport (Pvt) Ltd",
     "Hanif Enterprise",
     "Diganta Paribahan",
     "Master Travels",
     "Comfort Line Pvt Ltd"
    ],
    "sampleTimes": [
     "04:45",
     "05:30",
     "05:50",
     "06:15",
     "06:25",
     "06:55"
    ],
    "boarding": [
     "Gulistan Bus point",
     "Dholaipar-2 bus point",
     "Abdullahpur",
     "AIRPORT"
    ],
    "acTrips": 3,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "khulna",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-khulna",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shohagh Paribahan",
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "barishal": {
  "shohoz": [
   {
    "cityEn": "Barisal",
    "labelBn": null,
    "labelEn": null,
    "trips": 122,
    "fareMin": 600,
    "fareMax": 750,
    "operators": [
     "LABIBA Classic Ltd",
     "SHYAMOLI PARIBAHAN",
     "Ena Transport (Pvt) Ltd",
     "Hanif Enterprise",
     "SHOHAGH PARIBAHAN"
    ],
    "sampleTimes": [
     "00:00",
     "02:30",
     "05:45",
     "06:15",
     "06:30",
     "07:15"
    ],
    "boarding": [
     "Dhaka (Abdullahpur)",
     "MIRPUR RAINKHOLA COUNTER",
     "GABTOLI CTG ZONE COUNTER",
     "KALLYANPUR BRTC"
    ],
    "acTrips": 1,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "barisal",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-barisal",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Sakura Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service",
    "Green Line Paribahan",
    "Shyamoli N.R. Travels"
   ]
  }
 },
 "rangpur": {
  "shohoz": [
   {
    "cityEn": "Rangpur",
    "labelBn": null,
    "labelEn": null,
    "trips": 299,
    "fareMin": 700,
    "fareMax": 1300,
    "operators": [
     "Ahnaf Transport(Pvt) Ltd",
     "Orin Travels",
     "Hanif Enterprise",
     "S.R Travels (Pvt) Ltd",
     "Fahamida Haque",
     "Nabil Paribahan",
     "SHYAMOLI PARIBAHAN",
     "Agomony Express"
    ],
    "sampleTimes": [
     "05:30",
     "06:15",
     "06:30",
     "07:00",
     "07:30",
     "08:00"
    ],
    "boarding": [
     "Kallyanpur Bus Point",
     "Mohakhali Bus Terminal",
     "Technical Bus Point",
     "Gabtoli Terminal 2"
    ],
    "acTrips": 4,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "rangpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-rangpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "bogura": {
  "shohoz": [
   {
    "cityEn": "Bogura",
    "labelBn": null,
    "labelEn": null,
    "trips": 521,
    "fareMin": 550,
    "fareMax": 700,
    "operators": [
     "Akota Transport",
     "Hanif Enterprise",
     "Shah Sultan",
     "Orin Travels",
     "SHYAMOLI PARIBAHAN",
     "S.R Travels (Pvt) Ltd",
     "Alhamra Paribahan",
     "Agomony Express"
    ],
    "sampleTimes": [
     "00:30",
     "05:30",
     "06:00",
     "06:30",
     "06:45",
     "07:00"
    ],
    "boarding": [
     "Mohakhali Bus Point",
     "Kallyanpur Bus Point",
     "Abdullahpur Bus Point-1",
     "Kallyanpur KP 2 Counter"
    ],
    "acTrips": 1,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "bogura",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-bogura",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "jashore": {
  "shohoz": [
   {
    "cityEn": "Jessore",
    "labelBn": null,
    "labelEn": null,
    "trips": 118,
    "fareMin": 650,
    "fareMax": 1050,
    "operators": [
     "Satkhira Line",
     "SHOHAGH PARIBAHAN",
     "Master Travels",
     "Star Deluxe",
     "Tungipara Express",
     "Hanif Enterprise",
     "Jamuna Line Paribahan",
     "Diganta Paribahan"
    ],
    "sampleTimes": [
     "05:30",
     "05:40",
     "06:10",
     "06:30",
     "06:55",
     "07:05"
    ],
    "boarding": [
     "BASHUNDHARA",
     "AIRPORT",
     "Badda",
     "MALIBAGH BAZAR"
    ],
    "acTrips": 3,
    "sampleTrips": 25
   },
   {
    "cityEn": "Benapole",
    "labelBn": "বেনাপোল",
    "labelEn": "Benapole",
    "trips": 39,
    "fareMin": 700,
    "fareMax": 1700,
    "operators": [
     "SHOHAGH PARIBAHAN",
     "Hanif Enterprise",
     "SHYAMOLI PARIBAHAN",
     "Royal Coach"
    ],
    "sampleTimes": [
     "05:40",
     "06:30",
     "09:30",
     "12:30",
     "15:30",
     "18:15"
    ],
    "boarding": [
     "BASHUNDHARA",
     "Badda",
     "Abdullahpur",
     "AIRPORT"
    ],
    "acTrips": 7,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "jessore",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-jessore",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shohagh Paribahan",
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "kushtia": {
  "shohoz": [
   {
    "cityEn": "Kushtia",
    "labelBn": null,
    "labelEn": null,
    "trips": 21,
    "fareMin": 650,
    "fareMax": 750,
    "operators": [
     "Hanif Enterprise",
     "JR Paribahan",
     "KTC Hanif",
     "SHYAMOLI PARIBAHAN"
    ],
    "sampleTimes": [
     "07:00",
     "10:15",
     "13:00",
     "16:30",
     "21:30",
     "23:30"
    ],
    "boarding": [
     "Kallyanpur BRTC Counter",
     "Kallyanpur Bus Point",
     "Gabtoli Bus Point",
     "Kallyanpur KP1"
    ],
    "acTrips": 0,
    "sampleTrips": 21
   }
  ],
  "bdtickets": {
   "slug": "kushtia",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-kushtia",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shohagh Paribahan",
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "dinajpur": {
  "shohoz": [
   {
    "cityEn": "Dinajpur",
    "labelBn": null,
    "labelEn": null,
    "trips": 75,
    "fareMin": 700,
    "fareMax": 1500,
    "operators": [
     "Hanif Enterprise",
     "Nabil Paribahan",
     "SHYAMOLI PARIBAHAN",
     "S.R Travels (Pvt) Ltd",
     "Rahbar Enterprise",
     "Rozina Enterprise",
     "Green Bangla Travels",
     "Asad Enterprise"
    ],
    "sampleTimes": [
     "07:00",
     "08:30",
     "09:15",
     "10:30",
     "11:30",
     "14:00"
    ],
    "boarding": [
     "Ring Road",
     "Kallyanpur KP 3 Counter",
     "Gabtoli Mazar Road",
     "Kallyanpur Bus Point"
    ],
    "acTrips": 4,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "dinajpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-dinajpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "feni": {
  "shohoz": [
   {
    "cityEn": "Feni",
    "labelBn": null,
    "labelEn": null,
    "trips": 1,
    "fareMin": 1500,
    "fareMax": 1500,
    "operators": [
     "Shanto Travels"
    ],
    "sampleTimes": [
     "22:50"
    ],
    "boarding": [
     "Chandra Bus Point",
     "Gazipur Bus Point",
     "Abdullahpur Bus Point"
    ],
    "acTrips": 1,
    "sampleTrips": 1
   }
  ],
  "bdtickets": null
 },
 "cumilla": {
  "shohoz": [
   {
    "cityEn": "Cumilla",
    "labelBn": null,
    "labelEn": null,
    "trips": 1,
    "fareMin": 1400,
    "fareMax": 1400,
    "operators": [
     "Shanto Travels"
    ],
    "sampleTimes": [
     "22:50"
    ],
    "boarding": [
     "Chandra Bus Point",
     "Gazipur Bus Point",
     "Abdullahpur Bus Point"
    ],
    "acTrips": 1,
    "sampleTrips": 1
   }
  ],
  "bdtickets": {
   "slug": "comilla",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-comilla",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "mymensingh": {
  "shohoz": [
   {
    "cityEn": "Mymensingh",
    "labelBn": null,
    "labelEn": null,
    "trips": 5,
    "fareMin": 700,
    "fareMax": 700,
    "operators": [
     "Poly Poribahan"
    ],
    "sampleTimes": [
     "09:00",
     "13:00",
     "15:00",
     "20:00",
     "22:00"
    ],
    "boarding": [
     "Mohakhali Bus Terminal",
     "Uttara Bns Bus stand",
     "Tongi (Station Road)",
     "Board Bazar Gazipur"
    ],
    "acTrips": 0,
    "sampleTrips": 5
   }
  ],
  "bdtickets": {
   "slug": "mymensingh",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-mymensingh",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "panchagarh": {
  "shohoz": [
   {
    "cityEn": "Panchagarh",
    "labelBn": null,
    "labelEn": null,
    "trips": 40,
    "fareMin": 800,
    "fareMax": 1200,
    "operators": [
     "Hanif Enterprise",
     "Nabil Paribahan",
     "SHYAMOLI PARIBAHAN",
     "New Shalki Super",
     "New Dhaka Express",
     "Jaheda Enterprise",
     "Rozina Enterprise",
     "Bablu Enterprise"
    ],
    "sampleTimes": [
     "07:00",
     "10:30",
     "17:00",
     "19:00",
     "20:15",
     "21:30"
    ],
    "boarding": [
     "Abdullahpur",
     "Gabtoli Mazar Road",
     "Ring Road",
     "Kallyanpur KP 3 Counter"
    ],
    "acTrips": 0,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "panchagarh",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-panchagarh",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "moulvibazar": {
  "shohoz": [
   {
    "cityEn": "Sreemangal",
    "labelBn": "শ্রীমঙ্গল",
    "labelEn": "Sreemangal",
    "trips": 42,
    "fareMin": 650,
    "fareMax": 850,
    "operators": [
     "Hanif Enterprise",
     "Ena Transport (Pvt) Ltd",
     "Bilash Paribahan"
    ],
    "sampleTimes": [
     "05:15",
     "07:10",
     "09:30",
     "12:00",
     "14:00",
     "16:30"
    ],
    "boarding": [
     "Fokirapool B 4 Counter",
     "Airport Bus Point",
     "Saydabad B 5 Counter",
     "Fokirapool B 4[2] Counter"
    ],
    "acTrips": 5,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "moulvibazar",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-moulvibazar",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Green Line Paribahan",
    "Shyamoli N.R. Travels",
    "Hanif Enterprise",
    "London Express",
    "Econo Service"
   ]
  }
 },
 "patuakhali": {
  "shohoz": [
   {
    "cityEn": "Kuakata",
    "labelBn": "কুয়াকাটা",
    "labelEn": "Kuakata",
    "trips": 21,
    "fareMin": 900,
    "fareMax": 1000,
    "operators": [
     "LABIBA Classic Ltd",
     "Ena Transport (Pvt) Ltd",
     "SHYAMOLI PARIBAHAN"
    ],
    "sampleTimes": [
     "00:30",
     "07:15",
     "09:45",
     "21:15",
     "22:40",
     "23:55"
    ],
    "boarding": [
     "Abdullahupur Bus point",
     "Gabtoli Bus Terminal",
     "Dolaipar Bus Point",
     "Abdullahpur"
    ],
    "acTrips": 0,
    "sampleTrips": 21
   },
   {
    "cityEn": "Patuakhali",
    "labelBn": null,
    "labelEn": null,
    "trips": 52,
    "fareMin": 750,
    "fareMax": 850,
    "operators": [
     "LABIBA Classic Ltd",
     "Ena Transport (Pvt) Ltd",
     "SHYAMOLI PARIBAHAN",
     "Hanif Enterprise"
    ],
    "sampleTimes": [
     "00:15",
     "06:00",
     "08:00",
     "08:50",
     "11:00",
     "12:45"
    ],
    "boarding": [
     "Dolaipar Bus Point",
     "Abdullahpur",
     "Abdullahpur Bus Point",
     "Azampur Bus Point"
    ],
    "acTrips": 0,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "patuakhali",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-patuakhali",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Sakura Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service",
    "Green Line Paribahan",
    "Shyamoli N.R. Travels"
   ]
  }
 },
 "bandarban": {
  "shohoz": [
   {
    "cityEn": "Bandarban",
    "labelBn": null,
    "labelEn": null,
    "trips": 10,
    "fareMin": 700,
    "fareMax": 1400,
    "operators": [
     "Hanif Enterprise",
     "SHYAMOLI PARIBAHAN",
     "Soudia Coach Service",
     "Saintmartin Hyundai (Robi Express)"
    ],
    "sampleTimes": [
     "07:30",
     "20:30",
     "21:00",
     "22:15",
     "23:15",
     "23:45"
    ],
    "boarding": [
     "Saydabad B 5 Counter",
     "Kallyanpur BRTC Counter",
     "Arambag Bus Point",
     "Fokirapool B 4 Counter"
    ],
    "acTrips": 4,
    "sampleTrips": 10
   }
  ],
  "bdtickets": {
   "slug": "bandarban",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-bandarban",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shyamoli N.R. Travels",
    "Saintmartin Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service"
   ]
  }
 },
 "satkhira": {
  "shohoz": [
   {
    "cityEn": "Satkhira",
    "labelBn": null,
    "labelEn": null,
    "trips": 67,
    "fareMin": 700,
    "fareMax": 1400,
    "operators": [
     "Satkhira Line",
     "Tungipara Express",
     "SHOHAGH PARIBAHAN",
     "Master Travels",
     "Hanif Enterprise",
     "Jamuna Line Paribahan",
     "Comfort Line Pvt Ltd"
    ],
    "sampleTimes": [
     "05:30",
     "06:15",
     "07:05",
     "08:00",
     "08:25",
     "09:30"
    ],
    "boarding": [
     "Shyamoli Bus Point",
     "Gulistan Bus point",
     "Dholaipar-2 bus point",
     "Abdullahpur"
    ],
    "acTrips": 5,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "satkhira",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-satkhira",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shohagh Paribahan",
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "pabna": {
  "shohoz": [
   {
    "cityEn": "Pabna",
    "labelBn": null,
    "labelEn": null,
    "trips": 19,
    "fareMin": 400,
    "fareMax": 800,
    "operators": [
     "PABNA EXPRESS",
     "SHYAMOLI PARIBAHAN",
     "Alhamra Paribahan"
    ],
    "sampleTimes": [
     "06:00",
     "09:15",
     "12:00",
     "14:00",
     "16:30",
     "20:30"
    ],
    "boarding": [
     "Technical Bus Point",
     "Gabtoli Bus Point",
     "Hemayetpur Bus Point",
     "Savar Bus Point"
    ],
    "acTrips": 2,
    "sampleTrips": 19
   }
  ],
  "bdtickets": {
   "slug": "pabna",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-pabna",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Desh Travels",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Silk Line Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "natore": {
  "shohoz": [
   {
    "cityEn": "Natore",
    "labelBn": null,
    "labelEn": null,
    "trips": 77,
    "fareMin": 650,
    "fareMax": 800,
    "operators": [
     "Akota Transport",
     "Hanif Enterprise",
     "KTC Hanif",
     "Rohonpur Travels",
     "Evergreen Transport Ltd"
    ],
    "sampleTimes": [
     "05:00",
     "06:15",
     "07:30",
     "09:00",
     "11:00",
     "12:00"
    ],
    "boarding": [
     "Kallyanpur KP1",
     "Mohakhali Bus Point",
     "Abdullahpur Bus Point",
     "Baipail Bus point"
    ],
    "acTrips": 1,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "natore",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-natore",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Desh Travels",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Silk Line Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "sirajganj": {
  "shohoz": [
   {
    "cityEn": "Sirajganj",
    "labelBn": null,
    "labelEn": null,
    "trips": 82,
    "fareMin": 350,
    "fareMax": 700,
    "operators": [
     "Akota Transport",
     "Hanif Enterprise",
     "Orin Travels",
     "PABNA EXPRESS",
     "Alhamra Paribahan"
    ],
    "sampleTimes": [
     "05:00",
     "06:00",
     "07:00",
     "07:30",
     "09:00",
     "11:15"
    ],
    "boarding": [
     "Abdullahpur Bus Point",
     "Gabtoli Bus Point",
     "Savar Bus Point",
     "Hemayetpur Bus Point"
    ],
    "acTrips": 0,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "sirajganj",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-sirajganj",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Desh Travels",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Silk Line Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "barguna": {
  "shohoz": [
   {
    "cityEn": "Barguna",
    "labelBn": null,
    "labelEn": null,
    "trips": 24,
    "fareMin": 750,
    "fareMax": 850,
    "operators": [
     "LABIBA Classic Ltd",
     "Hanif Enterprise",
     "Ena Transport (Pvt) Ltd"
    ],
    "sampleTimes": [
     "00:15",
     "06:30",
     "08:15",
     "15:40",
     "20:00",
     "22:45"
    ],
    "boarding": [
     "Norda",
     "Dolaipar Bus Point",
     "Hasnabad Bus Point",
     "Abdullahupur Bus point"
    ],
    "acTrips": 0,
    "sampleTrips": 24
   }
  ],
  "bdtickets": {
   "slug": "barguna",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-barguna",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Sakura Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service",
    "Green Line Paribahan",
    "Shyamoli N.R. Travels"
   ]
  }
 },
 "faridpur": {
  "shohoz": [
   {
    "cityEn": "Faridpur",
    "labelBn": null,
    "labelEn": null,
    "trips": 6,
    "fareMin": 500,
    "fareMax": 700,
    "operators": [
     "Hanif Enterprise",
     "Comfort Line Pvt Ltd"
    ],
    "sampleTimes": [
     "06:25",
     "07:15",
     "10:00",
     "20:15",
     "20:30",
     "22:00"
    ],
    "boarding": [
     "Gabtoli Terminal 1",
     "Ullail Counter",
     "Savar Bus Point",
     "Nabinagar Bus Point"
    ],
    "acTrips": 0,
    "sampleTrips": 6
   }
  ],
  "bdtickets": {
   "slug": "faridpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-faridpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "gopalganj": {
  "shohoz": [
   {
    "cityEn": "Gopalganj",
    "labelBn": null,
    "labelEn": null,
    "trips": 178,
    "fareMin": 550,
    "fareMax": 950,
    "operators": [
     "Tungipara Express",
     "Dola Paribahan Ltd",
     "SHOHAGH PARIBAHAN",
     "Ena Transport (Pvt) Ltd",
     "Hanif Enterprise",
     "Comfort Line Pvt Ltd",
     "Diganta Paribahan",
     "Master Travels"
    ],
    "sampleTimes": [
     "04:45",
     "05:10",
     "05:30",
     "05:45",
     "06:05",
     "06:15"
    ],
    "boarding": [
     "Gulistan Bus point",
     "Dholaipar-2 bus point",
     "Abdullahpur",
     "Mirpur 11.5 Bus Point"
    ],
    "acTrips": 2,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "gopalganj",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-gopalganj",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "meherpur": {
  "shohoz": [
   {
    "cityEn": "Meherpur",
    "labelBn": null,
    "labelEn": null,
    "trips": 40,
    "fareMin": 700,
    "fareMax": 1100,
    "operators": [
     "Royal Express",
     "SHYAMOLI PARIBAHAN",
     "JR Paribahan",
     "KTC Hanif"
    ],
    "sampleTimes": [
     "07:00",
     "08:45",
     "10:30",
     "13:30",
     "15:30",
     "18:30"
    ],
    "boarding": [
     "Gabtoli Bus Point",
     "Kallyanpur Bus Point",
     "Gabtoli Bus Terminal",
     "Dhaka (Abdullahpur)"
    ],
    "acTrips": 2,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "meherpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-meherpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "chuadanga": {
  "shohoz": [
   {
    "cityEn": "Chuadanga",
    "labelBn": null,
    "labelEn": null,
    "trips": 27,
    "fareMin": 700,
    "fareMax": 1100,
    "operators": [
     "Royal Express",
     "JR Paribahan"
    ],
    "sampleTimes": [
     "07:00",
     "09:30",
     "12:30",
     "15:30",
     "20:30",
     "23:15"
    ],
    "boarding": [
     "Gabtoli Bus Terminal",
     "Saydabad Bus_Point",
     "Gabtoli Bus Point",
     "Dhaka (Abdullahpur)"
    ],
    "acTrips": 3,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "chuadanga",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-chuadanga",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "gaibandha": {
  "shohoz": [
   {
    "cityEn": "Gaibandha",
    "labelBn": null,
    "labelEn": null,
    "trips": 90,
    "fareMin": 700,
    "fareMax": 800,
    "operators": [
     "Hanif Enterprise",
     "Orin Travels",
     "Alhamra Paribahan",
     "S.R Travels (Pvt) Ltd"
    ],
    "sampleTimes": [
     "05:30",
     "06:30",
     "07:30",
     "09:00",
     "10:00",
     "11:00"
    ],
    "boarding": [
     "Mohakhali Bus Terminal",
     "Uttara Azampur Bus Point",
     "Abdullahpur. Bus Point",
     "Kallyanpur Bus Point"
    ],
    "acTrips": 2,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "gaibandha",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-gaibandha",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "kurigram": {
  "shohoz": [
   {
    "cityEn": "Kurigram",
    "labelBn": null,
    "labelEn": null,
    "trips": 30,
    "fareMin": 700,
    "fareMax": 1200,
    "operators": [
     "Fahamida Haque",
     "Nabil Paribahan",
     "ALANGKER Classic",
     "Hanif Enterprise",
     "S N Paribahan",
     "Khaja Travels",
     "Haque Special"
    ],
    "sampleTimes": [
     "07:00",
     "09:30",
     "19:15",
     "20:00",
     "21:15",
     "22:30"
    ],
    "boarding": [
     "Gabtoli Mazar Road",
     "Hemayetpur Bus Point",
     "Asad Gate Bus Point",
     "Nabinagar Bus Point"
    ],
    "acTrips": 3,
    "sampleTrips": 25
   }
  ],
  "bdtickets": null
 },
 "nilphamari": {
  "shohoz": [
   {
    "cityEn": "Nilphamari",
    "labelBn": null,
    "labelEn": null,
    "trips": 24,
    "fareMin": 700,
    "fareMax": 1600,
    "operators": [
     "Shalki Classic",
     "Nabil Paribahan",
     "S.R Travels (Pvt) Ltd",
     "Hanif Enterprise",
     "SHYAMOLI PARIBAHAN",
     "New Dhaka Express",
     "46 Express Ltd"
    ],
    "sampleTimes": [
     "08:00",
     "09:45",
     "19:30",
     "21:00",
     "22:00",
     "23:00"
    ],
    "boarding": [
     "Savar Bus Point",
     "Gabtoli Mazar Road",
     "Hemayetpur Bus Point",
     "Mazar Road Bus Point"
    ],
    "acTrips": 6,
    "sampleTrips": 24
   }
  ],
  "bdtickets": {
   "slug": "nilphamari",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-nilphamari",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Nabil Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "thakurgaon": {
  "shohoz": [
   {
    "cityEn": "Thakurgaon",
    "labelBn": null,
    "labelEn": null,
    "trips": 63,
    "fareMin": 800,
    "fareMax": 1100,
    "operators": [
     "Hanif Enterprise",
     "Nabil Paribahan",
     "New Shalki Super",
     "New Dhaka Express",
     "Rozina Enterprise",
     "Anas Enterprise",
     "Jaheda Enterprise",
     "Green Bangla Travels"
    ],
    "sampleTimes": [
     "07:00",
     "08:30",
     "10:30",
     "13:30",
     "17:00",
     "18:30"
    ],
    "boarding": [
     "Ring Road",
     "Gabtoli Mazar Road",
     "Kallyanpur KP 3 Counter",
     "Abdullahpur"
    ],
    "acTrips": 0,
    "sampleTrips": 25
   }
  ],
  "bdtickets": {
   "slug": "thakurgaon",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-thakurgaon",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "khagrachhari": {
  "shohoz": [],
  "bdtickets": {
   "slug": "khagrachari",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-khagrachari",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shyamoli N.R. Travels",
    "Saintmartin Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service"
   ]
  }
 },
 "rangamati": {
  "shohoz": [],
  "bdtickets": {
   "slug": "rangamati",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-rangamati",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shyamoli N.R. Travels",
    "Saintmartin Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service"
   ]
  }
 },
 "bagerhat": {
  "shohoz": [],
  "bdtickets": {
   "slug": "bagerhat",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-bagerhat",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Shohagh Paribahan",
    "Green Line Paribahan",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Desh Travels"
   ]
  }
 },
 "pirojpur": {
  "shohoz": [],
  "bdtickets": {
   "slug": "pirojpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-pirojpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Sakura Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service",
    "Green Line Paribahan",
    "Shyamoli N.R. Travels"
   ]
  }
 },
 "chapainawabganj": {
  "shohoz": [],
  "bdtickets": {
   "slug": "chapainawabganj",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-chapainawabganj",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Desh Travels",
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Silk Line Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "jhalokati": {
  "shohoz": [],
  "bdtickets": {
   "slug": "jhalokathi",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-jhalokathi",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Sakura Paribahan",
    "Hanif Enterprise",
    "Soudia Coach Service",
    "Green Line Paribahan",
    "Shyamoli N.R. Travels"
   ]
  }
 },
 "magura": {
  "shohoz": [],
  "bdtickets": {
   "slug": "magura",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-magura",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "naogaon": {
  "shohoz": [],
  "bdtickets": {
   "slug": "naogaon",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-naogaon",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "jhenaidah": {
  "shohoz": [],
  "bdtickets": {
   "slug": "jhenaidah",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-jhenaidah",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "tangail": {
  "shohoz": [],
  "bdtickets": {
   "slug": "tangail",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-tangail",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "sherpur": {
  "shohoz": [],
  "bdtickets": {
   "slug": "sherpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-sherpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "sunamganj": {
  "shohoz": [],
  "bdtickets": {
   "slug": "sunamganj",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-sunamganj",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "gazipur": {
  "shohoz": [],
  "bdtickets": {
   "slug": "gazipur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-gazipur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "noakhali": {
  "shohoz": [],
  "bdtickets": {
   "slug": "noakhali",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-noakhali",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "narsingdi": {
  "shohoz": [],
  "bdtickets": {
   "slug": "narsingdi",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-narsingdi",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "kishoreganj": {
  "shohoz": [],
  "bdtickets": {
   "slug": "kishoreganj",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-kishoreganj",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 },
 "jamalpur": {
  "shohoz": [],
  "bdtickets": {
   "slug": "jamalpur",
   "url": "https://bdtickets.com/travel/search/bus/dhaka-to-jamalpur",
   "labelBn": null,
   "labelEn": null,
   "operators": [
    "Hanif Enterprise",
    "Shyamoli N.R. Travels",
    "Green Line Paribahan"
   ]
  }
 }
};

/** Shohoz booking search deep link for tomorrow (Dhaka → city). */
export function shohozBookingUrl(cityEn: string): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const doj = `${String(d.getDate()).padStart(2, "0")}-${months[d.getMonth()]}-${d.getFullYear()}`;
  return `https://www.shohoz.com/bus-tickets/booking/bus/search/?doj=${doj}&fromcity=Dhaka&tocity=${encodeURIComponent(cityEn)}`;
}
