// lib/districtBusCompaniesData.ts - 4 Bus Companies with full Schedules for all districts in Bangladesh
export interface DistrictBusCompanySchedule {
  morning: string[];
  afternoon: string[];
  evening: string[];
  night: string[];
}

export interface DistrictBusCompany {
  nameBn: string;
  nameEn: string;
  operatorCode: string;
  badgeColor: string;
  busTypeBn: string;
  fareRangeBn: string;
  fareMinBdt: number;
  fareMaxBdt: number;
  boardingPointsBn: string[];
  counterHelpline: string;
  counterAddressBn: string;
  features: string[];
  schedules: DistrictBusCompanySchedule;
}

export interface DistrictBusScheduleInfo {
  districtId: string;
  districtNameBn: string;
  districtNameEn: string;
  divisionBn: string;
  distanceKm: number;
  estTravelTimeBn: string;
  popularBoardingDhaka: string;
  companies: DistrictBusCompany[];
}

export const ALL_DISTRICTS_BUS_SERVICES: DistrictBusScheduleInfo[] = [
  {
    "districtId": "dhaka",
    "districtNameBn": "ঢাকা",
    "districtNameEn": "Dhaka",
    "divisionBn": "ঢাকা",
    "distanceKm": 0,
    "estTravelTimeBn": "০ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, সায়েদাবাদ, মহাখালী, কল্যাণপুর, আরামবাগ",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "মহাখালী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "মহাখালী"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "coxs-bazar",
    "districtNameBn": "কক্সবাজার",
    "districtNameEn": "Cox's Bazar",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 395,
    "estTravelTimeBn": "৮-৯ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, আরামবাগ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৫৪৩ – ৳ ২,১৪৩",
        "fareMinBdt": 1543,
        "fareMaxBdt": 2143,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৯৪০ – ৳ ১,২৭২",
        "fareMinBdt": 940,
        "fareMaxBdt": 1272,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "সেন্টমার্টিন ট্রাভেলস",
        "nameEn": "Saintmartin Travels",
        "operatorCode": "ST",
        "badgeColor": "bg-cyan-600",
        "busTypeBn": "Hyundai Luxury Air-Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৫৪৩ – ৳ ২,১৪৩",
        "fareMinBdt": 1543,
        "fareMaxBdt": 2143,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01819-334455",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৯৪০ – ৳ ১,২৭২",
        "fareMinBdt": 940,
        "fareMaxBdt": 1272,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "chattogram",
    "districtNameBn": "চট্টগ্রাম",
    "districtNameEn": "Chattogram",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 245,
    "estTravelTimeBn": "৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, আরামবাগ, টিটি পাড়া",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৫৭ – ৳ ১,৩২৯",
        "fareMinBdt": 957,
        "fareMaxBdt": 1329,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "টিটি পাড়া"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৮৩ – ৳ ৭৮৯",
        "fareMinBdt": 583,
        "fareMaxBdt": 789,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "টিটি পাড়া"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "সেন্টমার্টিন ট্রাভেলস",
        "nameEn": "Saintmartin Travels",
        "operatorCode": "ST",
        "badgeColor": "bg-cyan-600",
        "busTypeBn": "Hyundai Luxury Air-Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৫৭ – ৳ ১,৩২৯",
        "fareMinBdt": 957,
        "fareMaxBdt": 1329,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "টিটি পাড়া"
        ],
        "counterHelpline": "01819-334455",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৮৩ – ৳ ৭৮৯",
        "fareMinBdt": 583,
        "fareMaxBdt": 789,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "টিটি পাড়া"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "sylhet",
    "districtNameBn": "সিলেট",
    "districtNameEn": "Sylhet",
    "divisionBn": "সিলেট",
    "distanceKm": 240,
    "estTravelTimeBn": "৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, সায়েদাবাদ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৩৮ – ৳ ১,৩০৩",
        "fareMinBdt": 938,
        "fareMaxBdt": 1303,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৭১ – ৳ ৭৭৩",
        "fareMinBdt": 571,
        "fareMaxBdt": 773,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৩৮ – ৳ ১,৩০৩",
        "fareMinBdt": 938,
        "fareMaxBdt": 1303,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৭১ – ৳ ৭৭৩",
        "fareMinBdt": 571,
        "fareMaxBdt": 773,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "rajshahi",
    "districtNameBn": "রাজশাহী",
    "districtNameEn": "Rajshahi",
    "divisionBn": "রাজশাহী",
    "distanceKm": 250,
    "estTravelTimeBn": "৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৭৭ – ৳ ১,৩৫৬",
        "fareMinBdt": 977,
        "fareMaxBdt": 1356,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৯৫ – ৳ ৮০৫",
        "fareMinBdt": 595,
        "fareMaxBdt": 805,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৭৭ – ৳ ১,৩৫৬",
        "fareMinBdt": 977,
        "fareMaxBdt": 1356,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৯৫ – ৳ ৮০৫",
        "fareMinBdt": 595,
        "fareMaxBdt": 805,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "khulna",
    "districtNameBn": "খুলনা",
    "districtNameEn": "Khulna",
    "divisionBn": "খুলনা",
    "distanceKm": 210,
    "estTravelTimeBn": "৪-৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮২০ – ৳ ১,১৩৯",
        "fareMinBdt": 820,
        "fareMaxBdt": 1139,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫০০ – ৳ ৬৭৬",
        "fareMinBdt": 500,
        "fareMaxBdt": 676,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮২০ – ৳ ১,১৩৯",
        "fareMinBdt": 820,
        "fareMaxBdt": 1139,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫০০ – ৳ ৬৭৬",
        "fareMinBdt": 500,
        "fareMaxBdt": 676,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "barishal",
    "districtNameBn": "বরিশাল",
    "districtNameEn": "Barishal",
    "divisionBn": "বরিশাল",
    "distanceKm": 180,
    "estTravelTimeBn": "৩-৪ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, গাবতলী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭০৩ – ৳ ৯৭৬",
        "fareMinBdt": 703,
        "fareMaxBdt": 976,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪২৮ – ৳ ৫৮০",
        "fareMinBdt": 428,
        "fareMaxBdt": 580,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭০৩ – ৳ ৯৭৬",
        "fareMinBdt": 703,
        "fareMaxBdt": 976,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪২৮ – ৳ ৫৮০",
        "fareMinBdt": 428,
        "fareMaxBdt": 580,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "rangpur",
    "districtNameBn": "রংপুর",
    "districtNameEn": "Rangpur",
    "divisionBn": "রংপুর",
    "distanceKm": 300,
    "estTravelTimeBn": "৬-৭ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, মহাখালী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৭২ – ৳ ১,৬২৮",
        "fareMinBdt": 1172,
        "fareMaxBdt": 1628,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭১৪ – ৳ ৯৬৬",
        "fareMinBdt": 714,
        "fareMaxBdt": 966,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৭২ – ৳ ১,৬২৮",
        "fareMinBdt": 1172,
        "fareMaxBdt": 1628,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭১৪ – ৳ ৯৬৬",
        "fareMinBdt": 714,
        "fareMaxBdt": 966,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "bogura",
    "districtNameBn": "বগুড়া",
    "districtNameEn": "Bogura",
    "divisionBn": "রাজশাহী",
    "distanceKm": 200,
    "estTravelTimeBn": "৪-৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, মহাখালী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "dinajpur",
    "districtNameBn": "দিনাজপুর",
    "districtNameEn": "Dinajpur",
    "divisionBn": "রংপুর",
    "distanceKm": 380,
    "estTravelTimeBn": "৭-৮ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৪৮৪ – ৳ ২,০৬১",
        "fareMinBdt": 1484,
        "fareMaxBdt": 2061,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৯০৪ – ৳ ১,২২৪",
        "fareMinBdt": 904,
        "fareMaxBdt": 1224,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৪৮৪ – ৳ ২,০৬১",
        "fareMinBdt": 1484,
        "fareMaxBdt": 2061,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৯০৪ – ৳ ১,২২৪",
        "fareMinBdt": 904,
        "fareMaxBdt": 1224,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "kuakata",
    "districtNameBn": "কুয়াকাটা",
    "districtNameEn": "Kuakata",
    "divisionBn": "বরিশাল",
    "distanceKm": 290,
    "estTravelTimeBn": "৫-৬ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, আরামবাগ",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৩৩ – ৳ ১,৫৭৪",
        "fareMinBdt": 1133,
        "fareMaxBdt": 1574,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "আরামবাগ"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৯০ – ৳ ৯৩৪",
        "fareMinBdt": 690,
        "fareMaxBdt": 934,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "আরামবাগ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৩৩ – ৳ ১,৫৭৪",
        "fareMinBdt": 1133,
        "fareMaxBdt": 1574,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "আরামবাগ"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৯০ – ৳ ৯৩৪",
        "fareMinBdt": 690,
        "fareMaxBdt": 934,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "আরামবাগ"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "benapole",
    "districtNameBn": "বেনাপোল",
    "districtNameEn": "Benapole",
    "divisionBn": "খুলনা",
    "distanceKm": 235,
    "estTravelTimeBn": "৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, কল্যাণপুর",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯১৮ – ৳ ১,২৭৫",
        "fareMinBdt": 918,
        "fareMaxBdt": 1275,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৫৯ – ৳ ৭৫৭",
        "fareMinBdt": 559,
        "fareMaxBdt": 757,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯১৮ – ৳ ১,২৭৫",
        "fareMinBdt": 918,
        "fareMaxBdt": 1275,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৫৯ – ৳ ৭৫৭",
        "fareMinBdt": 559,
        "fareMaxBdt": 757,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "jashore",
    "districtNameBn": "যশোর",
    "districtNameEn": "Jashore",
    "divisionBn": "খুলনা",
    "distanceKm": 200,
    "estTravelTimeBn": "৪ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, বাবুবাজার",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "kushtia",
    "districtNameBn": "কুষ্টিয়া",
    "districtNameEn": "Kushtia",
    "divisionBn": "খুলনা",
    "distanceKm": 220,
    "estTravelTimeBn": "৪-৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "feni",
    "districtNameBn": "ফেনী",
    "districtNameEn": "Feni",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 155,
    "estTravelTimeBn": "৩-৪ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, টিটি পাড়া, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "স্টার লাইন স্পেশাল",
        "nameEn": "Star Line Special",
        "operatorCode": "SL",
        "badgeColor": "bg-amber-700",
        "busTypeBn": "Hino 1J Deluxe Class (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬০৬ – ৳ ৮৪১",
        "fareMinBdt": 606,
        "fareMaxBdt": 841,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01712-446688",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৬৯ – ৳ ৪৯৯",
        "fareMinBdt": 369,
        "fareMaxBdt": 499,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "একুশে এক্সপ্রেস",
        "nameEn": "Ekushey Express",
        "operatorCode": "AK",
        "badgeColor": "bg-pink-700",
        "busTypeBn": "Hino 1J Air Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬০৬ – ৳ ৮৪১",
        "fareMinBdt": 606,
        "fareMaxBdt": 841,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01817-554433",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "তিশা গোল্ডেন প্লাস",
        "nameEn": "Tisha Golden Plus",
        "operatorCode": "TS",
        "badgeColor": "bg-amber-800",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৬৯ – ৳ ৪৯৯",
        "fareMinBdt": 369,
        "fareMaxBdt": 499,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01815-667788",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "noakhali",
    "districtNameBn": "নোয়াখালী",
    "districtNameEn": "Noakhali",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 175,
    "estTravelTimeBn": "৩.৫-৪ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, ফকিরাপুল, আরামবাগ",
    "companies": [
      {
        "nameBn": "স্টার লাইন স্পেশাল",
        "nameEn": "Star Line Special",
        "operatorCode": "SL",
        "badgeColor": "bg-amber-700",
        "busTypeBn": "Hino 1J Deluxe Class (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01712-446688",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "একুশে এক্সপ্রেস",
        "nameEn": "Ekushey Express",
        "operatorCode": "AK",
        "badgeColor": "bg-pink-700",
        "busTypeBn": "Hino 1J Air Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01817-554433",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "তিশা গোল্ডেন প্লাস",
        "nameEn": "Tisha Golden Plus",
        "operatorCode": "TS",
        "badgeColor": "bg-amber-800",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01815-667788",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "bandarban",
    "districtNameBn": "বান্দরবান",
    "districtNameEn": "Bandarban",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 335,
    "estTravelTimeBn": "৭-৮ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, ফকিরাপুল, আরামবাগ",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩০৯ – ৳ ১,৮১৮",
        "fareMinBdt": 1309,
        "fareMaxBdt": 1818,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭৯৭ – ৳ ১,০৭৯",
        "fareMinBdt": 797,
        "fareMaxBdt": 1079,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "সেন্টমার্টিন ট্রাভেলস",
        "nameEn": "Saintmartin Travels",
        "operatorCode": "ST",
        "badgeColor": "bg-cyan-600",
        "busTypeBn": "Hyundai Luxury Air-Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩০৯ – ৳ ১,৮১৮",
        "fareMinBdt": 1309,
        "fareMaxBdt": 1818,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01819-334455",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭৯৭ – ৳ ১,০৭৯",
        "fareMinBdt": 797,
        "fareMaxBdt": 1079,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল",
          "আরামবাগ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "rangamati",
    "districtNameBn": "রাঙ্গামাটি",
    "districtNameEn": "Rangamati",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 310,
    "estTravelTimeBn": "৭-৮ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, আরামবাগ, কলাবাগান",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,২১১ – ৳ ১,৬৮১",
        "fareMinBdt": 1211,
        "fareMaxBdt": 1681,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "কলাবাগান"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭৩৮ – ৳ ৯৯৮",
        "fareMinBdt": 738,
        "fareMaxBdt": 998,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "কলাবাগান"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "সেন্টমার্টিন ট্রাভেলস",
        "nameEn": "Saintmartin Travels",
        "operatorCode": "ST",
        "badgeColor": "bg-cyan-600",
        "busTypeBn": "Hyundai Luxury Air-Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,২১১ – ৳ ১,৬৮১",
        "fareMinBdt": 1211,
        "fareMaxBdt": 1681,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "কলাবাগান"
        ],
        "counterHelpline": "01819-334455",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭৩৮ – ৳ ৯৯৮",
        "fareMinBdt": 738,
        "fareMaxBdt": 998,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "কলাবাগান"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "panchagarh",
    "districtNameBn": "পঞ্চগড়",
    "districtNameEn": "Panchagarh",
    "divisionBn": "রংপুর",
    "distanceKm": 450,
    "estTravelTimeBn": "৮-৯ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৭৫৮ – ৳ ২,৪৪১",
        "fareMinBdt": 1758,
        "fareMaxBdt": 2441,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ১,০৭১ – ৳ ১,৪৪৯",
        "fareMinBdt": 1071,
        "fareMaxBdt": 1449,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৭৫৮ – ৳ ২,৪৪১",
        "fareMinBdt": 1758,
        "fareMaxBdt": 2441,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ১,০৭১ – ৳ ১,৪৪৯",
        "fareMinBdt": 1071,
        "fareMaxBdt": 1449,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "gopalganj",
    "districtNameBn": "গোপালগঞ্জ",
    "districtNameEn": "Gopalganj",
    "divisionBn": "ঢাকা",
    "distanceKm": 160,
    "estTravelTimeBn": "২.৫-৩ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, গুলিস্তান",
    "companies": [
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬২৫ – ৳ ৮৬৮",
        "fareMinBdt": 625,
        "fareMaxBdt": 868,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৮১ – ৳ ৫১৫",
        "fareMinBdt": 381,
        "fareMaxBdt": 515,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬২৫ – ৳ ৮৬৮",
        "fareMinBdt": 625,
        "fareMaxBdt": 868,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৮১ – ৳ ৫১৫",
        "fareMinBdt": 381,
        "fareMaxBdt": 515,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "satkhira",
    "districtNameBn": "সাতক্ষীরা",
    "districtNameEn": "Satkhira",
    "divisionBn": "খুলনা",
    "distanceKm": 265,
    "estTravelTimeBn": "৫-৬ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, বাবুবাজার",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৩৫ – ৳ ১,৪৩৮",
        "fareMinBdt": 1035,
        "fareMaxBdt": 1438,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৩১ – ৳ ৮৫৩",
        "fareMinBdt": 631,
        "fareMaxBdt": 853,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৩৫ – ৳ ১,৪৩৮",
        "fareMinBdt": 1035,
        "fareMaxBdt": 1438,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৩১ – ৳ ৮৫৩",
        "fareMinBdt": 631,
        "fareMaxBdt": 853,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "chapainawabganj",
    "districtNameBn": "চাঁপাইনবাবগঞ্জ",
    "districtNameEn": "Chapainawabganj",
    "divisionBn": "রাজশাহী",
    "distanceKm": 300,
    "estTravelTimeBn": "৬-৭ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, মহাখালী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৭২ – ৳ ১,৬২৮",
        "fareMinBdt": 1172,
        "fareMaxBdt": 1628,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭১৪ – ৳ ৯৬৬",
        "fareMinBdt": 714,
        "fareMaxBdt": 966,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৭২ – ৳ ১,৬২৮",
        "fareMinBdt": 1172,
        "fareMaxBdt": 1628,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭১৪ – ৳ ৯৬৬",
        "fareMinBdt": 714,
        "fareMaxBdt": 966,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "sunamganj",
    "districtNameBn": "সুনামগঞ্জ",
    "districtNameEn": "Sunamganj",
    "divisionBn": "সিলেট",
    "distanceKm": 295,
    "estTravelTimeBn": "৬-৭ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, সায়েদাবাদ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৫২ – ৳ ১,৬০০",
        "fareMinBdt": 1152,
        "fareMaxBdt": 1600,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭০২ – ৳ ৯৫০",
        "fareMinBdt": 702,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৫২ – ৳ ১,৬০০",
        "fareMinBdt": 1152,
        "fareMaxBdt": 1600,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৭০২ – ৳ ৯৫০",
        "fareMinBdt": 702,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "pirojpur",
    "districtNameBn": "পিরোজপুর",
    "districtNameEn": "Pirojpur",
    "divisionBn": "বরিশাল",
    "distanceKm": 220,
    "estTravelTimeBn": "৪-৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "meherpur",
    "districtNameBn": "মেহেরপুর",
    "districtNameEn": "Meherpur",
    "divisionBn": "খুলনা",
    "distanceKm": 260,
    "estTravelTimeBn": "৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০১৫ – ৳ ১,৪১০",
        "fareMinBdt": 1015,
        "fareMaxBdt": 1410,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬১৯ – ৳ ৮৩৭",
        "fareMinBdt": 619,
        "fareMaxBdt": 837,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০১৫ – ৳ ১,৪১০",
        "fareMinBdt": 1015,
        "fareMaxBdt": 1410,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬১৯ – ৳ ৮৩৭",
        "fareMinBdt": 619,
        "fareMaxBdt": 837,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "cumilla",
    "districtNameBn": "কুমিল্লা",
    "districtNameEn": "Cumilla",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 100,
    "estTravelTimeBn": "২-২.৫ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, টিটি পাড়া, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "স্টার লাইন স্পেশাল",
        "nameEn": "Star Line Special",
        "operatorCode": "SL",
        "badgeColor": "bg-amber-700",
        "busTypeBn": "Hino 1J Deluxe Class (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01712-446688",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "একুশে এক্সপ্রেস",
        "nameEn": "Ekushey Express",
        "operatorCode": "AK",
        "badgeColor": "bg-pink-700",
        "busTypeBn": "Hino 1J Air Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01817-554433",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "তিশা গোল্ডেন প্লাস",
        "nameEn": "Tisha Golden Plus",
        "operatorCode": "TS",
        "badgeColor": "bg-amber-800",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "টিটি পাড়া",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01815-667788",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "mymensingh",
    "districtNameBn": "ময়মনসিংহ",
    "districtNameEn": "Mymensingh",
    "divisionBn": "ময়মনসিংহ",
    "distanceKm": 115,
    "estTravelTimeBn": "২.৫-৩ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "Daewoo Express / Ashok Leyland (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "tangail",
    "districtNameBn": "টাঙ্গাইল",
    "districtNameEn": "Tangail",
    "divisionBn": "ঢাকা",
    "distanceKm": 90,
    "estTravelTimeBn": "২-২.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, গাবতলী, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "naogaon",
    "districtNameBn": "নওগাঁ",
    "districtNameEn": "Naogaon",
    "divisionBn": "রাজশাহী",
    "distanceKm": 275,
    "estTravelTimeBn": "৫.৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৭৫ – ৳ ১,৪৯৩",
        "fareMinBdt": 1075,
        "fareMaxBdt": 1493,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৫৫ – ৳ ৮৮৫",
        "fareMinBdt": 655,
        "fareMaxBdt": 885,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৭৫ – ৳ ১,৪৯৩",
        "fareMinBdt": 1075,
        "fareMaxBdt": 1493,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৫৫ – ৳ ৮৮৫",
        "fareMinBdt": 655,
        "fareMaxBdt": 885,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "gazipur",
    "districtNameBn": "গাজীপুর",
    "districtNameEn": "Gazipur",
    "divisionBn": "ঢাকা",
    "distanceKm": 35,
    "estTravelTimeBn": "১ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, গুলিস্তান, ফার্মগেট",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "গুলিস্তান",
          "ফার্মগেট"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "গুলিস্তান",
          "ফার্মগেট"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "মহাখালী",
          "গুলিস্তান",
          "ফার্মগেট"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "মহাখালী",
          "গুলিস্তান",
          "ফার্মগেট"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "narayanganj",
    "districtNameBn": "নারায়ণগঞ্জ",
    "districtNameEn": "Narayanganj",
    "divisionBn": "ঢাকা",
    "distanceKm": 20,
    "estTravelTimeBn": "৪৫ মিনিট",
    "popularBoardingDhaka": "গুলিস্তান, মতিঝিল, সায়েদাবাদ",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গুলিস্তান",
          "মতিঝিল",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গুলিস্তান",
          "মতিঝিল",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গুলিস্তান",
          "মতিঝিল",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গুলিস্তান",
          "মতিঝিল",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "munshiganj",
    "districtNameBn": "মুন্সীগঞ্জ",
    "districtNameEn": "Munshiganj",
    "divisionBn": "ঢাকা",
    "distanceKm": 30,
    "estTravelTimeBn": "১ ঘণ্টা",
    "popularBoardingDhaka": "গুলিস্তান, পোস্তগোলা, সায়েদাবাদ",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গুলিস্তান",
          "পোস্তগোলা",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গুলিস্তান",
          "পোস্তগোলা",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গুলিস্তান",
          "পোস্তগোলা",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গুলিস্তান",
          "পোস্তগোলা",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "গুলিস্তান ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "manikganj",
    "districtNameBn": "মানিকগঞ্জ",
    "districtNameEn": "Manikganj",
    "divisionBn": "ঢাকা",
    "distanceKm": 60,
    "estTravelTimeBn": "১.৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, হেমায়েতপুর",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গাবতলী",
          "হেমায়েতপুর"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গাবতলী",
          "হেমায়েতপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "গাবতলী",
          "হেমায়েতপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "গাবতলী",
          "হেমায়েতপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "narsingdi",
    "districtNameBn": "নরসিংদী",
    "districtNameEn": "Narsingdi",
    "divisionBn": "ঢাকা",
    "distanceKm": 55,
    "estTravelTimeBn": "১.৫ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, মহাখালী, কাঁচপুর",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "কাঁচপুর"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "কাঁচপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "কাঁচপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "কাঁচপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "faridpur",
    "districtNameBn": "ফরিদপুর",
    "districtNameEn": "Faridpur",
    "divisionBn": "ঢাকা",
    "distanceKm": 130,
    "estTravelTimeBn": "২.৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫০৮ – ৳ ৭০৫",
        "fareMinBdt": 508,
        "fareMaxBdt": 705,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩০৯ – ৳ ৪১৯",
        "fareMinBdt": 309,
        "fareMaxBdt": 419,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫০৮ – ৳ ৭০৫",
        "fareMinBdt": 508,
        "fareMaxBdt": 705,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩০৯ – ৳ ৪১৯",
        "fareMinBdt": 309,
        "fareMaxBdt": 419,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "madaripur",
    "districtNameBn": "মাদারীপুর",
    "districtNameEn": "Madaripur",
    "divisionBn": "ঢাকা",
    "distanceKm": 120,
    "estTravelTimeBn": "২-২.৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, গুলিস্তান",
    "companies": [
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গুলিস্তান"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "shariatpur",
    "districtNameBn": "শরীয়তপুর",
    "districtNameEn": "Shariatpur",
    "divisionBn": "ঢাকা",
    "distanceKm": 110,
    "estTravelTimeBn": "২ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, পোস্তগোলা",
    "companies": [
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "পোস্তগোলা"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "পোস্তগোলা"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "পোস্তগোলা"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "পোস্তগোলা"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "rajbari",
    "districtNameBn": "রাজবাড়ী",
    "districtNameEn": "Rajbari",
    "divisionBn": "ঢাকা",
    "distanceKm": 135,
    "estTravelTimeBn": "৩ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, সায়েদাবাদ",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫২৭ – ৳ ৭৩৩",
        "fareMinBdt": 527,
        "fareMaxBdt": 733,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩২১ – ৳ ৪৩৫",
        "fareMinBdt": 321,
        "fareMaxBdt": 435,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫২৭ – ৳ ৭৩৩",
        "fareMinBdt": 527,
        "fareMaxBdt": 733,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩২১ – ৳ ৪৩৫",
        "fareMinBdt": 321,
        "fareMaxBdt": 435,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "kishoreganj",
    "districtNameBn": "কিশোরগঞ্জ",
    "districtNameEn": "Kishoreganj",
    "divisionBn": "ঢাকা",
    "distanceKm": 130,
    "estTravelTimeBn": "৩-৩.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, সায়েদাবাদ, কুড়িল",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫০৮ – ৳ ৭০৫",
        "fareMinBdt": 508,
        "fareMaxBdt": 705,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "কুড়িল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩০৯ – ৳ ৪১৯",
        "fareMinBdt": 309,
        "fareMaxBdt": 419,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "কুড়িল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫০৮ – ৳ ৭০৫",
        "fareMinBdt": 508,
        "fareMaxBdt": 705,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "কুড়িল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩০৯ – ৳ ৪১৯",
        "fareMinBdt": 309,
        "fareMaxBdt": 419,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "কুড়িল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "brahmanbaria",
    "districtNameBn": "ব্রাহ্মণবাড়িয়া",
    "districtNameEn": "Brahmanbaria",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 115,
    "estTravelTimeBn": "২.৫-৩ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, মহাখালী, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "মহাখালী",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "chandpur",
    "districtNameBn": "চাঁদপুর",
    "districtNameEn": "Chandpur",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 115,
    "estTravelTimeBn": "২.৫-৩ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "স্টার লাইন স্পেশাল",
        "nameEn": "Star Line Special",
        "operatorCode": "SL",
        "badgeColor": "bg-amber-700",
        "busTypeBn": "Hino 1J Deluxe Class (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-446688",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "একুশে এক্সপ্রেস",
        "nameEn": "Ekushey Express",
        "operatorCode": "AK",
        "badgeColor": "bg-pink-700",
        "busTypeBn": "Hino 1J Air Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৪৮৯ – ৳ ৬৭৯",
        "fareMinBdt": 489,
        "fareMaxBdt": 679,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01817-554433",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "তিশা গোল্ডেন প্লাস",
        "nameEn": "Tisha Golden Plus",
        "operatorCode": "TS",
        "badgeColor": "bg-amber-800",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ২৯৮ – ৳ ৪০২",
        "fareMinBdt": 298,
        "fareMaxBdt": 402,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01815-667788",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "lakshmipur",
    "districtNameBn": "লক্ষ্মীপুর",
    "districtNameEn": "Lakshmipur",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 165,
    "estTravelTimeBn": "৩.৫-৪ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "স্টার লাইন স্পেশাল",
        "nameEn": "Star Line Special",
        "operatorCode": "SL",
        "badgeColor": "bg-amber-700",
        "busTypeBn": "Hino 1J Deluxe Class (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01712-446688",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "একুশে এক্সপ্রেস",
        "nameEn": "Ekushey Express",
        "operatorCode": "AK",
        "badgeColor": "bg-pink-700",
        "busTypeBn": "Hino 1J Air Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01817-554433",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "তিশা গোল্ডেন প্লাস",
        "nameEn": "Tisha Golden Plus",
        "operatorCode": "TS",
        "badgeColor": "bg-amber-800",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01815-667788",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "khagrachhari",
    "districtNameBn": "খাগড়াছড়ি",
    "districtNameEn": "Khagrachhari",
    "divisionBn": "চট্টগ্রাম",
    "distanceKm": 290,
    "estTravelTimeBn": "৭-৮ ঘণ্টা",
    "popularBoardingDhaka": "সায়েদাবাদ, আরামবাগ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "Scania Multi-Axle VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৩৩ – ৳ ১,৫৭৪",
        "fareMinBdt": 1133,
        "fareMaxBdt": 1574,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৯০ – ৳ ৯৩৪",
        "fareMinBdt": 690,
        "fareMaxBdt": 934,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "সেন্টমার্টিন ট্রাভেলস",
        "nameEn": "Saintmartin Travels",
        "operatorCode": "ST",
        "badgeColor": "bg-cyan-600",
        "busTypeBn": "Hyundai Luxury Air-Suspension (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,১৩৩ – ৳ ১,৫৭৪",
        "fareMinBdt": 1133,
        "fareMaxBdt": 1574,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01819-334455",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৯০ – ৳ ৯৩৪",
        "fareMinBdt": 690,
        "fareMaxBdt": 934,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "আরামবাগ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "moulvibazar",
    "districtNameBn": "মৌলভীবাজার",
    "districtNameEn": "Moulvibazar",
    "divisionBn": "সিলেট",
    "distanceKm": 195,
    "estTravelTimeBn": "৪-৪.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, সায়েদাবাদ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৬১ – ৳ ১,০৫৮",
        "fareMinBdt": 761,
        "fareMaxBdt": 1058,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৬৪ – ৳ ৬২৮",
        "fareMinBdt": 464,
        "fareMaxBdt": 628,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৬১ – ৳ ১,০৫৮",
        "fareMinBdt": 761,
        "fareMaxBdt": 1058,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৬৪ – ৳ ৬২৮",
        "fareMinBdt": 464,
        "fareMaxBdt": 628,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "habiganj",
    "districtNameBn": "হবিগঞ্জ",
    "districtNameEn": "Habiganj",
    "divisionBn": "সিলেট",
    "distanceKm": 165,
    "estTravelTimeBn": "৩.৫-৪ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, সায়েদাবাদ, ফকিরাপুল",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "Volvo 9600 Multi-Axle Sleeper (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "মহাখালী",
          "সায়েদাবাদ",
          "ফকিরাপুল"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "pabna",
    "districtNameBn": "পাবনা",
    "districtNameEn": "Pabna",
    "divisionBn": "রাজশাহী",
    "distanceKm": 180,
    "estTravelTimeBn": "৩.৫-৪ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭০৩ – ৳ ৯৭৬",
        "fareMinBdt": 703,
        "fareMaxBdt": 976,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪২৮ – ৳ ৫৮০",
        "fareMinBdt": 428,
        "fareMaxBdt": 580,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭০৩ – ৳ ৯৭৬",
        "fareMinBdt": 703,
        "fareMaxBdt": 976,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪২৮ – ৳ ৫৮০",
        "fareMinBdt": 428,
        "fareMaxBdt": 580,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "sirajganj",
    "districtNameBn": "সিরাজগঞ্জ",
    "districtNameEn": "Sirajganj",
    "divisionBn": "রাজশাহী",
    "distanceKm": 135,
    "estTravelTimeBn": "৩-৩.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, গাবতলী, কল্যাণপুর",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫২৭ – ৳ ৭৩৩",
        "fareMinBdt": 527,
        "fareMaxBdt": 733,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩২১ – ৳ ৪৩৫",
        "fareMinBdt": 321,
        "fareMaxBdt": 435,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৫২৭ – ৳ ৭৩৩",
        "fareMinBdt": 527,
        "fareMaxBdt": 733,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩২১ – ৳ ৪৩৫",
        "fareMinBdt": 321,
        "fareMaxBdt": 435,
        "boardingPointsBn": [
          "মহাখালী",
          "গাবতলী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "natore",
    "districtNameBn": "নাটোর",
    "districtNameEn": "Natore",
    "divisionBn": "রাজশাহী",
    "distanceKm": 215,
    "estTravelTimeBn": "৪.৫-৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, মহাখালী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৪০ – ৳ ১,১৬৬",
        "fareMinBdt": 840,
        "fareMaxBdt": 1166,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫১২ – ৳ ৬৯২",
        "fareMinBdt": 512,
        "fareMaxBdt": 692,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৪০ – ৳ ১,১৬৬",
        "fareMinBdt": 840,
        "fareMaxBdt": 1166,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫১২ – ৳ ৬৯২",
        "fareMinBdt": 512,
        "fareMaxBdt": 692,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "joypurhat",
    "districtNameBn": "জয়পুরহাট",
    "districtNameEn": "Joypurhat",
    "divisionBn": "রাজশাহী",
    "distanceKm": 270,
    "estTravelTimeBn": "৫.৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৫৫ – ৳ ১,৪৬৫",
        "fareMinBdt": 1055,
        "fareMaxBdt": 1465,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৪৩ – ৳ ৮৬৯",
        "fareMinBdt": 643,
        "fareMaxBdt": 869,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৫৫ – ৳ ১,৪৬৫",
        "fareMinBdt": 1055,
        "fareMaxBdt": 1465,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৪৩ – ৳ ৮৬৯",
        "fareMinBdt": 643,
        "fareMaxBdt": 869,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "thakurgaon",
    "districtNameBn": "ঠাকুরগাঁও",
    "districtNameEn": "Thakurgaon",
    "divisionBn": "রংপুর",
    "distanceKm": 430,
    "estTravelTimeBn": "৮-৯ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৬৭৯ – ৳ ২,৩৩৩",
        "fareMinBdt": 1679,
        "fareMaxBdt": 2333,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ১,০২৩ – ৳ ১,৩৮৫",
        "fareMinBdt": 1023,
        "fareMaxBdt": 1385,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৬৭৯ – ৳ ২,৩৩৩",
        "fareMinBdt": 1679,
        "fareMaxBdt": 2333,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ১,০২৩ – ৳ ১,৩৮৫",
        "fareMinBdt": 1023,
        "fareMaxBdt": 1385,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "kurigram",
    "districtNameBn": "কুড়িগ্রাম",
    "districtNameEn": "Kurigram",
    "divisionBn": "রংপুর",
    "distanceKm": 345,
    "estTravelTimeBn": "৭-৮ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, মহাখালী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩৪৭ – ৳ ১,৮৭১",
        "fareMinBdt": 1347,
        "fareMaxBdt": 1871,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮২১ – ৳ ১,১১১",
        "fareMinBdt": 821,
        "fareMaxBdt": 1111,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩৪৭ – ৳ ১,৮৭১",
        "fareMinBdt": 1347,
        "fareMaxBdt": 1871,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮২১ – ৳ ১,১১১",
        "fareMinBdt": 821,
        "fareMaxBdt": 1111,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "মহাখালী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "nilphamari",
    "districtNameBn": "নীলফামারী",
    "districtNameEn": "Nilphamari",
    "divisionBn": "রংপুর",
    "distanceKm": 360,
    "estTravelTimeBn": "৭-৭.৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৪০৬ – ৳ ১,৯৫৩",
        "fareMinBdt": 1406,
        "fareMaxBdt": 1953,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮৫৭ – ৳ ১,১৫৯",
        "fareMinBdt": 857,
        "fareMaxBdt": 1159,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৪০৬ – ৳ ১,৯৫৩",
        "fareMinBdt": 1406,
        "fareMaxBdt": 1953,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮৫৭ – ৳ ১,১৫৯",
        "fareMinBdt": 857,
        "fareMaxBdt": 1159,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "gaibandha",
    "districtNameBn": "গাইবান্ধা",
    "districtNameEn": "Gaibandha",
    "divisionBn": "রংপুর",
    "distanceKm": 275,
    "estTravelTimeBn": "৫.৫-৬ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, মহাখালী, কল্যাণপুর",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৭৫ – ৳ ১,৪৯৩",
        "fareMinBdt": 1075,
        "fareMaxBdt": 1493,
        "boardingPointsBn": [
          "গাবতলী",
          "মহাখালী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৫৫ – ৳ ৮৮৫",
        "fareMinBdt": 655,
        "fareMaxBdt": 885,
        "boardingPointsBn": [
          "গাবতলী",
          "মহাখালী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০৭৫ – ৳ ১,৪৯৩",
        "fareMinBdt": 1075,
        "fareMaxBdt": 1493,
        "boardingPointsBn": [
          "গাবতলী",
          "মহাখালী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬৫৫ – ৳ ৮৮৫",
        "fareMinBdt": 655,
        "fareMaxBdt": 885,
        "boardingPointsBn": [
          "গাবতলী",
          "মহাখালী",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "lalmonirhat",
    "districtNameBn": "লালমনিরহাট",
    "districtNameEn": "Lalmonirhat",
    "divisionBn": "রংপুর",
    "distanceKm": 340,
    "estTravelTimeBn": "৭-৭.৫ ঘণ্টা",
    "popularBoardingDhaka": "গাবতলী, কল্যাণপুর, শ্যামলী",
    "companies": [
      {
        "nameBn": "নাবিল পরিবহন",
        "nameEn": "Nabil Paribahan",
        "operatorCode": "NB",
        "badgeColor": "bg-purple-600",
        "busTypeBn": "Scania Multi-Axle Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩২৮ – ৳ ১,৮৪৫",
        "fareMinBdt": 1328,
        "fareMaxBdt": 1845,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-778899",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮০৯ – ৳ ১,০৯৫",
        "fareMinBdt": 809,
        "fareMaxBdt": 1095,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "Hyundai Universe / Hino 1J (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,৩২৮ – ৳ ১,৮৪৫",
        "fareMinBdt": 1328,
        "fareMaxBdt": 1845,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "দেশ ট্রাভেলস",
        "nameEn": "Desh Travels",
        "operatorCode": "DS",
        "badgeColor": "bg-indigo-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৮০৯ – ৳ ১,০৯৫",
        "fareMinBdt": 809,
        "fareMaxBdt": 1095,
        "boardingPointsBn": [
          "গাবতলী",
          "কল্যাণপুর",
          "শ্যামলী"
        ],
        "counterHelpline": "01762-684400",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "chuadanga",
    "districtNameBn": "চুয়াডাঙ্গা",
    "districtNameEn": "Chuadanga",
    "divisionBn": "খুলনা",
    "distanceKm": 240,
    "estTravelTimeBn": "৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "গাবতলী, সায়েদাবাদ, কল্যাণপুর",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৩৮ – ৳ ১,৩০৩",
        "fareMinBdt": 938,
        "fareMaxBdt": 1303,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৭১ – ৳ ৭৭৩",
        "fareMinBdt": 571,
        "fareMaxBdt": 773,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৯৩৮ – ৳ ১,৩০৩",
        "fareMinBdt": 938,
        "fareMaxBdt": 1303,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫৭১ – ৳ ৭৭৩",
        "fareMinBdt": 571,
        "fareMaxBdt": 773,
        "boardingPointsBn": [
          "গাবতলী",
          "সায়েদাবাদ",
          "কল্যাণপুর"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "গাবতলী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "jhenaidah",
    "districtNameBn": "ঝিনাইদহ",
    "districtNameEn": "Jhenaidah",
    "divisionBn": "খুলনা",
    "distanceKm": 205,
    "estTravelTimeBn": "৪ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, বাবুবাজার",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮০১ – ৳ ১,১১৩",
        "fareMinBdt": 801,
        "fareMaxBdt": 1113,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৮৮ – ৳ ৬৬০",
        "fareMinBdt": 488,
        "fareMaxBdt": 660,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮০১ – ৳ ১,১১৩",
        "fareMinBdt": 801,
        "fareMaxBdt": 1113,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৮৮ – ৳ ৬৬০",
        "fareMinBdt": 488,
        "fareMaxBdt": 660,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "magura",
    "districtNameBn": "মাগুরা",
    "districtNameEn": "Magura",
    "divisionBn": "খুলনা",
    "distanceKm": 175,
    "estTravelTimeBn": "৩.৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "narail",
    "districtNameBn": "নড়াইল",
    "districtNameEn": "Narail",
    "divisionBn": "খুলনা",
    "distanceKm": 165,
    "estTravelTimeBn": "৩ ঘণ্টা (কালনা মধুমতি সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, বাবুবাজার",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৪৪ – ৳ ৮৯৫",
        "fareMinBdt": 644,
        "fareMaxBdt": 895,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৯৩ – ৳ ৫৩১",
        "fareMinBdt": 393,
        "fareMaxBdt": 531,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "বাবুবাজার"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "bagerhat",
    "districtNameBn": "বাগেরহাট",
    "districtNameEn": "Bagerhat",
    "divisionBn": "খুলনা",
    "distanceKm": 215,
    "estTravelTimeBn": "৪ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, গাবতলী",
    "companies": [
      {
        "nameBn": "সোহাগ পরিবহন",
        "nameEn": "Shohagh Paribahan",
        "operatorCode": "SH",
        "badgeColor": "bg-rose-600",
        "busTypeBn": "Scania K410 Euro-4 AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৪০ – ৳ ১,১৬৬",
        "fareMinBdt": 840,
        "fareMaxBdt": 1166,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01711-445566",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "গ্রীন লাইন পরিবহন",
        "nameEn": "Green Line Paribahan",
        "operatorCode": "GL",
        "badgeColor": "bg-emerald-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫১২ – ৳ ৬৯২",
        "fareMinBdt": 512,
        "fareMaxBdt": 692,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01711-600555",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "ঈগল পরিবহন",
        "nameEn": "Eagle Paribahan",
        "operatorCode": "EG",
        "badgeColor": "bg-red-600",
        "busTypeBn": "Hyundai Universe Suite (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৪০ – ৳ ১,১৬৬",
        "fareMinBdt": 840,
        "fareMaxBdt": 1166,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01713-112233",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "ইমাদ পরিবহন",
        "nameEn": "Emad Paribahan",
        "operatorCode": "EM",
        "badgeColor": "bg-green-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫১২ – ৳ ৬৯২",
        "fareMinBdt": 512,
        "fareMaxBdt": 692,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01714-225577",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "patuakhali",
    "districtNameBn": "পটুয়াখালী",
    "districtNameEn": "Patuakhali",
    "divisionBn": "বরিশাল",
    "distanceKm": 220,
    "estTravelTimeBn": "৪.৫ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "bhola",
    "districtNameBn": "ভোলা",
    "districtNameEn": "Bhola",
    "divisionBn": "বরিশাল",
    "distanceKm": 220,
    "estTravelTimeBn": "৪ ঘণ্টা (ইলিশা ঘাট)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৮৬০ – ৳ ১,১৯৪",
        "fareMinBdt": 860,
        "fareMaxBdt": 1194,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৫২৪ – ৳ ৭০৮",
        "fareMinBdt": 524,
        "fareMaxBdt": 708,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "barguna",
    "districtNameBn": "বরগুনা",
    "districtNameEn": "Barguna",
    "divisionBn": "বরিশাল",
    "distanceKm": 260,
    "estTravelTimeBn": "৫-৬ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, গাবতলী, যাত্রাবাড়ী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০১৫ – ৳ ১,৪১০",
        "fareMinBdt": 1015,
        "fareMaxBdt": 1410,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬১৯ – ৳ ৮৩৭",
        "fareMinBdt": 619,
        "fareMaxBdt": 837,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ১,০১৫ – ৳ ১,৪১০",
        "fareMinBdt": 1015,
        "fareMaxBdt": 1410,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৬১৯ – ৳ ৮৩৭",
        "fareMinBdt": 619,
        "fareMaxBdt": 837,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "গাবতলী",
          "যাত্রাবাড়ী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "jhalokati",
    "districtNameBn": "ঝালকাঠি",
    "districtNameEn": "Jhalokati",
    "divisionBn": "বরিশাল",
    "distanceKm": 200,
    "estTravelTimeBn": "৪ ঘণ্টা (পদ্মা সেতু)",
    "popularBoardingDhaka": "সায়েদাবাদ, যাত্রাবাড়ী, গাবতলী",
    "companies": [
      {
        "nameBn": "সাকুরা পরিবহন",
        "nameEn": "Sakura Paribahan",
        "operatorCode": "SK",
        "badgeColor": "bg-emerald-700",
        "busTypeBn": "Hino 1J Plabitz Non-AC & AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01729-556677",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "টুঙ্গিপাড়া এক্সপ্রেস",
        "nameEn": "Tungipara Express",
        "operatorCode": "TE",
        "badgeColor": "bg-orange-600",
        "busTypeBn": "Hino 1J Super Deluxe (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৮১ – ৳ ১,০৮৫",
        "fareMinBdt": 781,
        "fareMaxBdt": 1085,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01712-889900",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৭৬ – ৳ ৬৪৪",
        "fareMinBdt": 476,
        "fareMaxBdt": 644,
        "boardingPointsBn": [
          "সায়েদাবাদ",
          "যাত্রাবাড়ী",
          "গাবতলী"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "সায়েদাবাদ ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "jamalpur",
    "districtNameBn": "জামালপুর",
    "districtNameEn": "Jamalpur",
    "divisionBn": "ময়মনসিংহ",
    "distanceKm": 175,
    "estTravelTimeBn": "৪ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "Daewoo Express / Ashok Leyland (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬৮৪ – ৳ ৯৫০",
        "fareMinBdt": 684,
        "fareMaxBdt": 950,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪১৭ – ৳ ৫৬৪",
        "fareMinBdt": 417,
        "fareMaxBdt": 564,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "sherpur",
    "districtNameBn": "শেরপুর",
    "districtNameEn": "Sherpur",
    "divisionBn": "ময়মনসিংহ",
    "distanceKm": 190,
    "estTravelTimeBn": "৪.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, আব্দুল্লাহপুর",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৪৩ – ৳ ১,০৩১",
        "fareMinBdt": 743,
        "fareMaxBdt": 1031,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৫২ – ৳ ৬১২",
        "fareMinBdt": 452,
        "fareMaxBdt": 612,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "Daewoo Express / Ashok Leyland (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৭৪৩ – ৳ ১,০৩১",
        "fareMinBdt": 743,
        "fareMaxBdt": 1031,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৪৫২ – ৳ ৬১২",
        "fareMinBdt": 452,
        "fareMaxBdt": 612,
        "boardingPointsBn": [
          "মহাখালী",
          "আব্দুল্লাহপুর"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  },
  {
    "districtId": "netrokona",
    "districtNameBn": "নেত্রকোণা",
    "districtNameEn": "Netrokona",
    "divisionBn": "ময়মনসিংহ",
    "distanceKm": 160,
    "estTravelTimeBn": "৩.৫ ঘণ্টা",
    "popularBoardingDhaka": "মহাখালী, কুড়িল বিশ্বরোড",
    "companies": [
      {
        "nameBn": "এনা ট্রান্সপোর্ট",
        "nameEn": "Ena Transport",
        "operatorCode": "EN",
        "badgeColor": "bg-blue-600",
        "busTypeBn": "Hyundai Universe VIP AC (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬২৫ – ৳ ৮৬৮",
        "fareMinBdt": 625,
        "fareMaxBdt": 868,
        "boardingPointsBn": [
          "মহাখালী",
          "কুড়িল বিশ্বরোড"
        ],
        "counterHelpline": "01869-808080",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:১৫",
            "০৭:৩০",
            "০৮:৪৫",
            "১০:১৫"
          ],
          "afternoon": [
            "১২:০০",
            "০১:৩০",
            "০৩:১৫",
            "০৪:৩০"
          ],
          "evening": [
            "০৫:৪৫",
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০"
          ],
          "night": [
            "০৯:৩০",
            "১০:১৫",
            "১০:৪৫",
            "১১:৩০"
          ]
        }
      },
      {
        "nameBn": "হানিফ এন্টারপ্রাইজ",
        "nameEn": "Hanif Enterprise",
        "operatorCode": "HN",
        "badgeColor": "bg-amber-600",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৮১ – ৳ ৫১৫",
        "fareMinBdt": 381,
        "fareMaxBdt": 515,
        "boardingPointsBn": [
          "মহাখালী",
          "কুড়িল বিশ্বরোড"
        ],
        "counterHelpline": "01713-049544",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৬:৩০",
            "০৭:৪৫",
            "০৯:০০",
            "১০:৩০"
          ],
          "afternoon": [
            "১২:১৫",
            "০১:৪৫",
            "০৩:৩০",
            "০৪:৪৫"
          ],
          "evening": [
            "০৬:০০",
            "০৬:৪৫",
            "০৭:৩০",
            "০৮:১৫"
          ],
          "night": [
            "০৯:৪৫",
            "১০:৩০",
            "১১:০০",
            "১১:৪৫"
          ]
        }
      },
      {
        "nameBn": "বিআরটিসি ইন্টারসিটি",
        "nameEn": "BRTC Intercity AC",
        "operatorCode": "BR",
        "badgeColor": "bg-sky-700",
        "busTypeBn": "Daewoo Express / Ashok Leyland (এসি বিজনেস ক্লাস)",
        "fareRangeBn": "৳ ৬২৫ – ৳ ৮৬৮",
        "fareMinBdt": 625,
        "fareMaxBdt": 868,
        "boardingPointsBn": [
          "মহাখালী",
          "কুড়িল বিশ্বরোড"
        ],
        "counterHelpline": "01886-099999",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "সুপার কুল এসি",
          "হাই স্পিড ওয়াইফাই",
          "মিনারেল ওয়াটার",
          "ইউএসবি চার্জিং",
          "লাইভ জিপিএস"
        ],
        "schedules": {
          "morning": [
            "০৬:৪৫",
            "০৮:০০",
            "০৯:১৫",
            "১০:৪৫"
          ],
          "afternoon": [
            "১২:৩০",
            "০২:০০",
            "০৩:৪৫",
            "০৫:০০"
          ],
          "evening": [
            "০৬:১৫",
            "০৭:০০",
            "০৭:৪৫",
            "০৮:৩০"
          ],
          "night": [
            "১০:০০",
            "১০:৪৫",
            "১১:১৫",
            "১২:০০"
          ]
        }
      },
      {
        "nameBn": "শ্যামলী এন আর ট্রাভেলস",
        "nameEn": "Shyamoli NR Travels",
        "operatorCode": "SM",
        "badgeColor": "bg-teal-700",
        "busTypeBn": "হিনো ১-জে সিটিং ডিলাক্স (নন-এসি)",
        "fareRangeBn": "৳ ৩৮১ – ৳ ৫১৫",
        "fareMinBdt": 381,
        "fareMaxBdt": 515,
        "boardingPointsBn": [
          "মহাখালী",
          "কুড়িল বিশ্বরোড"
        ],
        "counterHelpline": "01711-232333",
        "counterAddressBn": "মহাখালী ও আরামবাগ সেন্ট্রাল কাউন্টার",
        "features": [
          "পুশব্যাক আরামদায়ক সিট",
          "ফাস্ট ফ্যান",
          "সাউন্ড সিস্টেম",
          "অভিজ্ঞ হাইওয়ে ড্রাইভার"
        ],
        "schedules": {
          "morning": [
            "০৭:০০",
            "০৮:১৫",
            "০৯:৩০",
            "১১:০০"
          ],
          "afternoon": [
            "১২:৪৫",
            "০২:১৫",
            "০৪:০০",
            "০৫:১৫"
          ],
          "evening": [
            "০৬:৩০",
            "০৭:১৫",
            "০৮:০০",
            "০৮:৪৫"
          ],
          "night": [
            "১০:১৫",
            "১১:০০",
            "১১:৩০",
            "১২:১৫"
          ]
        }
      }
    ]
  }
];

export function findDistrictBusService(query: string): DistrictBusScheduleInfo | undefined {
  if (!query) return undefined;
  const q = query.trim().toLowerCase();
  return ALL_DISTRICTS_BUS_SERVICES.find((d) => {
    return (
      d.districtId === q ||
      d.districtNameBn.toLowerCase().includes(q) ||
      d.districtNameEn.toLowerCase().includes(q) ||
      q.includes(d.districtNameBn.toLowerCase()) ||
      q.includes(d.districtNameEn.toLowerCase())
    );
  });
}
