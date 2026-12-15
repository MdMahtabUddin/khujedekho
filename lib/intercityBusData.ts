// lib/intercityBusData.ts
// Intercity bus directory from Dhaka to ALL 64 districts —
// collected/verified Dec 2026.
//
// Honesty rules:
// - Terminal assignment per district is the established Dhaka
//   terminal split (Sayedabad / Gabtoli / Mohakhali / Gulistan-
//   Fulbaria, plus Arambagh/Kallyanpur/Abdullahpur counters).
//   Individual operators also run counters elsewhere — always
//   verify boarding point on the ticket.
// - BRTA fares shown only where the September 2026 refixed list was
//   verified (Sayedabad/Gabtoli/Mohakhali charts; the chart terminal
//   is named in the fare text when it differs from the main
//   terminal). Other fare ranges are collected operator/platform
//   ranges, labelled আনুমানিক. Districts without a verified fare
//   say "ভাড়া কাউন্টারে যাচাই করুন" — no fare is invented.
// - Operators are collected known operators per route; empty means
//   local/regional operators — verify at the counter.
// - No departure schedules: intercity operators run frequent trips
//   but publish no single public timetable; exact times come from
//   the operator counter / booking platform.
// - Only verified hotline: Green Line 09613 555 000 (official site).
//   No other phone numbers are shown.

export type TerminalId =
  | "sayedabad"
  | "gabtoli"
  | "mohakhali"
  | "gulistan"
  | "dhaka";

export type DivisionId =
  | "dhaka"
  | "chattogram"
  | "khulna"
  | "rajshahi"
  | "barishal"
  | "sylhet"
  | "rangpur"
  | "mymensingh";

export const BUS_DIVISIONS: { id: DivisionId; nameBn: string; nameEn: string }[] = [
  { id: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka" },
  { id: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
  { id: "khulna", nameBn: "খুলনা", nameEn: "Khulna" },
  { id: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
  { id: "barishal", nameBn: "বরিশাল", nameEn: "Barishal" },
  { id: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
  { id: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur" },
  { id: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
];

export interface BusTerminal {
  id: TerminalId;
  nameBn: string;
  nameEn: string;
  areaBn: string;
  areaEn: string;
  servesBn: string;
  servesEn: string;
}

export const BUS_TERMINALS: BusTerminal[] = [
  {
    id: "sayedabad",
    nameBn: "সায়েদাবাদ টার্মিনাল",
    nameEn: "Sayedabad Terminal",
    areaBn: "সায়েদাবাদ, ঢাকা (আরামবাগ কাউন্টারসহ)",
    areaEn: "Sayedabad, Dhaka (incl. Arambagh counters)",
    servesBn: "পূর্ব ও দক্ষিণ-পূর্বাঞ্চল — চট্টগ্রাম, কক্সবাজার, সিলেট, কুমিল্লা, পাহাড়ি জেলা; পদ্মা সেতু হয়ে বরিশাল অঞ্চল ও দক্ষিণের জেলা",
    servesEn: "East & south-east — Chattogram, Cox's Bazar, Sylhet, Cumilla, hill districts; Barishal region and southern districts via Padma Bridge",
  },
  {
    id: "gabtoli",
    nameBn: "গাবতলী টার্মিনাল",
    nameEn: "Gabtoli Terminal",
    areaBn: "গাবতলী, মিরপুর, ঢাকা (কল্যাণপুর কাউন্টারসহ)",
    areaEn: "Gabtoli, Mirpur, Dhaka (incl. Kallyanpur counters)",
    servesBn: "উত্তর ও দক্ষিণ-পশ্চিমাঞ্চল — রাজশাহী, রংপুর, খুলনা, যশোর, কুষ্টিয়া, মানিকগঞ্জ",
    servesEn: "North & south-west — Rajshahi, Rangpur, Khulna, Jashore, Kushtia, Manikganj",
  },
  {
    id: "mohakhali",
    nameBn: "মহাখালী টার্মিনাল",
    nameEn: "Mohakhali Terminal",
    areaBn: "মহাখালী, ঢাকা (আব্দুল্লাহপুর বোর্ডিংসহ)",
    areaEn: "Mohakhali, Dhaka (incl. Abdullahpur boarding)",
    servesBn: "ময়মনসিংহ বিভাগ ও উত্তর-পূর্ব — ময়মনসিংহ, নেত্রকোণা, জামালপুর, শেরপুর, কিশোরগঞ্জ, টাঙ্গাইল, গাজীপুর",
    servesEn: "Mymensingh division & north-east — Mymensingh, Netrokona, Jamalpur, Sherpur, Kishoreganj, Tangail, Gazipur",
  },
  {
    id: "gulistan",
    nameBn: "গুলিস্তান–ফুলবাড়িয়া",
    nameEn: "Gulistan–Fulbaria",
    areaBn: "গুলিস্তান, ঢাকা",
    areaEn: "Gulistan, Dhaka",
    servesBn: "কাছের জেলা ও পদ্মা সেতুর রুট — মুন্সীগঞ্জ, নারায়ণগঞ্জ, ফরিদপুরসহ দক্ষিণের কাউন্টার",
    servesEn: "Nearby districts & Padma Bridge routes — Munshiganj, Narayanganj, Faridpur and southern counters",
  },
];

export interface IntercityDestination {
  id: string;
  nameBn: string;
  nameEn: string;
  division: DivisionId;
  divisionBn: string;
  divisionEn: string;
  terminal: TerminalId;
  /** Verified BRTA refixed fare (Sep 2026), when available. */
  brtaFareBn?: string;
  brtaFareEn?: string;
  /** Collected approximate operator fare range, when verified. */
  approxFareBn?: string;
  approxFareEn?: string;
  operators: string[];
  noteBn?: string;
  noteEn?: string;
}

// All 64 districts, grouped by division (Dhaka 13, Chattogram 11,
// Khulna 10, Rajshahi 8, Barishal 6, Sylhet 4, Rangpur 8,
// Mymensingh 4).
export const INTERCITY_DESTINATIONS: IntercityDestination[] = [
  { id: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "dhaka", operators: [], noteBn: "আপনি ঢাকাতেই আছেন — সিটির ভেতরের রুট দেখতে ‘ঢাকা সিটি বাস’ ট্যাব ব্যবহার করুন", noteEn: "You are in Dhaka — use the Dhaka City Bus tab for routes inside the city" },
  { id: "gazipur", nameBn: "গাজীপুর", nameEn: "Gazipur", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "mohakhali", operators: ["Gazipur Paribahan", "BRTC"], noteBn: "মহাখালী–বনানী–উত্তরা–আব্দুল্লাহপুর হয়ে সিটি/আঞ্চলিক বাসও চলে", noteEn: "City/regional buses also run via Mohakhali–Banani–Uttara–Abdullahpur" },
  { id: "narayanganj", nameBn: "নারায়ণগঞ্জ", nameEn: "Narayanganj", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["BRTC"], noteBn: "গুলিস্তান–যাত্রাবাড়ী–সায়েদাবাদ দিক থেকে আঞ্চলিক বাস চলে", noteEn: "Regional buses run from Gulistan–Jatrabari–Sayedabad side" },
  { id: "munshiganj", nameBn: "মুন্সীগঞ্জ", nameEn: "Munshiganj", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "gulistan", operators: [], noteBn: "গুলিস্তান/সায়েদাবাদ থেকে মাওয়া সড়ক হয়ে বাস চলে", noteEn: "Buses run from Gulistan/Sayedabad via Mawa road" },
  { id: "narsingdi", nameBn: "নরসিংদী", nameEn: "Narsingdi", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["BRTC"], noteBn: "গুলিস্তান–সায়েদাবাদ প্রধান; কিছু অপারেটরের মহাখালী কাউন্টারও আছে", noteEn: "Mainly Gulistan–Sayedabad; some operators also have Mohakhali counters" },
  { id: "manikganj", nameBn: "মানিকগঞ্জ", nameEn: "Manikganj", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "gabtoli", operators: ["Selfie Paribahan", "Nilachal Paribahan"], noteBn: "গাবতলী–সাভার হয়ে ঢাকা–আরিচা সড়কে বাস চলে", noteEn: "Buses run via Gabtoli–Savar on Dhaka–Aricha road" },
  { id: "tangail", nameBn: "টাঙ্গাইল", nameEn: "Tangail", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "mohakhali", operators: ["Ena Transport", "Shyamoli", "Hanif"] },
  { id: "kishoreganj", nameBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "mohakhali", operators: ["Ena Transport", "Shyamoli"] },
  { id: "faridpur", nameBn: "ফরিদপুর", nameEn: "Faridpur", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["Hanif", "Shohagh", "Golden Line", "Emad Paribahan"], noteBn: "পদ্মা সেতু হয়ে; গুলিস্তান কাউন্টারও আছে", noteEn: "Via Padma Bridge; Gulistan counters too" },
  { id: "gopalganj", nameBn: "গোপালগঞ্জ", nameEn: "Gopalganj", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["Hanif", "Shohagh", "Golden Line", "Imad Paribahan"], noteBn: "পদ্মা সেতু–ভাঙ্গা হয়ে বাস চলে", noteEn: "Buses run via Padma Bridge–Bhanga" },
  { id: "madaripur", nameBn: "মাদারীপুর", nameEn: "Madaripur", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["Hanif", "Shohagh", "Imad Paribahan"], noteBn: "পদ্মা সেতু হয়ে; গুলিস্তান কাউন্টারও আছে", noteEn: "Via Padma Bridge; Gulistan counters too" },
  { id: "shariatpur", nameBn: "শরীয়তপুর", nameEn: "Shariatpur", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "sayedabad", operators: ["Hanif", "Imad Paribahan"], noteBn: "পদ্মা সেতু–জাজিরা হয়ে বাস চলে", noteEn: "Buses run via Padma Bridge–Jazira" },
  { id: "rajbari", nameBn: "রাজবাড়ী", nameEn: "Rajbari", division: "dhaka", divisionBn: "ঢাকা", divisionEn: "Dhaka", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "গাবতলী থেকে পাটুরিয়া–দৌলতদিয়া হয়ে; পদ্মা সেতু হয়েও সার্ভিস আছে", noteEn: "From Gabtoli via Paturia–Daulatdia; Padma Bridge services too" },
  { id: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৫৯৩ (৫১ সিট) / ৳৭৫৭ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳593 (51-seat) / ৳757 (40-seat)", approxFareBn: "এসি অপারেটর আনুমানিক ৳১,৩০০–১,৭০০", approxFareEn: "AC operators approx. ৳1,300–1,700", operators: ["Green Line", "Shohagh", "Hanif", "S. Alam", "Saintmartin Hyundai"] },
  { id: "coxs-bazar", nameBn: "কক্সবাজার", nameEn: "Cox's Bazar", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৯৬৭ (৫১ সিট) / ৳১,২৩৩ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳967 (51-seat) / ৳1,233 (40-seat)", approxFareBn: "এসি অপারেটর আনুমানিক ৳১,৬০০–২,৪০০", approxFareEn: "AC operators approx. ৳1,600–2,400", operators: ["Green Line", "Shohagh", "Hanif", "Saintmartin Hyundai", "Desh Travels"], noteBn: "টেকনাফগামী বাসও এই রুটেই চলে", noteEn: "Teknaf buses also run this route" },
  { id: "cumilla", nameBn: "কুমিল্লা", nameEn: "Cumilla", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳২৫৭ (৫১ সিট) / ৳৩২৮ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳257 (51-seat) / ৳328 (40-seat)", operators: ["Hanif", "Shyamoli", "S. Alam"] },
  { id: "feni", nameBn: "ফেনী", nameEn: "Feni", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৩৭০ (৫১ সিট) / ৳৪৭২ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳370 (51-seat) / ৳472 (40-seat)", operators: ["Hanif", "S. Alam", "Shyamoli"] },
  { id: "noakhali", nameBn: "নোয়াখালী", nameEn: "Noakhali", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৪৬৪ (৫১ সিট) / ৳৫৯১ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳464 (51-seat) / ৳591 (40-seat)", operators: ["Hanif", "Shyamoli"], noteBn: "ভাড়া মাইজদী পর্যন্ত BRTA তালিকা অনুযায়ী", noteEn: "Fare per BRTA list to Maijdi" },
  { id: "lakshmipur", nameBn: "লক্ষ্মীপুর", nameEn: "Lakshmipur", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", operators: ["Hanif", "Shyamoli"] },
  { id: "chandpur", nameBn: "চাঁদপুর", nameEn: "Chandpur", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৩৯৪ (৫১ সিট) / ৳৫০৩ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳394 (51-seat) / ৳503 (40-seat)", operators: ["Hanif", "Shyamoli"] },
  { id: "brahmanbaria", nameBn: "ব্রাহ্মণবাড়িয়া", nameEn: "Brahmanbaria", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳২৫৩ (৫১ সিট) / ৳৩২২ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳253 (51-seat) / ৳322 (40-seat)", operators: ["Hanif", "Shyamoli", "Ena Transport"] },
  { id: "bandarban", nameBn: "বান্দরবান", nameEn: "Bandarban", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৭৭৬ (৫১ সিট) / ৳৯৮৯ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳776 (51-seat) / ৳989 (40-seat)", operators: ["Hanif", "Shyamoli", "S. Alam"] },
  { id: "rangamati", nameBn: "রাঙামাটি", nameEn: "Rangamati", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৭৪৯ (৫১ সিট) / ৳৯৫৫ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳749 (51-seat) / ৳955 (40-seat)", operators: ["Hanif", "Shyamoli"] },
  { id: "khagrachhari", nameBn: "খাগড়াছড়ি", nameEn: "Khagrachhari", division: "chattogram", divisionBn: "চট্টগ্রাম", divisionEn: "Chattogram", terminal: "sayedabad", brtaFareBn: "BRTA নির্ধারিত ৳৬৭৫ (৫১ সিট) / ৳৮৬১ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳675 (51-seat) / ৳861 (40-seat)", operators: ["Shyamoli", "Hanif"] },
  { id: "khulna", nameBn: "খুলনা", nameEn: "Khulna", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", brtaFareBn: "গাবতলী (মাগুরা হয়ে) থেকে BRTA নির্ধারিত ৳৭২৬ (৫১ সিট) / ৳৯২৬ (৪০ সিট)", brtaFareEn: "From Gabtoli via Magura: BRTA fixed ৳726 (51-seat) / ৳926 (40-seat)", approxFareBn: "নন-এসি আনুমানিক ৳৬৯০–৭৯০, এসি ৳৭৪০–১,৩৫০ (সংগৃহীত)", approxFareEn: "Non-AC approx. ৳690–790, AC ৳740–1,350 (collected)", operators: ["Green Line", "Shohagh", "Hanif", "Shyamoli"], noteBn: "পদ্মা সেতু হয়ে সায়েদাবাদ–গুলিস্তান থেকেও বাস ছাড়ে", noteEn: "Buses also depart Sayedabad–Gulistan via Padma Bridge" },
  { id: "jashore", nameBn: "যশোর", nameEn: "Jashore", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", brtaFareBn: "গাবতলী (মাগুরা হয়ে) থেকে BRTA নির্ধারিত ৳৫৮২ (৫১ সিট) / ৳৭৪২ (৪০ সিট)", brtaFareEn: "From Gabtoli via Magura: BRTA fixed ৳582 (51-seat) / ৳742 (40-seat)", operators: ["Green Line", "Shohagh", "Hanif"], noteBn: "বেনাপোল সীমান্তগামী বাসও এই রুটেই; পদ্মা সেতু হয়েও সার্ভিস আছে", noteEn: "Benapole border buses run this route; Padma Bridge services too" },
  { id: "satkhira", nameBn: "সাতক্ষীরা", nameEn: "Satkhira", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", operators: ["Hanif", "Shyamoli", "Eagle Paribahan"] },
  { id: "bagerhat", nameBn: "বাগেরহাট", nameEn: "Bagerhat", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "sayedabad", operators: ["Eagle Paribahan", "Hanif", "Shohagh", "Green Line"], noteBn: "পদ্মা সেতু–গোপালগঞ্জ হয়ে বাস চলে", noteEn: "Buses run via Padma Bridge–Gopalganj" },
  { id: "narail", nameBn: "নড়াইল", nameEn: "Narail", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "sayedabad", operators: ["Hanif", "Shohagh", "Golden Line"], noteBn: "পদ্মা সেতু–ভাঙ্গা–ভাটিয়াপাড়া হয়ে বাস চলে", noteEn: "Buses run via Padma Bridge–Bhanga–Bhatiapara" },
  { id: "magura", nameBn: "মাগুরা", nameEn: "Magura", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", operators: ["Hanif", "Shyamoli", "Golden Line", "Shohagh"], noteBn: "পদ্মা সেতু হয়েও সার্ভিস আছে", noteEn: "Padma Bridge services too" },
  { id: "jhenaidah", nameBn: "ঝিনাইদহ", nameEn: "Jhenaidah", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", operators: ["Hanif", "Shyamoli", "Golden Line", "Eagle Paribahan"], noteBn: "গুলিস্তান কাউন্টারও আছে", noteEn: "Gulistan counters too" },
  { id: "kushtia", nameBn: "কুষ্টিয়া", nameEn: "Kushtia", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", brtaFareBn: "গাবতলী (ঝিনাইদহ হয়ে) থেকে BRTA নির্ধারিত ৳৬২৫ (৫১ সিট) / ৳৭৯৭ (৪০ সিট)", brtaFareEn: "From Gabtoli via Jhenaidah: BRTA fixed ৳625 (51-seat) / ৳797 (40-seat)", operators: ["Hanif", "Shyamoli"] },
  { id: "chuadanga", nameBn: "চুয়াডাঙ্গা", nameEn: "Chuadanga", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "দর্শনা সীমান্তগামী বাসও এই রুটেই", noteEn: "Darshana border buses run this route" },
  { id: "meherpur", nameBn: "মেহেরপুর", nameEn: "Meherpur", division: "khulna", divisionBn: "খুলনা", divisionEn: "Khulna", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"] },
  { id: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", brtaFareBn: "গাবতলী (নাটোর হয়ে) থেকে BRTA নির্ধারিত ৳৬২১ (৫১ সিট) / ৳৭৯২ (৪০ সিট)", brtaFareEn: "From Gabtoli via Natore: BRTA fixed ৳621 (51-seat) / ৳792 (40-seat)", operators: ["Green Line", "Hanif", "Desh Travels", "Shyamoli"], noteBn: "মহাখালী থেকেও বাস ছাড়ে", noteEn: "Buses also depart Mohakhali" },
  { id: "bogura", nameBn: "বগুড়া", nameEn: "Bogura", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", brtaFareBn: "BRTA নির্ধারিত ৳৪৮৬ (৫১ সিট) / ৳৬২০ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳486 (51-seat) / ৳620 (40-seat)", operators: ["Hanif", "Shyamoli", "Desh Travels"], noteBn: "মহাখালী থেকেও বাস ছাড়ে", noteEn: "Buses also depart Mohakhali" },
  { id: "pabna", nameBn: "পাবনা", nameEn: "Pabna", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "mohakhali", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৫৯২ (৫১ সিট) / ৳৭৫৫ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳592 (51-seat) / ৳755 (40-seat)", operators: ["Hanif", "Shyamoli", "Unique Service"], noteBn: "গাবতলী কাউন্টারও আছে", noteEn: "Gabtoli counters too" },
  { id: "sirajganj", nameBn: "সিরাজগঞ্জ", nameEn: "Sirajganj", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "mohakhali", operators: ["Manik Express", "Hanif", "Shyamoli", "Unique Service"], noteBn: "গাবতলী–কল্যাণপুর কাউন্টারও আছে", noteEn: "Gabtoli–Kallyanpur counters too" },
  { id: "natore", nameBn: "নাটোর", nameEn: "Natore", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", brtaFareBn: "BRTA নির্ধারিত ৳৫১৫ (৫১ সিট) / ৳৬৫৭ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳515 (51-seat) / ৳657 (40-seat)", operators: ["Hanif", "Shyamoli", "Nabil Paribahan", "Unique Service"] },
  { id: "naogaon", nameBn: "নওগাঁ", nameEn: "Naogaon", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", brtaFareBn: "BRTA নির্ধারিত ৳৬১১ (৫১ সিট) / ৳৭৭৯ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳611 (51-seat) / ৳779 (40-seat)", operators: ["Hanif", "Shyamoli", "Desh Travels"] },
  { id: "chapainawabganj", nameBn: "চাঁপাইনবাবগঞ্জ", nameEn: "Chapainawabganj", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", brtaFareBn: "BRTA নির্ধারিত ৳৭৩১ (৫১ সিট) / ৳৯৩২ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳731 (51-seat) / ৳932 (40-seat)", operators: ["Hanif", "Shyamoli", "Desh Travels"] },
  { id: "joypurhat", nameBn: "জয়পুরহাট", nameEn: "Joypurhat", division: "rajshahi", divisionBn: "রাজশাহী", divisionEn: "Rajshahi", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "বগুড়া হয়ে বাস চলে; হিলি সীমান্তগামীও এই রুটে", noteEn: "Via Bogura; Hili border buses too" },
  { id: "barishal", nameBn: "বরিশাল", nameEn: "Barishal", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", approxFareBn: "নন-এসি আনুমানিক ৳৫০০–৭০০ (সংগৃহীত)", approxFareEn: "Non-AC approx. ৳500–700 (collected)", operators: ["Green Line", "Shohagh", "Hanif", "Shyamoli"], noteBn: "পদ্মা সেতু হয়ে মূলত সায়েদাবাদ–আরামবাগ থেকে ছাড়ে", noteEn: "Mainly departs Sayedabad–Arambagh via Padma Bridge" },
  { id: "patuakhali", nameBn: "পটুয়াখালী", nameEn: "Patuakhali", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", operators: ["Hanif", "Sakura Paribahan", "Green Line"], noteBn: "কুয়াকাটাগামী বাসও এই রুটেই; কাউন্টারে যাচাই করুন", noteEn: "Kuakata buses run this route too; verify at counter" },
  { id: "bhola", nameBn: "ভোলা", nameEn: "Bhola", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", operators: ["Hanif", "Shyamoli"], noteBn: "আরামবাগ কাউন্টার থেকেও ছাড়ে; ফেরি পারাপার লাগতে পারে", noteEn: "Also from Arambagh counters; ferry crossing may apply" },
  { id: "pirojpur", nameBn: "পিরোজপুর", nameEn: "Pirojpur", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", operators: ["Grameen Travels", "Sugandha Paribahan", "Hanif", "Imad Paribahan"], noteBn: "পদ্মা সেতু–গোপালগঞ্জ হয়ে বাস চলে", noteEn: "Buses run via Padma Bridge–Gopalganj" },
  { id: "jhalokati", nameBn: "ঝালকাঠি", nameEn: "Jhalokati", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", operators: ["Hanif", "Sakura Paribahan", "Imad Paribahan"], noteBn: "বরিশাল হয়ে বাস চলে", noteEn: "Buses run via Barishal" },
  { id: "barguna", nameBn: "বরগুনা", nameEn: "Barguna", division: "barishal", divisionBn: "বরিশাল", divisionEn: "Barishal", terminal: "sayedabad", operators: ["Hanif", "Sakura Paribahan", "Grameen Travels", "Sugandha Paribahan"] },
  { id: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet", division: "sylhet", divisionBn: "সিলেট", divisionEn: "Sylhet", terminal: "sayedabad", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৫৯৯ (৫১ সিট) / ৳৭৬৩ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳599 (51-seat) / ৳763 (40-seat)", operators: ["Ena Transport", "Green Line", "Hanif", "Shyamoli"], noteBn: "মহাখালী থেকেও প্রচুর বাস ছাড়ে; BRTA ভাড়া মহাখালী তালিকার", noteEn: "Many buses also depart Mohakhali; BRTA fare is from the Mohakhali list" },
  { id: "moulvibazar", nameBn: "মৌলভীবাজার", nameEn: "Moulvibazar", division: "sylhet", divisionBn: "সিলেট", divisionEn: "Sylhet", terminal: "sayedabad", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৫১৫ (৫১ সিট) / ৳৬৫৬ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳515 (51-seat) / ৳656 (40-seat)", operators: ["Ena Transport", "Hanif", "Shyamoli", "Green Line"], noteBn: "শ্রীমঙ্গলগামী বাসও এই রুটেই; BRTA ভাড়া মহাখালী তালিকার", noteEn: "Sreemangal buses run this route; BRTA fare is from the Mohakhali list" },
  { id: "habiganj", nameBn: "হবিগঞ্জ", nameEn: "Habiganj", division: "sylhet", divisionBn: "সিলেট", divisionEn: "Sylhet", terminal: "sayedabad", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৪১২ (৫১ সিট) / ৳৫২৫ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳412 (51-seat) / ৳525 (40-seat)", operators: ["Ena Transport", "Hanif", "Shyamoli"], noteBn: "BRTA ভাড়া মহাখালী তালিকার", noteEn: "BRTA fare is from the Mohakhali list" },
  { id: "sunamganj", nameBn: "সুনামগঞ্জ", nameEn: "Sunamganj", division: "sylhet", divisionBn: "সিলেট", divisionEn: "Sylhet", terminal: "sayedabad", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৭১৯ (৫১ সিট) / ৳৯১৬ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳719 (51-seat) / ৳916 (40-seat)", operators: ["Ena Transport", "Hanif", "Shyamoli"], noteBn: "সিলেট হয়ে বাস চলে; BRTA ভাড়া মহাখালী তালিকার", noteEn: "Via Sylhet; BRTA fare is from the Mohakhali list" },
  { id: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৭৪১ (৫১ সিট) / ৳৯৪৫ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳741 (51-seat) / ৳945 (40-seat)", operators: ["Hanif", "Shyamoli", "Desh Travels"], noteBn: "কল্যাণপুর কাউন্টারও আছে; BRTA ভাড়া মহাখালী তালিকার", noteEn: "Kallyanpur counters too; BRTA fare is from the Mohakhali list" },
  { id: "dinajpur", nameBn: "দিনাজপুর", nameEn: "Dinajpur", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৮২০ (৫১ সিট) / ৳১,০৪৬ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳820 (51-seat) / ৳1,046 (40-seat)", operators: ["Hanif", "Shyamoli"], noteBn: "BRTA ভাড়া মহাখালী তালিকার", noteEn: "BRTA fare is from the Mohakhali list" },
  { id: "panchagarh", nameBn: "পঞ্চগড়", nameEn: "Panchagarh", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳১,০৪৮ (৫১ সিট) / ৳১,৩৩৬ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳1,048 (51-seat) / ৳1,336 (40-seat)", operators: ["Hanif", "Shyamoli"], noteBn: "তেঁতুলিয়া–বাংলাবান্ধাগামীও এই রুটে; BRTA ভাড়া মহাখালী তালিকার", noteEn: "Tetulia–Banglabandha buses too; BRTA fare is from the Mohakhali list" },
  { id: "thakurgaon", nameBn: "ঠাকুরগাঁও", nameEn: "Thakurgaon", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৯৬২ (৫১ সিট) / ৳১,২২৬ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳962 (51-seat) / ৳1,226 (40-seat)", operators: ["Hanif", "Shyamoli"], noteBn: "BRTA ভাড়া মহাখালী তালিকার", noteEn: "BRTA fare is from the Mohakhali list" },
  { id: "nilphamari", nameBn: "নীলফামারী", nameEn: "Nilphamari", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "সৈয়দপুরগামী বাসও এই রুটেই", noteEn: "Saidpur buses run this route" },
  { id: "lalmonirhat", nameBn: "লালমনিরহাট", nameEn: "Lalmonirhat", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "রংপুর হয়ে বাস চলে", noteEn: "Buses run via Rangpur" },
  { id: "kurigram", nameBn: "কুড়িগ্রাম", nameEn: "Kurigram", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", brtaFareBn: "মহাখালী থেকে BRTA নির্ধারিত ৳৮৪৬ (৫১ সিট) / ৳১,০৭৯ (৪০ সিট)", brtaFareEn: "From Mohakhali: BRTA fixed ৳846 (51-seat) / ৳1,079 (40-seat)", operators: ["Hanif", "Shyamoli"], noteBn: "BRTA ভাড়া মহাখালী তালিকার", noteEn: "BRTA fare is from the Mohakhali list" },
  { id: "gaibandha", nameBn: "গাইবান্ধা", nameEn: "Gaibandha", division: "rangpur", divisionBn: "রংপুর", divisionEn: "Rangpur", terminal: "gabtoli", operators: ["Hanif", "Shyamoli"], noteBn: "বগুড়া–গোবিন্দগঞ্জ হয়ে বাস চলে", noteEn: "Buses run via Bogura–Gobindaganj" },
  { id: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh", division: "mymensingh", divisionBn: "ময়মনসিংহ", divisionEn: "Mymensingh", terminal: "mohakhali", brtaFareBn: "BRTA নির্ধারিত ৳২৭৮ (৫১ সিট) / ৳৩৫৫ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳278 (51-seat) / ৳355 (40-seat)", operators: ["Ena Transport", "Shyamoli"] },
  { id: "netrokona", nameBn: "নেত্রকোণা", nameEn: "Netrokona", division: "mymensingh", divisionBn: "ময়মনসিংহ", divisionEn: "Mymensingh", terminal: "mohakhali", brtaFareBn: "BRTA নির্ধারিত ৳৩৭৪ (৫১ সিট) / ৳৪৭৬ (৪০ সিট)", brtaFareEn: "BRTA fixed ৳374 (51-seat) / ৳476 (40-seat)", operators: ["Ena Transport", "Shyamoli"] },
  { id: "jamalpur", nameBn: "জামালপুর", nameEn: "Jamalpur", division: "mymensingh", divisionBn: "ময়মনসিংহ", divisionEn: "Mymensingh", terminal: "mohakhali", brtaFareBn: "মহাখালী (টাঙ্গাইল–মধুপুর হয়ে) থেকে BRTA নির্ধারিত ৳৪১৫ (৫১ সিট) / ৳৫২৯ (৪০ সিট)", brtaFareEn: "From Mohakhali via Tangail–Madhupur: BRTA fixed ৳415 (51-seat) / ৳529 (40-seat)", operators: ["Ena Transport", "Shyamoli"] },
  { id: "sherpur", nameBn: "শেরপুর", nameEn: "Sherpur", division: "mymensingh", divisionBn: "ময়মনসিংহ", divisionEn: "Mymensingh", terminal: "mohakhali", operators: ["Ena Transport", "Shyamoli"] },
];

export interface BusOperator {
  nameBn: string;
  nameEn: string;
  routesBn: string;
  routesEn: string;
  hotline?: string;
  bookingUrl?: string;
  bookingLabelBn?: string;
  bookingLabelEn?: string;
}

// Only verified links/hotlines. Others: buy at terminal counters or
// the Shohoz platform (verified real listings, Dec 2026).
export const BUS_OPERATORS: BusOperator[] = [
  {
    nameBn: "গ্রিন লাইন পরিবহন", nameEn: "Green Line Paribahan",
    routesBn: "চট্টগ্রাম, কক্সবাজার, বরিশাল, সিলেট, খুলনা, রাজশাহী, বেনাপোল",
    routesEn: "Chattogram, Cox's Bazar, Barishal, Sylhet, Khulna, Rajshahi, Benapole",
    hotline: "09613 555 000",
    bookingUrl: "https://greenlinebd.com",
    bookingLabelBn: "অফিসিয়াল সাইট", bookingLabelEn: "Official site",
  },
  {
    nameBn: "সোহাগ পরিবহন", nameEn: "Shohagh Paribahan",
    routesBn: "চট্টগ্রাম, কক্সবাজার, খুলনা, বরিশালসহ প্রধান রুট",
    routesEn: "Chattogram, Cox's Bazar, Khulna, Barishal and major routes",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "হানিফ এন্টারপ্রাইজ", nameEn: "Hanif Enterprise",
    routesBn: "সারাদেশের প্রায় সব প্রধান রুটে সার্ভিস",
    routesEn: "Services on almost all major routes nationwide",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "এনা ট্রান্সপোর্ট", nameEn: "Ena Transport",
    routesBn: "সিলেট, ময়মনসিংহ বিভাগের রুটে পরিচিত",
    routesEn: "Well known on Sylhet and Mymensingh division routes",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "শ্যামলী পরিবহন", nameEn: "Shyamoli Paribahan",
    routesBn: "উত্তরাঞ্চল, পাহাড়ি জেলা ও ময়মনসিংহ বিভাগসহ নানা রুট",
    routesEn: "North, hill districts, Mymensingh division and more",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "এস আলম", nameEn: "S. Alam",
    routesBn: "চট্টগ্রাম অঞ্চল ও দক্ষিণ-পূর্বের রুট",
    routesEn: "Chattogram region and south-eastern routes",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "সেন্টমার্টিন হুন্দাই", nameEn: "Saintmartin Hyundai",
    routesBn: "কক্সবাজার ও চট্টগ্রাম রুটে এসি সার্ভিস",
    routesEn: "AC service on Cox's Bazar and Chattogram routes",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
  {
    nameBn: "দেশ ট্রাভেলস", nameEn: "Desh Travels",
    routesBn: "রাজশাহী, রংপুর, কক্সবাজারসহ প্রধান রুট",
    routesEn: "Rajshahi, Rangpur, Cox's Bazar and major routes",
    bookingUrl: "https://www.shohoz.com/bus-tickets",
    bookingLabelBn: "Shohoz-এ টিকিট", bookingLabelEn: "Tickets on Shohoz",
  },
];
