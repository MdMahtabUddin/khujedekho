import { Business, OpeningHourSlot, SpecialHour, BusinessVerification, BusinessReport, OwnerClaim } from "./types";
import { generateWeeklyHours, generate24x7Hours, generateBankHours, generateOfficeHours, generateParkHours, getTransitGuide } from "./seedData";
import { additionalDhakaPlaces } from "./expandedPlaces";
import { additionalDhakaPlacesPart2 } from "./expandedPlacesPart2";
import { dhakaCtgSylhetCivic500 } from "./dhakaCtgSylhetCivic500";
import { allDivisionsCivic800 } from "./allDivisionsCivic800";
import { dhakaCtgSylhetDistrictsPlaces } from "./dhakaCtgSylhetDistrictsPlaces";
import { twentyEightDistricts50Places } from "./twentyEightDistricts50Places";
import { remaining36DistrictsEmergency } from "./remaining36DistrictsEmergency";
import { sixtyFourDistrictsExtraPlaces } from "./sixtyFourDistrictsExtraPlaces";

export interface SeedDataPayload {
  businesses: Business[];
  openingHours: OpeningHourSlot[];
  specialHours: SpecialHour[];
  verifications: BusinessVerification[];
  reports: BusinessReport[];
  claims: OwnerClaim[];
}

export function buildSeedDatabase(): SeedDataPayload {
  const businesses: Business[] = [
    // 1. New Market, Dhaka
    {
      id: "biz-newmarket-dhaka",
      name: "New Market",
      banglaName: "নিউ মার্কেট",
      slug: "new-market-dhaka",
      description: "Historic and one of the largest traditional shopping complexes in Dhaka with clothes, books, and household goods.",
      banglaDescription: "ঢাকার ঐতিহ্যবাহী ও অন্যতম বৃহত্তম শপিং মার্কেট। পোশাক, বই, জুতো ও নিত্যপ্রয়োজনীয় পণ্যের বিপুল সমাহার।",
      categoryId: "cat-market",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-newmarket",
      address: "Mirpur Road, New Market, Dhaka-1205",
      banglaAddress: "মিরপুর রোড, নিউ মার্কেট, ঢাকা-১২০৫",
      latitude: 23.7335,
      longitude: 90.3845,
      phone: "+880 2-9661234",
      website: "https://dhakanewmarket.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7335,90.3845",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-01-10T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:45:00.000Z",
    },
    // 2. Bashundhara City
    {
      id: "biz-bashundhara-city",
      name: "Bashundhara City Shopping Mall",
      banglaName: "বসুন্ধরা সিটি শপিং মল",
      slug: "bashundhara-city-shopping-mall",
      description: "One of South Asia's largest shopping malls featuring 2,500+ retail shops, Cineplex, food court, and gaming zone.",
      banglaDescription: "দক্ষিণ এশিয়ার অন্যতম বৃহৎ শপিং মল। ২৫০০+ দোকান, সিনেপ্লেক্স, বিশাল ফুড কোর্ট ও বিনোদন কেন্দ্র।",
      categoryId: "cat-mall",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Panthapath, Dhaka-1215",
      banglaAddress: "পান্থপথ, ঢাকা-১২১৫",
      latitude: 23.7509,
      longitude: 90.3905,
      phone: "+880 2-8158071",
      website: "https://bashundharacity.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7509,90.3905",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-01-11T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:10:00.000Z",
    },
    // 3. Jamuna Future Park
    {
      id: "biz-jamuna-future-park",
      name: "Jamuna Future Park",
      banglaName: "যমুনা ফিউচার পার্ক",
      slug: "jamuna-future-park",
      description: "Massive modern shopping mall on Kuril-Pragati Sarani with international brands, rides, and ice rink.",
      banglaDescription: "কুড়িল প্রগতি সরণিতে অবস্থিত সুবিশাল আধুনিক শপিং মল। আন্তর্জাতিক ব্র্যান্ড, অ্যামিউজমেন্ট রাইডস ও ব্লকবাস্টার সিনেমাস।",
      categoryId: "cat-mall",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-bashundhara",
      address: "Ka-244, Pragati Sarani, Kuril, Baridhara, Dhaka-1229",
      banglaAddress: "কা-২৪৪, প্রগতি সরণি, কুড়িল, বারিধারা, ঢাকা-১২২৯",
      latitude: 23.8135,
      longitude: 90.4243,
      phone: "+880 2-8416040",
      website: "https://jamunafuturepark.com",
      googleMapsUrl: "https://maps.google.com/?q=23.8135,90.4243",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-01-12T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:00:00.000Z",
    },
    // 4. Aarong Dhanmondi (Owner Verified!)
    {
      id: "biz-aarong-dhanmondi",
      name: "Aarong Dhanmondi",
      banglaName: "আড়ং ধানমন্ডি",
      slug: "aarong-dhanmondi",
      description: "Flagship lifestyle and handcrafted fashion retail store by BRAC. Traditional clothing, home decor, and jewellery.",
      banglaDescription: "ব্র্যাকের ফ্ল্যাগশিপ লাইফস্টাইল ও হস্তশিল্পের চেইন শপ। দেশিয় পোশাক, হোম ডেকর, গহনা ও হস্তশিল্প।",
      categoryId: "cat-store",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 2, Road 27 (Old), Dhanmondi, Dhaka-1209",
      banglaAddress: "বাড়ি ২, রোড ২৭ (পুরাতন), ধানমন্ডি, ঢাকা-১২০৯",
      latitude: 23.7533,
      longitude: 90.3768,
      phone: "+880 2-8114407",
      website: "https://aarong.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7533,90.3768",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      ownerId: "usr-owner-1",
      confidenceScore: "HIGH",
      createdAt: "2026-01-15T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:30:00.000Z",
    },
    // 5. Aarong Uttara
    {
      id: "biz-aarong-uttara",
      name: "Aarong Uttara",
      banglaName: "আড়ং উত্তরা",
      slug: "aarong-uttara",
      description: "Premier handicraft and ethnic fashion store in Sector 3, Uttara.",
      banglaDescription: "উত্তরা ৩ নম্বর সেক্টরে অবস্থিত আড়ংয়ের জনপ্রিয় ফ্যাশন ও লাইফস্টাইল আউটলেট।",
      categoryId: "cat-store",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-uttara",
      address: "Jashimuddin Avenue, Sector 3, Uttara, Dhaka-1230",
      banglaAddress: "জসিমউদ্দিন এভিনিউ, সেক্টর ৩, উত্তরা, ঢাকা-১২৩০",
      latitude: 23.8623,
      longitude: 90.3985,
      phone: "+880 2-8959141",
      website: "https://aarong.com",
      googleMapsUrl: "https://maps.google.com/?q=23.8623,90.3985",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-01-16T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:30:00.000Z",
    },
    // 6. Lazz Pharma Kalabagan (24/7 Pharmacy!)
    {
      id: "biz-lazz-pharma-kalabagan",
      name: "Lazz Pharma Kalabagan",
      banglaName: "লাজ ফার্মা কলাবাগান",
      slug: "lazz-pharma-kalabagan",
      description: "Famous round-the-clock trusted pharmacy offering genuine prescription medicines, baby care, and surgical supplies.",
      banglaDescription: "২৪ ঘণ্টা খোলা নির্ভরযোগ্য মডেল ফার্মেসি। প্রেসক্রিপশন অনুযায়ী সঠিক ওষুধ, বেবি ফুড ও সার্জিক্যাল সরঞ্জাম।",
      categoryId: "cat-pharmacy",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-kalabagan",
      address: "64/3 Mirpur Road, Kalabagan, Dhaka-1205",
      banglaAddress: "৬৪/৩ মিরপুর রোড, কলাবাগান, ঢাকা-১২০৫",
      latitude: 23.7468,
      longitude: 90.3802,
      phone: "+880 1711-234567",
      website: "https://lazzpharma.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7468,90.3802",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-01-05T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:45:00.000Z",
    },
    // 7. Tamanna Pharmacy Mirpur 10 (24/7)
    {
      id: "biz-tamanna-pharmacy-mirpur",
      name: "Tamanna Pharmacy Mirpur 10",
      banglaName: "তামান্না ফার্মেসি মিরপুর ১০",
      slug: "tamanna-pharmacy-mirpur-10",
      description: "24-hour model pharmacy right near Mirpur 10 Roundabout.",
      banglaDescription: "মিরপুর ১০ নম্বর গোল চত্বরে অবস্থিত ২৪ ঘণ্টা খোলা বিশ্বস্ত মডেল ফার্মেসি।",
      categoryId: "cat-pharmacy",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-mirpur",
      address: "Mirpur 10 Golchattor, Dhaka-1216",
      banglaAddress: "মিরপুর ১০ গোলচত্বর, ঢাকা-১২১৬",
      latitude: 23.8071,
      longitude: 90.3687,
      phone: "+880 1819-876543",
      googleMapsUrl: "https://maps.google.com/?q=23.8071,90.3687",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-01-20T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:15:00.000Z",
    },
    // 8. Bismillah Kabab Nazira Bazar (Overnight 18:00 - 03:00)
    {
      id: "biz-bismillah-kabab-olddhaka",
      name: "Bismillah Kabab Nazira Bazar",
      banglaName: "বিসমিল্লাহ কাবাব নাজিরা বাজার",
      slug: "bismillah-kabab-nazira-bazar",
      description: "Iconic Old Dhaka night spot famous for beef boti kabab, gurda, and khiri kabab served till 3:00 AM.",
      banglaDescription: "পুরান ঢাকার বিখ্যাত ঐতিহ্যবাহী রাতের কাবাব ঘর। গরুর বটি কাবাব, খিরি ও চাপ পাওয়া যায় রাত ৩টা পর্যন্ত।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Kazi Alauddin Road, Nazira Bazar, Dhaka-1100",
      banglaAddress: "কাজী আলাউদ্দিন রোড, নাজিরা বাজার, ঢাকা-১১০০",
      latitude: 23.7198,
      longitude: 90.4042,
      phone: "+880 1712-349876",
      googleMapsUrl: "https://maps.google.com/?q=23.7198,90.4042",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-01-22T10:00:00.000Z",
      updatedAt: "2026-10-11T19:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:15:00.000Z",
    },
    // 9. Star Kabab & Restaurant Dhanmondi (Friday Jummah break)
    {
      id: "biz-star-kabab-dhanmondi",
      name: "Star Kabab & Restaurant Dhanmondi",
      banglaName: "স্টার কাবাব ও রেস্টুরেন্ট ধানমন্ডি",
      slug: "star-kabab-restaurant-dhanmondi",
      description: "Beloved Dhaka eatery serving traditional breakfast khichuri, mutton kacchi, grilled chicken, and faluda.",
      banglaDescription: "সকাল থেকে রাত পর্যন্ত মুখরোচক খিচুড়ি, কাচ্চি বিরিয়ানি, গ্রিল ও ফালুদার জন্য জনপ্রিয় ভোজনশালা।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 6/A, Road 2, Dhanmondi, Dhaka-1205",
      banglaAddress: "বাড়ি ৬/এ, রোড ২, ধানমন্ডি, ঢাকা-১২০৫",
      latitude: 23.7402,
      longitude: 90.3831,
      phone: "+880 2-8611880",
      googleMapsUrl: "https://maps.google.com/?q=23.7402,90.3831",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-01-25T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:50:00.000Z",
    },
    // 10. Sultan's Dine Bailey Road (Split Hours: 12:00-16:00 & 18:30-22:30)
    {
      id: "biz-sultans-dine-baileyroad",
      name: "Sultan's Dine Bailey Road",
      banglaName: "সুলতান'স ডাইন বেইলি রোড",
      slug: "sultans-dine-bailey-road",
      description: "Premium Kacchi biryani house serving feast-style platter with jali kabab, borhani, and firni.",
      banglaDescription: "ঢাকার প্রিমিয়াম কাচ্চি বিরিয়ানি। জালি কাবাব, বোরহানি ও জাফরানি ফিরনিসহ খাঁটি স্বাদের ভোজ।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Navana Bailey Fiesta, New Bailey Road, Dhaka",
      banglaAddress: "নাভানা বেইলি ফিয়েস্তা, নিউ বেইলি রোড, ঢাকা",
      latitude: 23.7425,
      longitude: 90.4087,
      phone: "+880 1713-445566",
      googleMapsUrl: "https://maps.google.com/?q=23.7425,90.4087",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-01T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:20:00.000Z",
    },
    // 11. Agrani Bank Principal Branch Motijheel (Bank Hours: Sun-Thu 10:00-16:00, Fri-Sat Closed)
    {
      id: "biz-agrani-bank-motijheel",
      name: "Agrani Bank PLC Principal Branch",
      banglaName: "অগ্রণী ব্যাংক পিএলসি প্রিন্সিপাল শাখা",
      slug: "agrani-bank-principal-branch-motijheel",
      description: "Central commercial bank branch in Motijheel commercial district.",
      banglaDescription: "মতিঝিল বাণিজ্যিক এলাকায় অবস্থিত অগ্রণী ব্যাংকের প্রধান কর্পোরেট শাখা।",
      categoryId: "cat-bank",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-motijheel",
      address: "9/D Dilkusha C/A, Motijheel, Dhaka-1000",
      banglaAddress: "৯/ডি দিলকুশা বা/এ, মতিঝিল, ঢাকা-১০০০",
      latitude: 23.7275,
      longitude: 90.4182,
      phone: "+880 2-9566160",
      website: "https://agranibank.org",
      googleMapsUrl: "https://maps.google.com/?q=23.7275,90.4182",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-02T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T16:00:00.000Z",
    },
    // 12. Multiplan Center Elephant Road (Closed Tuesday)
    {
      id: "biz-multiplan-center",
      name: "Multiplan Center (ECS Computer City)",
      banglaName: "মাল্টিপ্ল্যান সেন্টার (কম্পিউটার সিটি)",
      slug: "multiplan-center-computer-city",
      description: "The largest ICT market in Bangladesh for laptops, desktop parts, gaming gear, and tech repair.",
      banglaDescription: "বাংলাদেশের বৃহত্তম আইসিটি মার্কেট। ল্যাপটপ, কম্পিউটার যন্ত্রাংশ, গেমিং গিয়ার ও সার্ভিস সেন্টার।",
      categoryId: "cat-electronics",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-elephantroad",
      address: "69-71 Elephant Road, Dhaka-1205",
      banglaAddress: "৬৯-৭১ এলিফ্যান্ট রোড, ঢাকা-১২০৫",
      latitude: 23.7386,
      longitude: 90.3879,
      phone: "+880 2-9675841",
      website: "https://multiplancenter.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7386,90.3879",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-03T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:00:00.000Z",
    },
    // 13. Chandrima Super Market (TEMPORARILY CLOSED FOR RENOVATION)
    {
      id: "biz-chandrima-market",
      name: "Chandrima Super Market",
      banglaName: "চন্দ্রিমা সুপার মার্কেট",
      slug: "chandrima-super-market",
      description: "Clothing, wholesale fabrics, and tailor shops adjacent to New Market.",
      banglaDescription: "নিউ মার্কেটের পাশে পোশাক, পাইকারি থান কাপড় ও টেইলার্সের মার্কেট।",
      categoryId: "cat-market",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-newmarket",
      address: "Mirpur Road, Opposite New Market, Dhaka-1205",
      banglaAddress: "মিরপুর রোড, নিউ মার্কেটের বিপরীতে, ঢাকা-১২০৫",
      latitude: 23.7328,
      longitude: 90.3855,
      phone: "+880 2-9669874",
      googleMapsUrl: "https://maps.google.com/?q=23.7328,90.3855",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "MEDIUM",
      createdAt: "2026-02-04T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:00:00.000Z",
    },
    // 14. Eastern Plaza Hatirpool (Closed Tuesday)
    {
      id: "biz-eastern-plaza",
      name: "Eastern Plaza",
      banglaName: "ইস্টার্ন প্লাজা",
      slug: "eastern-plaza-hatirpool",
      description: "Pioneer shopping mall known for mobile phones, gold jewellery, cosmetics, and salwar kameez.",
      banglaDescription: "ঢাকার অন্যতম প্রাচীন শপিং মল। মোবাইল ফোন সার্ভিসিং, সোনার গহনা, কসমেটিকস ও পোশাক।",
      categoryId: "cat-mall",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Hatirpool, Sonargaon Road, Dhaka-1205",
      banglaAddress: "হাতিরপুল, সোনারগাঁও রোড, ঢাকা-১২০৫",
      latitude: 23.7455,
      longitude: 90.3922,
      phone: "+880 2-9665544",
      googleMapsUrl: "https://maps.google.com/?q=23.7455,90.3922",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-05T10:00:00.000Z",
      updatedAt: "2026-10-11T13:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:30:00.000Z",
    },
    // 15. Shwapno Super Shop Gulshan 1
    {
      id: "biz-shwapno-gulshan1",
      name: "Shwapno Super Shop Gulshan 1",
      banglaName: "স্বপ্ন সুপার শপ গুলশান ১",
      slug: "shwapno-super-shop-gulshan-1",
      description: "Modern retail chain providing fresh vegetables, fish, meat, dairy, and household essentials.",
      banglaDescription: "তাজা শাকসবজি, মাছ-মাংস, গ্রোসারি ও গৃহস্থালির পণ্যের বৃহত্তম রিটেইল চেইন শপ।",
      categoryId: "cat-grocery",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "South Avenue, Gulshan 1 Circle, Dhaka-1212",
      banglaAddress: "সাউথ এভিনিউ, গুলশান ১ গোলচত্বর, ঢাকা-১২১২",
      latitude: 23.7788,
      longitude: 90.4165,
      phone: "+880 1700-700700",
      website: "https://shwapno.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7788,90.4165",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-06T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:10:00.000Z",
    },
    // 16. Persona Beauty Care Gulshan
    {
      id: "biz-persona-gulshan",
      name: "Persona Beauty Care Gulshan",
      banglaName: "পারসোনা বিউটি কেয়ার গুলশান",
      slug: "persona-beauty-care-gulshan",
      description: "Premium hair and beauty salon for women offering bridal makeup, skincare, and styling.",
      banglaDescription: "অভিজাত মহিলাদের হেয়ার ও বিউটি সেলুন। ব্রাইডাল মেকওভার, স্কিন কেয়ার ও হেয়ার স্টাইলিং।",
      categoryId: "cat-salon",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Road 11, Block D, Banani / Gulshan Link, Dhaka",
      banglaAddress: "রোড ১১, ব্লক ডি, বনানী / গুলশান লিংক, ঢাকা",
      latitude: 23.7935,
      longitude: 90.4055,
      phone: "+880 2-9895050",
      website: "https://personabd.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7935,90.4055",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-07T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:50:00.000Z",
    },
    // 17. Popular Diagnostic Centre Dhanmondi
    {
      id: "biz-popular-diagnostic-dhanmondi",
      name: "Popular Diagnostic Centre Dhanmondi",
      banglaName: "পপুলার ডায়াগনস্টিক সেন্টার ধানমন্ডি",
      slug: "popular-diagnostic-centre-dhanmondi",
      description: "State-of-the-art diagnostic center, specialist doctor chambers, and pathology lab.",
      banglaDescription: "আধুনিক প্যাথলজি ল্যাব, রেডিওলজি ও বিশেষজ্ঞ ডাক্তারদের চেম্বার। সকাল থেকে রাত পর্যন্ত সেবা।",
      categoryId: "cat-clinic",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 16, Road 2, Dhanmondi, Dhaka-1205",
      banglaAddress: "বাড়ি ১৬, রোড ২, ধানমন্ডি, ঢাকা-১২০৫",
      latitude: 23.7410,
      longitude: 90.3820,
      phone: "+880 9613-787801",
      website: "https://populardiagnostic.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7410,90.3820",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-08T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:25:00.000Z",
    },
    // 18. Dutch-Bangla Bank Gulshan Branch
    {
      id: "biz-dbbl-gulshan",
      name: "Dutch-Bangla Bank Gulshan Branch",
      banglaName: "ডাচ-বাংলা ব্যাংক গুলশান শাখা",
      slug: "dutch-bangla-bank-gulshan-branch",
      description: "Full service banking branch and fast track ATM center in Gulshan-1.",
      banglaDescription: "গুলশান ১ এ অবস্থিত পূর্ণাঙ্গ ব্যাংকিং শাখা ও ফাস্ট ট্র্যাক এটিএম বুথ।",
      categoryId: "cat-bank",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Gulshan Avenue, Gulshan 1, Dhaka-1212",
      banglaAddress: "গুলশান এভিনিউ, গুলশান ১, ঢাকা-১২১২",
      latitude: 23.7770,
      longitude: 90.4172,
      phone: "+880 2-9882233",
      website: "https://dutchbanglabank.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7770,90.4172",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-09T10:00:00.000Z",
      updatedAt: "2026-10-11T11:00:00.000Z",
      lastVerifiedAt: "2026-10-11T15:30:00.000Z",
    },
    // 19. Navana Toyota 3S Center Tejgaon (Closed Friday)
    {
      id: "biz-navana-toyota-service",
      name: "Navana Toyota 3S Center",
      banglaName: "নাভানা টয়োটা ৩এস সার্ভিস সেন্টার",
      slug: "navana-toyota-service-tejgaon",
      description: "Authorized Toyota automobile maintenance, periodic servicing, and genuine parts center.",
      banglaDescription: "টয়োটা গাড়ির অনুমোদিত সার্ভিসিং সেন্টার ও জেনুইন পার্টস গ্যারেজ।",
      categoryId: "cat-service",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "205-207 Tejgaon I/A, Dhaka-1208",
      banglaAddress: "২০৫-২০৭ তেজগাঁও শি/এ, ঢাকা-১২০৮",
      latitude: 23.7690,
      longitude: 90.3995,
      phone: "+880 2-8878800",
      website: "https://navana.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7690,90.3995",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-10T10:00:00.000Z",
      updatedAt: "2026-10-11T13:00:00.000Z",
      lastVerifiedAt: "2026-10-11T17:00:00.000Z",
    },
    // 20. North End Coffee Roasters Banani
    {
      id: "biz-northend-banani",
      name: "North End Coffee Roasters Banani",
      banglaName: "নর্থ এন্ড কফি রোস্টার্স বনানী",
      slug: "north-end-coffee-roasters-banani",
      description: "Artisanal freshly roasted espresso, pastries, brownies, and cozy hangout atmosphere.",
      banglaDescription: "ফ্রেশ রোস্টেড স্পেশালিটি কফি, ব্রাউনি, পেস্ট্রি ও আড্ডার মনোরম পরিবেশ।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-banani",
      address: "Road 11, Block D, Banani, Dhaka-1213",
      banglaAddress: "রোড ১১, ব্লক ডি, বনানী, ঢাকা-১২১৩",
      latitude: 23.7928,
      longitude: 90.4045,
      phone: "+880 1777-717181",
      website: "https://northendcoffee.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7928,90.4045",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-11T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:35:00.000Z",
    },

    // 21-30: Chattogram Businesses
    // 21. Sanmar Ocean City GEC, Chattogram (Closed Sunday in CTG)
    {
      id: "biz-sanmar-ocean-city",
      name: "Sanmar Ocean City GEC",
      banglaName: "সানমার ওশান সিটি জিইসি",
      slug: "sanmar-ocean-city-gec-chattogram",
      description: "Chattogram's most popular shopping complex for clothing, jewellery, electronics, and food court.",
      banglaDescription: "চট্টগ্রামের জিইসি মোড়ে অবস্থিত জনপ্রিয় শপিং মল। পোশাক, গহনা ও বিশাল ফুড কোর্ট।",
      categoryId: "cat-mall",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-gec",
      address: "O.R. Nizam Road, GEC Circle, Chattogram-4000",
      banglaAddress: "ও.আর. নিজাম রোড, জিইসি মোড়, চট্টগ্রাম-৪০০০",
      latitude: 22.3585,
      longitude: 91.8225,
      phone: "+880 31-654321",
      googleMapsUrl: "https://maps.google.com/?q=22.3585,91.8225",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-12T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:40:00.000Z",
    },
    // 22. Mimi Super Market Nasirabad, Chattogram (Closed Sunday)
    {
      id: "biz-mimi-super-market",
      name: "Mimi Super Market",
      banglaName: "মিমি সুপার মার্কেট",
      slug: "mimi-super-market-chattogram",
      description: "One of the oldest premier fashion shopping complexes in Nasirabad, Chattogram.",
      banglaDescription: "নাসিরাবাদে অবস্থিত চট্টগ্রামের ঐতিহ্যবাহী ফ্যাশন ও শাড়ির শপিং মার্কেট।",
      categoryId: "cat-market",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-nasirabad",
      address: "Nasirabad, Bayezid Bostami Road, Chattogram",
      banglaAddress: "নাসিরাবাদ, বায়েজিদ বোস্তামী রোড, চট্টগ্রাম",
      latitude: 22.3650,
      longitude: 91.8202,
      phone: "+880 31-2550123",
      googleMapsUrl: "https://maps.google.com/?q=22.3650,91.8202",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-13T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:45:00.000Z",
    },
    // 23. Mezban Haile Aiyun Chawkbazar, Chattogram
    {
      id: "biz-mezban-haile-aiyun",
      name: "Mezban Haile Aiyun",
      banglaName: "মেজবান হাইলে আইয়ুন",
      slug: "mezban-haile-aiyun-chattogram",
      description: "Authentic traditional Chittagonian beef mezbani feast, nolar jhol, and chonar daal.",
      banglaDescription: "চট্টগ্রামের খাঁটি মেজবানি মাংস, নলার ঝোল ও চনার ডালের সেরা ঠিকানা।",
      categoryId: "cat-restaurant",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-chawkbazar-ctg",
      address: "Chawkbazar Main Road, Chattogram-4203",
      banglaAddress: "চকবাজার প্রধান সড়ক, চট্টগ্রাম-৪২০৩",
      latitude: 22.3580,
      longitude: 91.8410,
      phone: "+880 1819-112233",
      googleMapsUrl: "https://maps.google.com/?q=22.3580,91.8410",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-14T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:00:00.000Z",
    },
    // 24. Al-Madina Pharmacy Agrabad, CTG (24/7)
    {
      id: "biz-almadina-pharmacy-ctg",
      name: "Al-Madina Pharmacy Agrabad",
      banglaName: "আল-মদিনা ফার্মেসি আগ্রাবাদ",
      slug: "al-madina-pharmacy-agrabad-chattogram",
      description: "24-hour emergency medicine pharmacy in Agrabad commercial area.",
      banglaDescription: "আগ্রাবাদ বাণিজ্যিক এলাকায় ২৪ ঘণ্টা খোলা জরুরি ওষুধের ফার্মেসি।",
      categoryId: "cat-pharmacy",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-agrabad",
      address: "Badamtali More, Agrabad C/A, Chattogram",
      banglaAddress: "বাদামতলী মোড়, আগ্রাবাদ বা/এ, চট্টগ্রাম",
      latitude: 22.3255,
      longitude: 91.8122,
      phone: "+880 1818-456789",
      googleMapsUrl: "https://maps.google.com/?q=22.3255,91.8122",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-15T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:10:00.000Z",
    },
    // 25. Barcode Cafe GEC, Chattogram
    {
      id: "biz-barcode-cafe-ctg",
      name: "Barcode Cafe GEC",
      banglaName: "বারকোড ক্যাফে জিইসি",
      slug: "barcode-cafe-gec-chattogram",
      description: "Trendy cafe serving continental steaks, burgers, mocktails, and desserts.",
      banglaDescription: "জিইসি মোড়ের ট্রেন্ডি ক্যাফে। কন্টিনেন্টাল স্টেক, বার্গার ও মকটেল।",
      categoryId: "cat-restaurant",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-gec",
      address: "O.R. Nizam Road, GEC Circle, Chattogram",
      banglaAddress: "ও.আর. নিজাম রোড, জিইসি মোড়, চট্টগ্রাম",
      latitude: 22.3590,
      longitude: 91.8230,
      phone: "+880 1841-227263",
      googleMapsUrl: "https://maps.google.com/?q=22.3590,91.8230",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-16T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:55:00.000Z",
    },
    // 26. Islami Bank Agrabad Corporate Branch
    {
      id: "biz-ibbl-agrabad",
      name: "Islami Bank Bangladesh Agrabad Branch",
      banglaName: "ইসলামী ব্যাংক বাংলাদেশ আগ্রাবাদ শাখা",
      slug: "islami-bank-agrabad-branch",
      description: "Major corporate and foreign exchange branch in Chittagong port city.",
      banglaDescription: "আগ্রাবাদে অবস্থিত ইসলামী ব্যাংকের প্রধান বৈদেশিক বাণিজ্য ও কর্পোরেট শাখা।",
      categoryId: "cat-bank",
      divisionId: "div-chattogram",
      districtId: "dist-chattogram",
      areaId: "area-agrabad",
      address: "Agrabad Commercial Area, Chattogram",
      banglaAddress: "আগ্রাবাদ বাণিজ্যিক এলাকা, চট্টগ্রাম",
      latitude: 22.3270,
      longitude: 91.8115,
      phone: "+880 31-711122",
      website: "https://islamibankbd.com",
      googleMapsUrl: "https://maps.google.com/?q=22.3270,91.8115",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-17T10:00:00.000Z",
      updatedAt: "2026-10-11T11:00:00.000Z",
      lastVerifiedAt: "2026-10-11T15:00:00.000Z",
    },

    // 27-33: Sylhet Businesses
    // 27. Al Hamra Shopping City Zindabazar, Sylhet
    {
      id: "biz-al-hamra-sylhet",
      name: "Al Hamra Shopping City Zindabazar",
      banglaName: "আল হামরা শপিং সিটি জিন্দাবাজার",
      slug: "al-hamra-shopping-city-zindabazar-sylhet",
      description: "The premier modern multi-storey shopping mall in central Sylhet.",
      banglaDescription: "সিলেটের জিন্দাবাজারে অবস্থিত প্রধান আধুনিক বহুতল শপিং কমপ্লেক্স।",
      categoryId: "cat-mall",
      divisionId: "div-sylhet",
      districtId: "dist-sylhet",
      areaId: "area-zindabazar",
      address: "Zindabazar Main Road, Sylhet-3100",
      banglaAddress: "জিন্দাবাজার মেইন রোড, সিলেট-৩১০০",
      latitude: 24.8965,
      longitude: 91.8705,
      phone: "+880 821-719900",
      googleMapsUrl: "https://maps.google.com/?q=24.8965,91.8705",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-18T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:30:00.000Z",
    },
    // 28. Pansi Restaurant Zindabazar, Sylhet (24/7 Food!)
    {
      id: "biz-pansi-restaurant-sylhet",
      name: "Pansi Restaurant Zindabazar",
      banglaName: "পাঁচ ভাই ও পানসী রেস্টুরেন্ট জিন্দাবাজার",
      slug: "pansi-restaurant-zindabazar-sylhet",
      description: "Legendary 24/7 Sylheti restaurant renowned for 30+ types of traditional bhorta, beef shatkora, and duck curry.",
      banglaDescription: "সিলেটের সুপরিচিত ২৪ ঘণ্টা খোলা রেস্টুরেন্ট। ৩০ পদের ঐতিহ্যবাহী ভর্তা, হাঁসের মাংস ও সাতকড়া গরুর মাংস।",
      categoryId: "cat-restaurant",
      divisionId: "div-sylhet",
      districtId: "dist-sylhet",
      areaId: "area-zindabazar",
      address: "Zindabazar, Sylhet-3100",
      banglaAddress: "জিন্দাবাজার, সিলেট-৩১০০",
      latitude: 24.8950,
      longitude: 91.8710,
      phone: "+880 1712-998877",
      googleMapsUrl: "https://maps.google.com/?q=24.8950,91.8710",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-19T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:50:00.000Z",
    },
    // 29. Woondaal King Kebab Amberkhana, Sylhet
    {
      id: "biz-woondaal-kebab-sylhet",
      name: "Woondaal King Kebab Amberkhana",
      banglaName: "উনদাল কিং কাবাব আম্বারখানা",
      slug: "woondaal-king-kebab-amberkhana-sylhet",
      description: "Fine dining North Indian and Mughal barbecue kebab specialist in Sylhet.",
      banglaDescription: "আম্বারখানায় অবস্থিত সেরা মোগলাই বারবিকিউ, তন্দুরি ও কড়াই গোশত।",
      categoryId: "cat-restaurant",
      divisionId: "div-sylhet",
      districtId: "dist-sylhet",
      areaId: "area-amberkhana",
      address: "Airport Road, Amberkhana, Sylhet-3100",
      banglaAddress: "এয়ারপোর্ট রোড, আম্বারখানা, সিলেট-৩১০০",
      latitude: 24.9080,
      longitude: 91.8680,
      phone: "+880 821-728100",
      googleMapsUrl: "https://maps.google.com/?q=24.9080,91.8680",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-20T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:10:00.000Z",
    },
    // 30. Popular Medical Hall Zindabazar (24/7 Pharmacy)
    {
      id: "biz-popular-medical-hall-sylhet",
      name: "Popular Medical Hall Zindabazar",
      banglaName: "পপুলার মেডিকেল হল জিন্দাবাজার",
      slug: "popular-medical-hall-zindabazar-sylhet",
      description: "24-hour essential pharmacy and emergency medicine dispensary in Sylhet town.",
      banglaDescription: "সিলেট শহরের প্রাণকেন্দ্রে ২৪ ঘণ্টা খোলা ওষুধের বিশ্বস্ত ডিসপেনসারি।",
      categoryId: "cat-pharmacy",
      divisionId: "div-sylhet",
      districtId: "dist-sylhet",
      areaId: "area-zindabazar",
      address: "Chowhatta Road, Zindabazar, Sylhet",
      banglaAddress: "চৌহাট্টা রোড, জিন্দাবাজার, সিলেট",
      latitude: 24.8970,
      longitude: 91.8700,
      phone: "+880 1715-001122",
      googleMapsUrl: "https://maps.google.com/?q=24.8970,91.8700",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-21T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:15:00.000Z",
    },

    // 31-35: Rajshahi Businesses
    // 31. Rajshahi New Market Shaheb Bazar
    {
      id: "biz-rajshahi-new-market",
      name: "Rajshahi New Market",
      banglaName: "রাজশাহী নিউ মার্কেট",
      slug: "rajshahi-new-market-shaheb-bazar",
      description: "Central shopping hub of Rajshahi city for garments, silk items, electronic goods, and gifts.",
      banglaDescription: "রাজশাহী শহরের প্রধান বাণিজ্যিক মার্কেট। রাজশাহী সিল্ক শাড়ি, তৈরি পোশাক ও ইলেকট্রনিক্স।",
      categoryId: "cat-market",
      divisionId: "div-rajshahi",
      districtId: "dist-rajshahi",
      areaId: "area-shahebbazar",
      address: "Station Road, Shaheb Bazar, Rajshahi-6000",
      banglaAddress: "স্টেশন রোড, সাহেব বাজার, রাজশাহী-৬০০০",
      latitude: 24.3685,
      longitude: 88.6015,
      phone: "+880 721-772233",
      googleMapsUrl: "https://maps.google.com/?q=24.3685,88.6015",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-22T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:25:00.000Z",
    },
    // 32. Chili's Restaurant Shaheb Bazar, Rajshahi
    {
      id: "biz-chilis-rajshahi",
      name: "Chili's Restaurant Rajshahi",
      banglaName: "চিলিস রেস্টুরেন্ট রাজশাহী",
      slug: "chilis-restaurant-shaheb-bazar-rajshahi",
      description: "Popular multi-cuisine Chinese, Thai, and Indian restaurant in Shaheb Bazar.",
      banglaDescription: "সাহেব বাজারে অবস্থিত জনপ্রিয় চাইনিজ, থাই ও ইন্ডিয়ান ফ্যামিলি রেস্টুরেন্ট।",
      categoryId: "cat-restaurant",
      divisionId: "div-rajshahi",
      districtId: "dist-rajshahi",
      areaId: "area-shahebbazar",
      address: "Shaheb Bazar Zero Point, Rajshahi",
      banglaAddress: "সাহেব বাজার জিরো পয়েন্ট, রাজশাহী",
      latitude: 24.3640,
      longitude: 88.6030,
      phone: "+880 1711-889900",
      googleMapsUrl: "https://maps.google.com/?q=24.3640,88.6030",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-23T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:50:00.000Z",
    },
    // 33. Royal Pharmacy Shaheb Bazar, Rajshahi
    {
      id: "biz-royal-pharmacy-rajshahi",
      name: "Royal Pharmacy Shaheb Bazar",
      banglaName: "রয়্যাল ফার্মেসি সাহেব বাজার",
      slug: "royal-pharmacy-shaheb-bazar-rajshahi",
      description: "Reliable pharmacy in Zero Point with comprehensive inventory of medicines and baby care.",
      banglaDescription: "জিরো পয়েন্টের বড় ফার্মেসি। জীবনরক্ষাকারী ওষুধ ও শিশু যত্ন সামগ্রী।",
      categoryId: "cat-pharmacy",
      divisionId: "div-rajshahi",
      districtId: "dist-rajshahi",
      areaId: "area-shahebbazar",
      address: "Zero Point, Shaheb Bazar, Rajshahi",
      banglaAddress: "জিরো পয়েন্ট, সাহেব বাজার, রাজশাহী",
      latitude: 24.3635,
      longitude: 88.6025,
      phone: "+880 1720-334455",
      googleMapsUrl: "https://maps.google.com/?q=24.3635,88.6025",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-24T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:00:00.000Z",
    },

    // 34-38: Khulna Businesses
    // 34. Khulna New Market Shibbari
    {
      id: "biz-khulna-new-market",
      name: "Khulna New Market",
      banglaName: "খুলনা নিউ মার্কেট",
      slug: "khulna-new-market-shibbari",
      description: "The primary central market in Khulna city with a wide variety of shops.",
      banglaDescription: "খুলনা শহরের শিববাড়ি মোড়ের প্রধান শপিং কমপ্লেক্স। পোশাক, জুতো ও তৈজসপত্র।",
      categoryId: "cat-market",
      divisionId: "div-khulna",
      districtId: "dist-khulna",
      areaId: "area-shibbari",
      address: "KDA Avenue, Shibbari More, Khulna-9100",
      banglaAddress: "কেডিএ এভিনিউ, শিববাড়ি মোড়, খুলনা-৯১০০",
      latitude: 22.8220,
      longitude: 89.5535,
      phone: "+880 41-721200",
      googleMapsUrl: "https://maps.google.com/?q=22.8220,89.5535",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-25T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:30:00.000Z",
    },
    // 35. Safe Care Pharmacy Daulatpur, Khulna (24/7)
    {
      id: "biz-safecare-pharmacy-khulna",
      name: "Safe Care Pharmacy Daulatpur",
      banglaName: "সেফ কেয়ার ফার্মেসি দৌলতপুর",
      slug: "safe-care-pharmacy-daulatpur-khulna",
      description: "24-hour model pharmacy serving northern Khulna and industrial belt.",
      banglaDescription: "দৌলতপুর বাজার ও নর্থ খুলনার জন্য ২৪ ঘণ্টা খোলা মডেল ফার্মেসি।",
      categoryId: "cat-pharmacy",
      divisionId: "div-khulna",
      districtId: "dist-khulna",
      areaId: "area-daulatpur",
      address: "Daulatpur Bus Stand, Khulna-9202",
      banglaAddress: "দৌলতপুর বাস স্ট্যান্ড, খুলনা-৯২০২",
      latitude: 22.8850,
      longitude: 89.5310,
      phone: "+880 1714-556677",
      googleMapsUrl: "https://maps.google.com/?q=22.8850,89.5310",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-26T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:20:00.000Z",
    },

    // 36-40: Other Divisions (Barishal, Rangpur, Mymensingh)
    // 36. Bismillah Pharmacy Sadar Road Barishal (24/7)
    {
      id: "biz-bismillah-pharmacy-barishal",
      name: "Bismillah Pharmacy Sadar Road",
      banglaName: "বিসমিল্লাহ ফার্মেসি সদর রোড বরিশাল",
      slug: "bismillah-pharmacy-sadar-road-barishal",
      description: "Main 24/7 medicine supplier in central Barishal city.",
      banglaDescription: "বরিশাল সদর রোডে অবস্থিত সার্বক্ষণিক ২৪ ঘণ্টা খোলা নির্ভরযোগ্য ওষুধের দোকান।",
      categoryId: "cat-pharmacy",
      divisionId: "div-barishal",
      districtId: "dist-barishal",
      areaId: "area-sadar-barishal",
      address: "Sadar Road, Opposite BM School, Barishal-8200",
      banglaAddress: "সদর রোড, বিএম স্কুলের বিপরীতে, বরিশাল-৮২০০",
      latitude: 22.7010,
      longitude: 90.3705,
      phone: "+880 1711-447788",
      googleMapsUrl: "https://maps.google.com/?q=22.7010,90.3705",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-02-27T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:00:00.000Z",
    },
    // 37. Jahaj Company Shopping Complex Rangpur
    {
      id: "biz-jahajcompany-rangpur",
      name: "Jahaj Company Shopping Complex",
      banglaName: "জাহাজ কোম্পানি শপিং কমপ্লেক্স রংপুর",
      slug: "jahaj-company-shopping-complex-rangpur",
      description: "Central shopping mall in Rangpur city for branded clothing, electronics, and shoes.",
      banglaDescription: "রংপুর শহরের প্রাণকেন্দ্রে জাহাজ কোম্পানি মোড়ে অবস্থিত প্রধান শপিং কমপ্লেক্স।",
      categoryId: "cat-mall",
      divisionId: "div-rangpur",
      districtId: "dist-rangpur",
      areaId: "area-jahajcompany",
      address: "Jahaj Company More, Rangpur-5400",
      banglaAddress: "জাহাজ কোম্পানি মোড়, রংপুর-৫ ৪০০",
      latitude: 25.7485,
      longitude: 89.2435,
      phone: "+880 521-63100",
      googleMapsUrl: "https://maps.google.com/?q=25.7485,89.2435",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-02-28T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:30:00.000Z",
    },
    // 38. Ganginarpar Cloth Market Mymensingh
    {
      id: "biz-ganginarpar-mymensingh",
      name: "Ganginarpar Cloth Market",
      banglaName: "গাঙ্গিনারপাড় কাপড় মার্কেট ময়মনসিংহ",
      slug: "ganginarpar-cloth-market-mymensingh",
      description: "Largest traditional textile, sarees, and cloth market in Mymensingh.",
      banglaDescription: "ময়মনসিংহের ঐতিহ্যবাহী কাপড় ও শাড়ির প্রধান বাজার।",
      categoryId: "cat-market",
      divisionId: "div-mymensingh",
      districtId: "dist-mymensingh",
      areaId: "area-ganginarpar",
      address: "Ganginarpar, Mymensingh-2200",
      banglaAddress: "গাঙ্গিনারপাড়, ময়মনসিংহ-২২০০",
      latitude: 24.7570,
      longitude: 90.4075,
      phone: "+880 91-65200",
      googleMapsUrl: "https://maps.google.com/?q=24.7570,90.4075",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-01T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:30:00.000Z",
    },
    // 39. Gawsia Market New Market, Dhaka
    {
      id: "biz-gawsia-market-dhaka",
      name: "Gawsia Market",
      banglaName: "গাউছিয়া মার্কেট",
      slug: "gawsia-market-dhaka",
      description: "Famed shopping destination for ladies dresses, unstitched salwar kamiz, lace, and ornaments.",
      banglaDescription: "মহিলাদের পোশাক, থান কাপড়, লেস ও অলংকারের জন্য ঢাকার সবচেয়ে জনপ্রিয় মার্কেট।",
      categoryId: "cat-market",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-newmarket",
      address: "Mirpur Road, Near New Market, Dhaka-1205",
      banglaAddress: "মিরপুর রোড, নিউ মার্কেটের কাছে, ঢাকা-১২০৫",
      latitude: 23.7340,
      longitude: 90.3840,
      phone: "+880 2-9667788",
      googleMapsUrl: "https://maps.google.com/?q=23.7340,90.3840",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-02T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:40:00.000Z",
    },
    // 40. Takeout Dhanmondi
    {
      id: "biz-takeout-dhanmondi",
      name: "Takeout Dhanmondi",
      banglaName: "টেকআউট ধানমন্ডি",
      slug: "takeout-dhanmondi",
      description: "Pioneer gourmet burger joint famous for juicy beef and chicken patties.",
      banglaDescription: "ঢাকার ট্রেন্ডি বার্গার শপ। স্পেশাল বিফ ও চিকেন চিজি বার্গারের জন্য জনপ্রিয়।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 73, Road 11/A, Dhanmondi, Dhaka",
      banglaAddress: "বাড়ি ৭৩, রোড ১১/এ, ধানমন্ডি, ঢাকা",
      latitude: 23.7485,
      longitude: 90.3735,
      phone: "+880 1709-998877",
      googleMapsUrl: "https://maps.google.com/?q=23.7485,90.3735",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-03T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:20:00.000Z",
    },
    // 41. Meena Bazar Dhanmondi 27
    {
      id: "biz-meenabazar-dhanmondi",
      name: "Meena Bazar Dhanmondi 27",
      banglaName: "মীনা বাজার ধানমন্ডি ২৭",
      slug: "meena-bazar-dhanmondi-27",
      description: "Full service supermarket offering fresh organic produce, bakery, and imported goods.",
      banglaDescription: "অর্গানিক শাকসবজি, বেকারি পণ্য ও বিশ্বস্ত গ্রোসারির সুপার মার্কেট।",
      categoryId: "cat-grocery",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Road 27 (Old), Dhanmondi, Dhaka-1209",
      banglaAddress: "রোড ২৭ (পুরাতন), ধানমন্ডি, ঢাকা-১২০৯",
      latitude: 23.7540,
      longitude: 90.3750,
      phone: "+880 2-9134567",
      website: "https://meenabazar.com.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7540,90.3750",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-04T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:10:00.000Z",
    },
    // 42. BRAC Bank Dhanmondi Branch
    {
      id: "biz-bracbank-dhanmondi",
      name: "BRAC Bank Dhanmondi Branch",
      banglaName: "ব্র্যাক ব্যাংক ধানমন্ডি শাখা",
      slug: "brac-bank-dhanmondi-branch",
      description: "Retail banking, SME banking, and locker services.",
      banglaDescription: "ধানমন্ডি ২৭ নম্বরে ব্র্যাক ব্যাংকের আধুনিক ব্যাংকিং শাখা।",
      categoryId: "cat-bank",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 1, Road 27, Dhanmondi, Dhaka",
      banglaAddress: "বাড়ি ১, রোড ২৭, ধানমন্ডি, ঢাকা",
      latitude: 23.7538,
      longitude: 90.3760,
      phone: "+880 2-8119988",
      website: "https://bracbank.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7538,90.3760",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-05T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T16:00:00.000Z",
    },
    // 43. Ibn Sina Diagnostic Center Dhanmondi
    {
      id: "biz-ibnsina-dhanmondi",
      name: "Ibn Sina Diagnostic Center Dhanmondi",
      banglaName: "ইবনে সিনা ডায়াগনস্টিক সেন্টার ধানমন্ডি",
      slug: "ibn-sina-diagnostic-center-dhanmondi",
      description: "Comprehensive medical diagnostic laboratory, MRI, CT scan, and specialist doctors.",
      banglaDescription: "এমআরআই, সিটি স্ক্যান, রক্ত পরীক্ষা ও প্রখ্যাত ডাক্তারদের কনসালটেশন সেন্টার।",
      categoryId: "cat-clinic",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 48, Road 9/A, Dhanmondi, Dhaka",
      banglaAddress: "বাড়ি ৪৮, রোড ৯/এ, ধানমন্ডি, ঢাকা",
      latitude: 23.7495,
      longitude: 90.3765,
      phone: "+880 2-9126625",
      website: "https://ibnsinatrust.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7495,90.3765",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-06T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:30:00.000Z",
    },
    // 44. Rahimafrooz Quick Service Panthapath
    {
      id: "biz-rahimafrooz-panthapath",
      name: "Rahimafrooz Quick Service Panthapath",
      banglaName: "রহিমআফরোজ কুইক সার্ভিস পান্থপথ",
      slug: "rahimafrooz-quick-service-panthapath",
      description: "Lucas and Volta automotive batteries, tyre changing, and wheel alignment center.",
      banglaDescription: "গাড়ির লুকাস ও ভোল্টা ব্যাটারি, টায়ার ফিটিং ও হুইল অ্যালাইনমেন্ট সেন্টার।",
      categoryId: "cat-service",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Bir Uttam CR Dutta Road, Panthapath, Dhaka",
      banglaAddress: "বীর উত্তম সি আর দত্ত রোড, পান্থপথ, ঢাকা",
      latitude: 23.7490,
      longitude: 90.3920,
      phone: "+880 2-9671122",
      googleMapsUrl: "https://maps.google.com/?q=23.7490,90.3920",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-07T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:40:00.000Z",
    },
    // 45. Al-Haramain Perfumes Banani
    {
      id: "biz-alharamain-banani",
      name: "Al-Haramain Perfumes Banani",
      banglaName: "আল-হারামাইন পারফিউমস বনানী",
      slug: "al-haramain-perfumes-banani",
      description: "Luxury oriental oud, attar, french perfumes, and fragrance sprays.",
      banglaDescription: "আন্তর্জাতিক মানের সুগন্ধি, খাঁটি আতর, উদ ও ফ্রেগ্রেন্সের সমাহার।",
      categoryId: "cat-store",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-banani",
      address: "Road 11, Block F, Banani, Dhaka-1213",
      banglaAddress: "রোড ১১, ব্লক এফ, বনানী, ঢাকা-১২১৩",
      latitude: 23.7940,
      longitude: 90.4050,
      phone: "+880 1711-552233",
      website: "https://alharamainperfumes.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7940,90.4050",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-08T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:50:00.000Z",
    },
    // 46. Farzana Shakil's Makeover Salon Dhanmondi
    {
      id: "biz-farzanashakil-dhanmondi",
      name: "Farzana Shakil's Makeover Salon",
      banglaName: "ফারজানা শাকিল'স মেকওভার সেলুন",
      slug: "farzana-shakils-makeover-salon-dhanmondi",
      description: "Iconic bridal makeup, skin treatment, and hair care parlor in Dhanmondi.",
      banglaDescription: "ধানমন্ডি ২৭ নম্বরে অবস্থিত শীর্ষ ব্রাইডাল মেকওভার ও বিউটি সেলুন।",
      categoryId: "cat-salon",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 3/A, Road 28 (Old), Dhanmondi, Dhaka",
      banglaAddress: "বাড়ি ৩/এ, রোড ২৮ (পুরাতন), ধানমন্ডি, ঢাকা",
      latitude: 23.7555,
      longitude: 90.3745,
      phone: "+880 2-9133344",
      googleMapsUrl: "https://maps.google.com/?q=23.7555,90.3745",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-09T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:15:00.000Z",
    },
    // 47. Rapa Plaza Dhanmondi (Closed Tuesday)
    {
      id: "biz-rapa-plaza-dhanmondi",
      name: "Rapa Plaza Dhanmondi",
      banglaName: "রাপা প্লাজা ধানমন্ডি",
      slug: "rapa-plaza-dhanmondi",
      description: "Bustling fashion mall known for women party dresses, shoes, and gold ornaments.",
      banglaDescription: "ধানমন্ডি ২৭ নম্বরের জনপ্রিয় শপিং মল। পার্টি ড্রেস, জুতো ও জুয়েলারি।",
      categoryId: "cat-mall",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Road 27 (Old), Mirpur Road Crossing, Dhanmondi, Dhaka",
      banglaAddress: "রোড ২৭ (পুরাতন), মিরপুর রোড সংযোগ, ধানমন্ডি, ঢাকা",
      latitude: 23.7535,
      longitude: 90.3775,
      phone: "+880 2-8121100",
      googleMapsUrl: "https://maps.google.com/?q=23.7535,90.3775",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-10T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:40:00.000Z",
    },
    // 48. Dhaka Medical Emergency Pharmacy (24/7)
    {
      id: "biz-dmc-pharmacy",
      name: "Dhaka Medical College Emergency Pharmacy",
      banglaName: "ঢাকা মেডিকেল জরুরি ফার্মেসি",
      slug: "dhaka-medical-emergency-pharmacy",
      description: "Round the clock emergency life-saving medicine supply across from DMCH.",
      banglaDescription: "ঢাকা মেডিকেল কলেজ হাসপাতালের সামনে অবস্থিত ২৪ ঘণ্টা জরুরি ওষুধের দোকান।",
      categoryId: "cat-pharmacy",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Secretariat Road, Opposite DMCH Gate 2, Dhaka-1000",
      banglaAddress: "সচিবালয় রোড, ঢামেক ২ নম্বর গেটের বিপরীতে, ঢাকা-১০০০",
      latitude: 23.7258,
      longitude: 90.3980,
      phone: "+880 1711-002244",
      googleMapsUrl: "https://maps.google.com/?q=23.7258,90.3980",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-11T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:55:00.000Z",
    },
    // 49. Kacchi Bhai Mirpur
    {
      id: "biz-kacchi-bhai-mirpur",
      name: "Kacchi Bhai Mirpur 10",
      banglaName: "কাচ্চি ভাই মিরপুর ১০",
      slug: "kacchi-bhai-mirpur-10",
      description: "Traditional basmati kacchi biryani, chicken roast, and shahi borhani.",
      banglaDescription: "মিরপুর ১০ এর জনপ্রিয় বাসমতী কাচ্চি বিরিয়ানি ও বোরহানি।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-mirpur",
      address: "Plot 1, Block A, Mirpur 10 Roundabout, Dhaka-1216",
      banglaAddress: "প্লট ১, ব্লক এ, মিরপুর ১০ গোলচত্বর, ঢাকা-১২১৬",
      latitude: 23.8065,
      longitude: 90.3680,
      phone: "+880 1712-887766",
      googleMapsUrl: "https://maps.google.com/?q=23.8065,90.3680",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-12T10:00:00.000Z",
      updatedAt: "2026-10-11T17:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:15:00.000Z",
    },
    // 50. Gloria Jean's Coffees Gulshan 2
    {
      id: "biz-gloriajeans-gulshan",
      name: "Gloria Jean's Coffees Gulshan 2",
      banglaName: "গ্লোরিয়া জিন'স কফি গুলশান ২",
      slug: "gloria-jeans-coffees-gulshan-2",
      description: "International coffeehouse chain serving hot espressos, chillers, and breakfast sandwiches.",
      banglaDescription: "গুলশান ২ চত্বরে অবস্থিত আন্তর্জাতিক কফি শপ চেইন। প্রিমিয়াম কফি ও খাবার।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "House 35, Road 46, Gulshan 2, Dhaka-1212",
      banglaAddress: "বাড়ি ৩৫, রোড ৪৬, গুলশান ২, ঢাকা-১২১২",
      latitude: 23.7960,
      longitude: 90.4140,
      phone: "+880 2-9856789",
      website: "https://gloriajeanscoffees.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7960,90.4140",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-13T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:20:00.000Z",
    },
    // 51. Agora Uttara Sector 3
    {
      id: "biz-agora-uttara",
      name: "Agora Superstore Uttara",
      banglaName: "এগোরা সুপারস্টোর উত্তরা",
      slug: "agora-superstore-uttara-sector-3",
      description: "Spacious supermarket with groceries, fresh bakery, toiletries, and housewares.",
      banglaDescription: "উত্তরা ৩ নম্বর সেক্টরে অবস্থিত বিস্তৃত গ্রোসারি ও সুপার মার্কেট।",
      categoryId: "cat-grocery",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-uttara",
      address: "House 1, Rabindra Sarani, Sector 3, Uttara, Dhaka-1230",
      banglaAddress: "বাড়ি ১, রবীন্দ্র সরণি, সেক্টর ৩, উত্তরা, ঢাকা-১২৩০",
      latitude: 23.8640,
      longitude: 90.3970,
      phone: "+880 2-8954433",
      googleMapsUrl: "https://maps.google.com/?q=23.8640,90.3970",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-14T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:40:00.000Z",
    },
    // 52. Tiger Garden International Restaurant Khulna
    {
      id: "biz-tiger-garden-khulna",
      name: "Tiger Garden Restaurant Khulna",
      banglaName: "টাইগার গার্ডেন রেস্টুরেন্ট খুলনা",
      slug: "tiger-garden-restaurant-khulna",
      description: "Upscale buffet and a-la-carte dining in Shibbari, Khulna.",
      banglaDescription: "খুলনার শিববাড়িতে অবস্থিত প্রিমিয়াম বুফে ও ক্যাফে রেস্টুরেন্ট।",
      categoryId: "cat-restaurant",
      divisionId: "div-khulna",
      districtId: "dist-khulna",
      areaId: "area-shibbari",
      address: "KDA Avenue, Shibbari, Khulna",
      banglaAddress: "কেডিএ এভিনিউ, শিববাড়ি, খুলনা",
      latitude: 22.8235,
      longitude: 89.5540,
      phone: "+880 41-731210",
      googleMapsUrl: "https://maps.google.com/?q=22.8235,89.5540",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-15T10:00:00.000Z",
      updatedAt: "2026-10-11T15:00:00.000Z",
      lastVerifiedAt: "2026-10-11T19:00:00.000Z",
    },

    // --- HOSPITALS & EMERGENCY MEDICAL CARE ---
    // 53. Dhaka Medical College Hospital (DMCH)
    {
      id: "biz-dmch-hospital",
      name: "Dhaka Medical College Hospital (DMCH)",
      banglaName: "ঢাকা মেডিকেল কলেজ হাসপাতাল (ঢামেক)",
      slug: "dhaka-medical-college-hospital",
      description: "The largest tertiary public referral hospital in Bangladesh with round-the-clock emergency, trauma, and burn care.",
      banglaDescription: "বাংলাদেশের বৃহত্তম সরকারি টারশিয়ারি হাসপাতাল। জরুরি বিভাগ, বার্ন ইউনিট ও আইসিইউ ২৪ ঘণ্টা খোলা।",
      categoryId: "cat-hospital",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Secretariat Road, Ramna, Dhaka-1000",
      banglaAddress: "সচিবালয় রোড, রমনা, ঢাকা-১০০০",
      latitude: 23.7255,
      longitude: 90.3975,
      phone: "+880 2-55165088",
      website: "https://dmc.gov.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7255,90.3975",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-16T10:00:00.000Z",
      updatedAt: "2026-10-11T16:00:00.000Z",
      lastVerifiedAt: "2026-10-11T20:30:00.000Z",
    },
    // 54. Square Hospital Panthapath
    {
      id: "biz-square-hospital",
      name: "Square Hospital",
      banglaName: "স্কয়ার হাসপাতাল পান্থপথ",
      slug: "square-hospital-dhaka",
      description: "Leading private multi-specialty hospital with 24/7 cardiac emergency, stroke center, and ambulance service.",
      banglaDescription: "আধুনিক মাল্টি-স্পেশালিটি হাসপাতাল। ২৪ ঘণ্টা জরুরি বিভাগ, কার্ডিয়াক কেয়ার ও অ্যাম্বুলেন্স সেবা।",
      categoryId: "cat-hospital",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, West Panthapath, Dhaka-1205",
      banglaAddress: "১৮/এফ বীর উত্তম কাজী নুরুজ্জামান সড়ক, পশ্চিম পান্থপথ, ঢাকা-১২০৫",
      latitude: 23.7530,
      longitude: 90.3860,
      phone: "+880 9610-010616",
      website: "https://squarehospital.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7530,90.3860",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-17T10:00:00.000Z",
      updatedAt: "2026-10-11T18:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },
    // 55. Evercare Hospital Bashundhara
    {
      id: "biz-evercare-hospital",
      name: "Evercare Hospital Dhaka",
      banglaName: "এভারকেয়ার হাসপাতাল ঢাকা",
      slug: "evercare-hospital-dhaka",
      description: "JCI accredited tertiary care hospital with 24-hour trauma center and comprehensive inpatient facilities.",
      banglaDescription: "আন্তর্জাতিক জেসিআই স্বীকৃত টারশিয়ারি হাসপাতাল। সার্বক্ষণিক জরুরি চিকিৎসা ও ট্রমা সেন্টার।",
      categoryId: "cat-hospital",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-bashundhara",
      address: "Plot 81, Block E, Bashundhara R/A, Dhaka-1229",
      banglaAddress: "প্লট ৮১, ব্লক ই, বসুন্ধরা আ/এ, ঢাকা-১২২৯",
      latitude: 23.8115,
      longitude: 90.4320,
      phone: "+880 9666-710678",
      website: "https://evercarebd.com",
      googleMapsUrl: "https://maps.google.com/?q=23.8115,90.4320",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-18T10:00:00.000Z",
      updatedAt: "2026-10-11T19:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:15:00.000Z",
    },

    // --- EMERGENCY SERVICES: POLICE STATIONS & THANA ---
    // 56. Dhanmondi Thana (24/7)
    {
      id: "biz-dhanmondi-thana",
      name: "Dhanmondi Police Station (Thana)",
      banglaName: "ধানমন্ডি মডেল থানা",
      slug: "dhanmondi-police-station-thana",
      description: "Dhaka Metropolitan Police station offering 24/7 law enforcement, emergency GD registration, and safety assistance.",
      banglaDescription: "ডিএমপি ধানমন্ডি মডেল থানা। সার্বক্ষণিক ২৪ ঘণ্টা আইন-শৃঙ্খলা রক্ষা, জিডি ও জরুরি পুলিশি সেবা।",
      categoryId: "cat-police",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Road 8/A, Dhanmondi, Dhaka-1209",
      banglaAddress: "রোড ৮/এ, ধানমন্ডি, ঢাকা-১২০৯",
      latitude: 23.7460,
      longitude: 90.3750,
      phone: "+880 1713-373126",
      website: "https://dmp.gov.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7460,90.3750",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-19T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },
    // 57. Ramna Model Thana (24/7)
    {
      id: "biz-ramna-thana",
      name: "Ramna Model Police Station",
      banglaName: "রমনা মডেল থানা",
      slug: "ramna-model-police-station",
      description: "24-hour central DMP police station covering Ramna, Shahbagh, and Kakrail.",
      banglaDescription: "রমনা, শাহবাগ ও কাকরাইল এলাকার কেন্দ্রীয় ২৪ ঘণ্টা খোলা মডেল থানা। হেল্পলাইন ৯৯৯।",
      categoryId: "cat-police",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Pioneer Road, Kakrail / Segunbagicha, Dhaka",
      banglaAddress: "পায়োনিয়ার রোড, কাকরাইল / সেগুনবাগিচা, ঢাকা",
      latitude: 23.7380,
      longitude: 90.4060,
      phone: "+880 1713-373125",
      website: "https://dmp.gov.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7380,90.4060",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-20T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },
    // 58. Gulshan Police Station (24/7)
    {
      id: "biz-gulshan-thana",
      name: "Gulshan Police Station",
      banglaName: "গুলশান থানা",
      slug: "gulshan-police-station",
      description: "24-hour DMP police station serving Gulshan, diplomatic zone, and surrounding avenues.",
      banglaDescription: "গুলশান ও ডিপ্লোম্যাটিক জোনের সার্বক্ষণিক ২৪ ঘণ্টা পুলিশি সেবা। জরুরি কল ৯৯৯।",
      categoryId: "cat-police",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Road 109, Gulshan 2, Dhaka-1212",
      banglaAddress: "রোড ১০৯, গুলশান ২, ঢাকা-১২১২",
      latitude: 23.7925,
      longitude: 90.4170,
      phone: "+880 1713-373128",
      googleMapsUrl: "https://maps.google.com/?q=23.7925,90.4170",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-21T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },

    // --- FIRE SERVICE & RESCUE STATIONS ---
    // 59. Fire Service Headquarters Siddique Bazar (24/7)
    {
      id: "biz-fire-service-hq",
      name: "Fire Service & Civil Defence Headquarters",
      banglaName: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স সদরদপ্তর",
      slug: "fire-service-civil-defence-headquarters",
      description: "National fire fighting and disaster emergency rescue headquarters. 24/7 central emergency control room.",
      banglaDescription: "জাতীয় দুর্যোগ ও অগ্নিনির্বাপণ কেন্দ্রীয় নিয়ন্ত্রণ কক্ষ। সার্বক্ষণিক ২৪ ঘণ্টা ইমার্জেন্সি রেসকিউ। হটলাইন ১০২ ও ৯৯৯।",
      categoryId: "cat-fire",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Kazi Alauddin Road, Siddique Bazar, Dhaka-1000",
      banglaAddress: "কাজী আলাউদ্দিন রোড, সিদ্দিক বাজার, ঢাকা-১০০০",
      latitude: 23.7225,
      longitude: 90.4080,
      phone: "+880 2-223355555",
      website: "https://fireservice.gov.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7225,90.4080",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-22T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },
    // 60. Dhanmondi Fire Station (24/7)
    {
      id: "biz-dhanmondi-fire-station",
      name: "Dhanmondi Fire Station",
      banglaName: "ধানমন্ডি ফায়ার স্টেশন",
      slug: "dhanmondi-fire-station",
      description: "24/7 emergency fire response and rescue station covering Dhanmondi, Mohammadpur, and Lalmatia.",
      banglaDescription: "ধানমন্ডি ও সংলগ্ন এলাকার জন্য সার্বক্ষণিক ২৪ ঘণ্টা প্রস্তুত অগ্নিনির্বাপণ ও উদ্ধার স্টেশন।",
      categoryId: "cat-fire",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Satmasjid Road, Dhanmondi, Dhaka",
      banglaAddress: "সাতমসজিদ রোড, ধানমন্ডি, ঢাকা",
      latitude: 23.7510,
      longitude: 90.3710,
      phone: "+880 2-9111111",
      googleMapsUrl: "https://maps.google.com/?q=23.7510,90.3710",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-23T10:00:00.000Z",
      updatedAt: "2026-10-11T12:00:00.000Z",
      lastVerifiedAt: "2026-10-11T21:00:00.000Z",
    },

    // --- UNIVERSITIES ---
    // 61. University of Dhaka (DU - Admin Building)
    {
      id: "biz-dhaka-university",
      name: "University of Dhaka (Administrative Building)",
      banglaName: "ঢাকা বিশ্ববিদ্যালয় (প্রশাসনিক ভবন)",
      slug: "university-of-dhaka-administrative-building",
      description: "Central administrative building of the historic University of Dhaka for registrations, certificates, and student affairs.",
      banglaDescription: "ঢাকা বিশ্ববিদ্যালয়ের প্রধান প্রশাসনিক ভবন (রেজিস্ট্রার ভবন)। সনদপত্র ও ভর্তি কার্যক্রম।",
      categoryId: "cat-university",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Nilkhet Road, Dhaka University Campus, Dhaka-1000",
      banglaAddress: "নীলক্ষেত রোড, ঢাকা বিশ্ববিদ্যালয় ক্যাম্পাস, ঢাকা-১০০০",
      latitude: 23.7330,
      longitude: 90.3920,
      phone: "+880 2-9661900",
      website: "https://du.ac.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7330,90.3920",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-24T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T17:00:00.000Z",
    },
    // 62. BUET
    {
      id: "biz-buet",
      name: "BUET (Registrar Office & Campus)",
      banglaName: "বুয়েট (রেজিস্ট্রার ভবন ও ক্যাম্পাস)",
      slug: "buet-registrar-office-campus",
      description: "Premier engineering and technology university of Bangladesh. Official administrative building and student desk.",
      banglaDescription: "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়ের প্রশাসনিক ও একাডেমিক অফিস। রবিবার থেকে বৃহস্পতিবার খোলা।",
      categoryId: "cat-university",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Palashi, Dhaka-1000",
      banglaAddress: "পলাশী, ঢাকা-১০০০",
      latitude: 23.7265,
      longitude: 90.3925,
      phone: "+880 2-55165750",
      website: "https://buet.ac.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7265,90.3925",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-25T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T17:00:00.000Z",
    },
    // 63. BRAC University
    {
      id: "biz-brac-university",
      name: "BRAC University New Campus",
      banglaName: "ব্র্যাক ইউনিভার্সিটি মেরুল বাড্ডা ক্যাম্পাস",
      slug: "brac-university-merul-badda",
      description: "State-of-the-art eco-friendly private university campus, admission counter, and student services.",
      banglaDescription: "মেরুল বাড্ডায় অবস্থিত পরিবেশবান্ধব আধুনিক ক্যাম্পাস, অ্যাডমিশন ও স্টুডেন্ট সার্ভিস।",
      categoryId: "cat-university",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Kha-224 Progoti Shoroni, Merul Badda, Dhaka-1212",
      banglaAddress: "খ-২২৪ প্রগতি সরণি, মেরুল বাড্ডা, ঢাকা-১২১২",
      latitude: 23.7745,
      longitude: 90.4255,
      phone: "+880 2-222264051",
      website: "https://bracu.ac.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7745,90.4255",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-26T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T18:00:00.000Z",
    },

    // --- COLLEGES & SCHOOLS ---
    // 64. Notre Dame College
    {
      id: "biz-notre-dame-college",
      name: "Notre Dame College Dhaka",
      banglaName: "নটর ডেম কলেজ ঢাকা",
      slug: "notre-dame-college-dhaka",
      description: "Prestigious higher secondary educational institution in Arambagh, Motijheel.",
      banglaDescription: "মতিঝিল আরামবাগে অবস্থিত ঐতিহ্যবাহী উচ্চ মাধ্যমিক শিক্ষাপ্রতিষ্ঠান। রবিবার–বৃহস্পতিবার ক্লাস ও অফিস।",
      categoryId: "cat-school",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-motijheel",
      address: "Toyenbee Circular Road, Arambagh, Motijheel, Dhaka-1000",
      banglaAddress: "টয়েনবি সার্কুলার রোড, আরামবাগ, মতিঝিল, ঢাকা-১০০০",
      latitude: 23.7315,
      longitude: 90.4205,
      phone: "+880 2-41070714",
      website: "https://notredamecollege.ac.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7315,90.4205",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-27T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T17:00:00.000Z",
    },
    // 65. Dhaka College
    {
      id: "biz-dhaka-college",
      name: "Dhaka College",
      banglaName: "ঢাকা কলেজ",
      slug: "dhaka-college-mirpur-road",
      description: "Historic college opposite New Market offering higher secondary, undergraduate, and postgraduate programs.",
      banglaDescription: "মিরপুর রোডে নিউ মার্কেটের বিপরীতে অবস্থিত প্রাচীন ও স্বনামধন্য সরকারি কলেজ।",
      categoryId: "cat-school",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-newmarket",
      address: "Mirpur Road, Opposite New Market, Dhaka-1205",
      banglaAddress: "মিরপুর রোড, নিউ মার্কেটের বিপরীতে, ঢাকা-১২০৫",
      latitude: 23.7355,
      longitude: 90.3850,
      phone: "+880 2-9669641",
      googleMapsUrl: "https://maps.google.com/?q=23.7355,90.3850",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-28T10:00:00.000Z",
      updatedAt: "2026-10-11T14:00:00.000Z",
      lastVerifiedAt: "2026-10-11T17:00:00.000Z",
    },

    // --- CORPORATE OFFICES & MULTINATIONALS ---
    // 66. Grameenphone Head Office (GP House)
    {
      id: "biz-gphouse",
      name: "Grameenphone Head Office (GP House)",
      banglaName: "গ্রামীণফোন হেড অফিস (জিপি হাউজ)",
      slug: "grameenphone-head-office-gphouse",
      description: "State-of-the-art corporate headquarters of Grameenphone, offering customer touchpoint, carrier relations, and corporate administration.",
      banglaDescription: "গ্রামীণফোনের প্রধান কার্যালয়। করপোরেট প্রশাসন, ইনোভেশন সেন্টার ও সেন্ট্রাল কাস্টমার লাউঞ্জ।",
      categoryId: "cat-corporate",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "GPHouse, Bashundhara R/A, Baridhara, Dhaka-1229",
      banglaAddress: "জিপি হাউজ, বসুন্ধরা আ/এ, বারিধারা, ঢাকা-১২২৯",
      latitude: 23.8180,
      longitude: 90.4285,
      phone: "+880 2-9882424",
      website: "https://grameenphone.com",
      googleMapsUrl: "https://maps.google.com/?q=23.8180,90.4285",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-29T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T16:00:00.000Z",
    },
    // 67. bKash Limited Head Office
    {
      id: "biz-bkash-hq",
      name: "bKash Limited Head Office",
      banglaName: "বিকাশ লিমিটেড প্রধান কার্যালয়",
      slug: "bkash-limited-head-office",
      description: "Central corporate office of bKash, leading mobile financial service in Bangladesh.",
      banglaDescription: "বিকাশ লিমিটেডের প্রধান কার্যালয়। এমএফএস প্রশাসন, করপোরেট মার্চেন্ট সার্ভিস ও হেডকোয়ার্টার।",
      categoryId: "cat-corporate",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Shadhinata Bhaban, 8 Bir Shreshtha Shaheed Jahangir Gate, Dhaka-1206",
      banglaAddress: "স্বাধীনতা ভবন, ৮ বীরশ্রেষ্ঠ শহীদ জাহাঙ্গীর গেট, ঢাকা-১২০৬",
      latitude: 23.7745,
      longitude: 90.3920,
      phone: "+880 2-55060000",
      website: "https://bkash.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7745,90.3920",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-29T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T16:00:00.000Z",
    },
    // 68. Pathao HQ
    {
      id: "biz-pathao-hq",
      name: "Pathao Headquarters",
      banglaName: "পাঠাও হেডকোয়ার্টার",
      slug: "pathao-headquarters",
      description: "Leading tech and ride-sharing corporate office in Dhaka, driving food delivery and logistics.",
      banglaDescription: "রাইড-শেয়ারিং ও প্রযুক্তি কোম্পানি পাঠাও-এর করপোরেট প্রধান কার্যালয়।",
      categoryId: "cat-corporate",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Bay's 23, Gulshan Avenue, Gulshan-1, Dhaka-1212",
      banglaAddress: "বে'জ ২৩, গুলশান এভিনিউ, গুলশান-১, ঢাকা-১২১২",
      latitude: 23.7780,
      longitude: 90.4170,
      phone: "+880 9678-100800",
      website: "https://pathao.com",
      googleMapsUrl: "https://maps.google.com/?q=23.7780,90.4170",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-29T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T16:00:00.000Z",
    },
    // 69. Walton Corporate Office
    {
      id: "biz-walton-corp",
      name: "Walton Corporate Office",
      banglaName: "ওয়ালটন কর্পোরেট অফিস",
      slug: "walton-corporate-office",
      description: "Corporate headquarters of Walton Hi-Tech Industries PLC, Bangladesh's leading electronics brand.",
      banglaDescription: "ওয়ালটন হাই-টেক ইন্ডাস্ট্রিজ পিএলসি-এর কর্পোরেট প্রধান কার্যালয়।",
      categoryId: "cat-corporate",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "Plot 1088, Block I, Sabrina Sobhan Road, Bashundhara R/A, Dhaka-1229",
      banglaAddress: "প্লট ১০৮৮, ব্লক আই, বসুন্ধরা আ/এ, ঢাকা-১২২৯",
      latitude: 23.8210,
      longitude: 90.4250,
      phone: "+880 9612-316267",
      website: "https://waltonbd.com",
      googleMapsUrl: "https://maps.google.com/?q=23.8210,90.4250",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-29T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T16:00:00.000Z",
    },
    // 70. Unilever Bangladesh Corporate Office
    {
      id: "biz-unilever-bd",
      name: "Unilever Bangladesh Corporate Office",
      banglaName: "ইউনিলিভার বাংলাদেশ কর্পোরেট অফিস",
      slug: "unilever-bangladesh-corporate-office",
      description: "Corporate headquarters of fast-moving consumer goods giant Unilever in Bangladesh.",
      banglaDescription: "ইউনিলিভার বাংলাদেশ-এর করপোরেট প্রধান দপ্তর। কনজিউমার গুডস ও কর্পোরেট অপারেশন।",
      categoryId: "cat-corporate",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-gulshan",
      address: "ZN Tower, Plot 2, Road 8, Gulshan-1, Dhaka-1212",
      banglaAddress: "জেডএন টাওয়ার, প্লট ২, রোড ৮, গুলশান-১, ঢাকা-১২১২",
      latitude: 23.7770,
      longitude: 90.4160,
      phone: "+880 2-9888452",
      website: "https://unilever.com.bd",
      googleMapsUrl: "https://maps.google.com/?q=23.7770,90.4160",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-29T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T16:00:00.000Z",
    },

    // --- POPULAR PLACES & HANGOUT SPOTS ---
    // 71. Hatirjheel Lake & Promenade
    {
      id: "biz-hatirjheel",
      name: "Hatirjheel Promenade & Lake",
      banglaName: "হাতিরঝিল লেক ও ওয়াকওয়ে",
      slug: "hatirjheel-promenade-and-lake",
      description: "Scenic waterfront recreation area in central Dhaka with lakefront walkway, amphitheater, and water taxi service.",
      banglaDescription: "ঢাকার কেন্দ্রস্থলে মনোরম লেক, হাঁটার পথ, মুক্তমঞ্চ ও ওয়াটার ট্যাক্সি পরিষেবা। সকাল-সন্ধ্যা মানুষের আড্ডা ও দর্শনীয় স্থান।",
      categoryId: "cat-place",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-panthapath",
      address: "Hatirjheel Circular Road, Tejgaon/Rampura, Dhaka",
      banglaAddress: "হাতিরঝিল সার্কুলার রোড, তেজগাঁও/রামপুরা, ঢাকা",
      latitude: 23.7650,
      longitude: 90.4050,
      googleMapsUrl: "https://maps.google.com/?q=23.7650,90.4050",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-30T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T18:00:00.000Z",
    },
    // 72. Dhanmondi Lake & Rabindra Sarobar
    {
      id: "biz-rabindra-sarobar",
      name: "Dhanmondi Lake & Rabindra Sarobar",
      banglaName: "ধানমন্ডি লেক ও রবীন্দ্র সরোবর",
      slug: "dhanmondi-lake-and-rabindra-sarobar",
      description: "Iconic cultural and hangout spot on Dhanmondi Lake, open amphitheater, street food, and musical gatherings.",
      banglaDescription: "ধানমন্ডি লেকের পাড়ে বিখ্যাত সাংস্কৃতিক ও আড্ডার স্থান। মুক্তমঞ্চ, চা-ফুচকা ও সান্ধ্যকালীন পদচারণা।",
      categoryId: "cat-place",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Road 8/A, Dhanmondi Lake, Dhaka-1209",
      banglaAddress: "রোড ৮/এ, ধানমন্ডি লেক, ঢাকা-১২০৯",
      latitude: 23.7470,
      longitude: 90.3770,
      googleMapsUrl: "https://maps.google.com/?q=23.7470,90.3770",
      status: "ACTIVE",
      verified: true,
      ownerVerified: false,
      confidenceScore: "HIGH",
      createdAt: "2026-03-30T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T18:00:00.000Z",
    },
    // 73. Lalbagh Fort
    {
      id: "biz-lalbagh-fort",
      name: "Lalbagh Fort (Lalbagh Kella)",
      banglaName: "লালবাগ কেল্লা",
      slug: "lalbagh-fort-lalbagh-kella",
      description: "Historic 17th-century Mughal fort complex in Old Dhaka featuring lush gardens, Pari Bibi tomb, and museum.",
      banglaDescription: "১৭ শতকের বিখ্যাত মোঘল দুর্গ। পরীবিবির মাজার, দরবার হল, জাদুঘর ও মনোরম মোঘল বাগান।",
      categoryId: "cat-place",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-olddhaka",
      address: "Lalbagh Road, Lalbagh, Old Dhaka-1211",
      banglaAddress: "লালবাগ রোড, লালবাগ, পুরান ঢাকা-১২১১",
      latitude: 23.7188,
      longitude: 90.3882,
      phone: "+880 2-9660370",
      googleMapsUrl: "https://maps.google.com/?q=23.7188,90.3882",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-30T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T18:00:00.000Z",
    },
    // 74. Sultan's Dine Dhanmondi
    {
      id: "biz-sultans-dine",
      name: "Sultan's Dine Dhanmondi",
      banglaName: "সুলতান'স ডাইন ধানমন্ডি",
      slug: "sultans-dine-dhanmondi",
      description: "Premier traditional Kacchi Biryani feast restaurant famous for royal mutton kacchi, jorda, and borhani.",
      banglaDescription: "ঢাকার শীর্ষ জনপ্রিয় ঐতিহ্যবাহী খাসির কাচ্চি বিরিয়ানি রেস্টুরেন্ট। বোরহানি, জর্দা ও ফিরনির রসনা তৃপ্তি।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "Green Akshay Plaza, Satmasjid Road, Dhanmondi, Dhaka",
      banglaAddress: "গ্রিন অক্ষয় প্লাজা, সাতমসজিদ রোড, ধানমন্ডি, ঢাকা",
      latitude: 23.7480,
      longitude: 90.3720,
      phone: "+880 1711-554433",
      googleMapsUrl: "https://maps.google.com/?q=23.7480,90.3720",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-30T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T19:00:00.000Z",
    },
    // 75. Kacchi Bhai Dhanmondi
    {
      id: "biz-kacchi-bhai",
      name: "Kacchi Bhai Dhanmondi",
      banglaName: "কাচ্চি ভাই ধানমন্ডি",
      slug: "kacchi-bhai-dhanmondi",
      description: "Popular chain known for authentic basmati mutton and beef kacchi biryani, chicken roast, and zafran badam sharbat.",
      banglaDescription: "জনপ্রিয় বাসমতি খাসির কাচ্চি বিরিয়ানি ও জাফরানি বাদাম শরবতের বিশেষ রেস্তোরাঁ।",
      categoryId: "cat-restaurant",
      divisionId: "div-dhaka",
      districtId: "dist-dhaka",
      areaId: "area-dhanmondi",
      address: "House 28, Road 2, Dhanmondi, Dhaka",
      banglaAddress: "বাড়ি ২৮, রোড ২, ধানমন্ডি, ঢাকা",
      latitude: 23.7420,
      longitude: 90.3810,
      phone: "+880 1888-223344",
      googleMapsUrl: "https://maps.google.com/?q=23.7420,90.3810",
      status: "ACTIVE",
      verified: true,
      ownerVerified: true,
      confidenceScore: "HIGH",
      createdAt: "2026-03-30T10:00:00.000Z",
      updatedAt: "2026-10-12T12:00:00.000Z",
      lastVerifiedAt: "2026-10-12T19:00:00.000Z",
    },
  ];

  // Append 130+ expanded civic, heritage, airport, and service places
  businesses.push(...additionalDhakaPlaces, ...additionalDhakaPlacesPart2);

  // Generate realistic Opening Hours for all businesses
  const openingHours: OpeningHourSlot[] = [];

  // 1. New Market, Dhaka (Closed Tuesday, Open 10:00 - 20:30, Friday opens 15:00 after Jummah)
  for (let day = 0; day <= 6; day++) {
    const isTuesday = day === 2;
    const isFriday = day === 5;
    openingHours.push({
      id: `oh-newmarket-${day}`,
      businessId: "biz-newmarket-dhaka",
      dayOfWeek: day,
      isClosed: isTuesday,
      openTime: isTuesday ? undefined : isFriday ? "15:00" : "10:00",
      closeTime: isTuesday ? undefined : "20:30",
      slotNumber: 1,
      note: isTuesday ? "Weekly Market Holiday / মঙ্গলবার সাপ্তাহিক বন্ধ" : isFriday ? "Opens after Jummah prayer / জুমার পর খোলে" : undefined,
    });
  }

  // 2. Bashundhara City (Closed Tuesday, Open 10:00 - 20:00)
  for (let day = 0; day <= 6; day++) {
    const isTuesday = day === 2;
    openingHours.push({
      id: `oh-bashundhara-${day}`,
      businessId: "biz-bashundhara-city",
      dayOfWeek: day,
      isClosed: isTuesday,
      openTime: isTuesday ? undefined : "10:00",
      closeTime: isTuesday ? undefined : "20:00",
      slotNumber: 1,
      note: isTuesday ? "Weekly Holiday / মঙ্গলবার বন্ধ" : "Cineplex & Food court open until 10:00 PM",
    });
  }

  // 3. Jamuna Future Park (Closed Wednesday, Open 11:00 - 21:00)
  for (let day = 0; day <= 6; day++) {
    const isWednesday = day === 3;
    openingHours.push({
      id: `oh-jfp-${day}`,
      businessId: "biz-jamuna-future-park",
      dayOfWeek: day,
      isClosed: isWednesday,
      openTime: isWednesday ? undefined : "11:00",
      closeTime: isWednesday ? undefined : "21:00",
      slotNumber: 1,
      note: isWednesday ? "Weekly Holiday / বুধবার বন্ধ" : "Blockbuster Cinemas opens till 11:00 PM",
    });
  }

  // 4. Aarong Dhanmondi (Open 7 days, 10:00 - 20:00, Friday 15:00 - 20:00)
  for (let day = 0; day <= 6; day++) {
    const isFriday = day === 5;
    openingHours.push({
      id: `oh-aarongdhn-${day}`,
      businessId: "biz-aarong-dhanmondi",
      dayOfWeek: day,
      isClosed: false,
      openTime: isFriday ? "15:00" : "10:00",
      closeTime: "20:00",
      slotNumber: 1,
      note: isFriday ? "Friday afternoon hours / শুক্রবার ৩টা থেকে" : undefined,
    });
  }

  // 5. Aarong Uttara
  for (let day = 0; day <= 6; day++) {
    const isFriday = day === 5;
    openingHours.push({
      id: `oh-aarongutt-${day}`,
      businessId: "biz-aarong-uttara",
      dayOfWeek: day,
      isClosed: false,
      openTime: isFriday ? "15:00" : "10:00",
      closeTime: "20:00",
      slotNumber: 1,
    });
  }

  // 6. Lazz Pharma Kalabagan - 24/7!
  openingHours.push(...generate24x7Hours("biz-lazz-pharma-kalabagan"));

  // 7. Tamanna Pharmacy Mirpur 10 - 24/7!
  openingHours.push(...generate24x7Hours("biz-tamanna-pharmacy-mirpur"));

  // 8. Bismillah Kabab (Overnight: 18:00 - 03:00)
  for (let day = 0; day <= 6; day++) {
    openingHours.push({
      id: `oh-bismillah-${day}`,
      businessId: "biz-bismillah-kabab-olddhaka",
      dayOfWeek: day,
      isClosed: false,
      openTime: "18:00",
      closeTime: "03:00", // Overnight!
      slotNumber: 1,
      note: "Evening till late night / সন্ধ্যা ৬টা থেকে রাত ৩টা",
    });
  }

  // 9. Star Kabab Dhanmondi (06:30 - 23:00, Friday Jummah break 12:30 - 14:00)
  for (let day = 0; day <= 6; day++) {
    if (day === 5) {
      // Split hours on Friday for Jummah
      openingHours.push({
        id: `oh-starkabab-5-1`,
        businessId: "biz-star-kabab-dhanmondi",
        dayOfWeek: 5,
        isClosed: false,
        openTime: "06:30",
        closeTime: "12:30",
        slotNumber: 1,
        note: "Morning shift",
      });
      openingHours.push({
        id: `oh-starkabab-5-2`,
        businessId: "biz-star-kabab-dhanmondi",
        dayOfWeek: 5,
        isClosed: false,
        openTime: "14:00",
        closeTime: "23:00",
        slotNumber: 2,
        note: "Post-Jummah evening shift",
      });
    } else {
      openingHours.push({
        id: `oh-starkabab-${day}`,
        businessId: "biz-star-kabab-dhanmondi",
        dayOfWeek: day,
        isClosed: false,
        openTime: "06:30",
        closeTime: "23:00",
        slotNumber: 1,
      });
    }
  }

  // 10. Sultan's Dine Bailey Road (Split Hours every day: 12:00-16:00 and 18:30-22:30)
  for (let day = 0; day <= 6; day++) {
    openingHours.push({
      id: `oh-sultans-${day}-1`,
      businessId: "biz-sultans-dine-baileyroad",
      dayOfWeek: day,
      isClosed: false,
      openTime: "12:00",
      closeTime: "16:00",
      slotNumber: 1,
      note: "Lunch slot",
    });
    openingHours.push({
      id: `oh-sultans-${day}-2`,
      businessId: "biz-sultans-dine-baileyroad",
      dayOfWeek: day,
      isClosed: false,
      openTime: "18:30",
      closeTime: "22:30",
      slotNumber: 2,
      note: "Dinner slot",
    });
  }

  // 11. Agrani Bank Motijheel (Bank Hours: Sun-Thu 10:00-16:00)
  openingHours.push(...generateBankHours("biz-agrani-bank-motijheel"));
  // 18. Dutch-Bangla Bank Gulshan
  openingHours.push(...generateBankHours("biz-dbbl-gulshan"));
  // 26. Islami Bank Agrabad
  openingHours.push(...generateBankHours("biz-ibbl-agrabad"));
  // 42. BRAC Bank Dhanmondi
  openingHours.push(...generateBankHours("biz-bracbank-dhanmondi"));

  // 12. Multiplan Center (Closed Tuesday, 10:00 - 20:00)
  for (let day = 0; day <= 6; day++) {
    const isClosed = day === 2; // Tuesday
    openingHours.push({
      id: `oh-multiplan-${day}`,
      businessId: "biz-multiplan-center",
      dayOfWeek: day,
      isClosed,
      openTime: isClosed ? undefined : "10:00",
      closeTime: isClosed ? undefined : "20:00",
      slotNumber: 1,
      note: isClosed ? "Tuesday weekly holiday" : undefined,
    });
  }

  // 13. Chandrima Market (Normally 10:00 - 20:30, Tuesday closed)
  for (let day = 0; day <= 6; day++) {
    const isClosed = day === 2;
    openingHours.push({
      id: `oh-chandrima-${day}`,
      businessId: "biz-chandrima-market",
      dayOfWeek: day,
      isClosed,
      openTime: isClosed ? undefined : "10:00",
      closeTime: isClosed ? undefined : "20:30",
      slotNumber: 1,
    });
  }

  // 14. Eastern Plaza Hatirpool (Closed Tuesday, 10:00 - 20:30)
  for (let day = 0; day <= 6; day++) {
    const isClosed = day === 2;
    openingHours.push({
      id: `oh-eastern-${day}`,
      businessId: "biz-eastern-plaza",
      dayOfWeek: day,
      isClosed,
      openTime: isClosed ? undefined : "10:00",
      closeTime: isClosed ? undefined : "20:30",
      slotNumber: 1,
    });
  }

  // 24/7 Pharmacies, Hospitals & Emergency Services
  openingHours.push(...generate24x7Hours("biz-almadina-pharmacy-ctg"));
  openingHours.push(...generate24x7Hours("biz-pansi-restaurant-sylhet"));
  openingHours.push(...generate24x7Hours("biz-popular-medical-hall-sylhet"));
  openingHours.push(...generate24x7Hours("biz-safecare-pharmacy-khulna"));
  openingHours.push(...generate24x7Hours("biz-bismillah-pharmacy-barishal"));
  openingHours.push(...generate24x7Hours("biz-dmc-pharmacy"));
  openingHours.push(...generate24x7Hours("biz-dmch-hospital"));
  openingHours.push(...generate24x7Hours("biz-square-hospital"));
  openingHours.push(...generate24x7Hours("biz-evercare-hospital"));
  openingHours.push(...generate24x7Hours("biz-dhanmondi-thana"));
  openingHours.push(...generate24x7Hours("biz-ramna-thana"));
  openingHours.push(...generate24x7Hours("biz-gulshan-thana"));
  openingHours.push(...generate24x7Hours("biz-fire-service-hq"));
  openingHours.push(...generate24x7Hours("biz-dhanmondi-fire-station"));

  // Universities (Sun-Thu 09:00 - 17:00, Fri/Sat closed)
  const uniIds = ["biz-dhaka-university", "biz-buet"];
  for (const uId of uniIds) {
    for (let day = 0; day <= 6; day++) {
      const isWeekend = day === 5 || day === 6; // Fri or Sat
      openingHours.push({
        id: `oh-uni-${uId}-${day}`,
        businessId: uId,
        dayOfWeek: day,
        isClosed: isWeekend,
        openTime: isWeekend ? undefined : "09:00",
        closeTime: isWeekend ? undefined : "17:00",
        slotNumber: 1,
        note: isWeekend ? "Weekend Closed" : "Administrative Office Hours",
      });
    }
  }

  // BRAC University (Sat-Thu 08:30 - 17:30, Friday closed)
  for (let day = 0; day <= 6; day++) {
    const isFriday = day === 5;
    openingHours.push({
      id: `oh-bracu-${day}`,
      businessId: "biz-brac-university",
      dayOfWeek: day,
      isClosed: isFriday,
      openTime: isFriday ? undefined : "08:30",
      closeTime: isFriday ? undefined : "17:30",
      slotNumber: 1,
      note: isFriday ? "Friday Closed" : "Campus & Admissions desk open",
    });
  }

  // Colleges (Sun-Thu 08:00 - 14:00, Fri/Sat closed)
  const collegeIds = ["biz-notre-dame-college", "biz-dhaka-college"];
  for (const cId of collegeIds) {
    for (let day = 0; day <= 6; day++) {
      const isWeekend = day === 5 || day === 6;
      openingHours.push({
        id: `oh-college-${cId}-${day}`,
        businessId: cId,
        dayOfWeek: day,
        isClosed: isWeekend,
        openTime: isWeekend ? undefined : "08:00",
        closeTime: isWeekend ? undefined : "14:00",
        slotNumber: 1,
        note: isWeekend ? "Weekend Closed" : "Classes & Office hours",
      });
    }
  }

  // General Retail and Restaurants for remaining businesses
  const remainingBizIds = businesses
    .map((b) => b.id)
    .filter((id) => !openingHours.some((oh) => oh.businessId === id));

  for (const bId of remainingBizIds) {
    const biz = businesses.find((b) => b.id === bId)!;
    const isSundayOff = ["biz-sanmar-ocean-city", "biz-mimi-super-market"].includes(bId);
    const isTuesdayOff = ["biz-gawsia-market-dhaka", "biz-rapa-plaza-dhanmondi"].includes(bId);
    const isFridayOff = ["biz-navana-toyota-service"].includes(bId);

    for (let day = 0; day <= 6; day++) {
      let isClosed = false;
      let openTime = "10:00";
      let closeTime = "21:00";

      if (isSundayOff && day === 0) isClosed = true;
      if (isTuesdayOff && day === 2) isClosed = true;
      if (isFridayOff && day === 5) isClosed = true;

      if (biz.categoryId === "cat-corporate" || biz.categoryId === "cat-govt" || biz.categoryId === "cat-bank") {
        isClosed = day === 5 || day === 6; // Friday & Saturday Weekend Off
        openTime = "09:00";
        closeTime = "17:00";
      } else if (biz.categoryId === "cat-place" || biz.categoryId === "cat-heritage") {
        isClosed = false;
        openTime = "06:00";
        closeTime = "21:30";
      } else if (biz.categoryId === "cat-service") {
        isClosed = day === 5; // Friday Off
        openTime = "10:00";
        closeTime = "19:00";
      } else if (biz.categoryId === "cat-pharmacy" || biz.categoryId === "cat-hospital") {
        isClosed = false;
        openTime = "00:00";
        closeTime = "23:59";
      } else if (biz.categoryId === "cat-grocery") {
        openTime = "08:00";
        closeTime = "22:30";
      } else if (biz.categoryId === "cat-restaurant") {
        openTime = "11:30";
        closeTime = "23:00";
      } else if (biz.categoryId === "cat-clinic") {
        openTime = "07:00";
        closeTime = "23:00";
      } else if (biz.categoryId === "cat-salon") {
        openTime = "09:30";
        closeTime = "20:30";
      }

      openingHours.push({
        id: `oh-gen-${bId}-${day}`,
        businessId: bId,
        dayOfWeek: day,
        isClosed,
        openTime: isClosed ? undefined : openTime,
        closeTime: isClosed ? undefined : closeTime,
        slotNumber: 1,
      });
    }
  }

  // Special Hours & Closures
  const specialHours: SpecialHour[] = [
    // Chandrima Market is currently under renovation!
    {
      id: "sh-chandrima-reno",
      businessId: "biz-chandrima-market",
      startDate: "2026-10-08",
      endDate: "2026-10-18",
      title: "Building Renovation & Electrical Maintenance",
      banglaTitle: "মার্কেট সংস্কার ও বৈদ্যুতিক রক্ষণাবেক্ষণ কাজ",
      isClosed: true,
      reasonType: "RENOVATION",
      note: "Temporarily closed for 10 days for fire safety renovation",
    },
    // Aarong Dhanmondi Special Upcoming Eid/Festive Hours
    {
      id: "sh-aarong-festive",
      businessId: "biz-aarong-dhanmondi",
      startDate: "2026-10-25",
      endDate: "2026-10-31",
      title: "Pre-Winter Festive Extended Hours",
      banglaTitle: "শীতকালীন উৎসব বিশেষ বর্ধিত সময়সূচী",
      isClosed: false,
      openTime: "09:30",
      closeTime: "22:00",
      reasonType: "CUSTOM",
      note: "Extended shopping hours until 10:00 PM",
    },
    // Jamuna Future Park Holiday Schedule
    {
      id: "sh-jfp-holiday",
      businessId: "biz-jamuna-future-park",
      startDate: "2026-12-16",
      endDate: "2026-12-16",
      title: "Victory Day Special Evening",
      banglaTitle: "বিজয় দিবস বিশেষ সময়সূচী",
      isClosed: false,
      openTime: "14:00",
      closeTime: "22:30",
      reasonType: "HOLIDAY",
      note: "Celebration lights and extended timing",
    },
  ];

  // Community Verifications
  const verifications: BusinessVerification[] = [
    {
      id: "ver-1",
      businessId: "biz-newmarket-dhaka",
      userId: "usr-contributor-1",
      userName: "Tanvir Ahmed",
      isOpen: true,
      userReputationWeight: 3,
      comment: "Full market is open right now, heavy rush at Gate 2.",
      createdAt: "2026-10-11T19:45:00.000Z",
    },
    {
      id: "ver-2",
      businessId: "biz-bashundhara-city",
      userId: "usr-admin-1",
      userName: "Admin",
      isOpen: true,
      userReputationWeight: 5,
      comment: "All floors and Cineplex running normally.",
      createdAt: "2026-10-11T20:10:00.000Z",
    },
    {
      id: "ver-3",
      businessId: "biz-lazz-pharma-kalabagan",
      userName: "Dr. Rafiq",
      isOpen: true,
      userReputationWeight: 2,
      comment: "Counters are open and stock is available.",
      createdAt: "2026-10-11T20:45:00.000Z",
    },
    {
      id: "ver-4",
      businessId: "biz-aarong-dhanmondi",
      userId: "usr-owner-1",
      userName: "Aarong Store Manager",
      isOpen: true,
      userReputationWeight: 5,
      comment: "Store is open till 8:00 PM tonight.",
      createdAt: "2026-10-11T20:30:00.000Z",
    },
  ];

  // Reports
  const reports: BusinessReport[] = [
    {
      id: "rep-1",
      businessId: "biz-bismillah-kabab-olddhaka",
      userId: "usr-contributor-1",
      userEmail: "user@kholaache.com",
      reportType: "WRONG_HOURS",
      details: "During Ramadan they open after 5:00 PM instead of 6:00 PM.",
      status: "PENDING",
      createdAt: "2026-10-10T14:20:00.000Z",
    },
  ];

  // Owner claims
  const claims: OwnerClaim[] = [
    {
      id: "claim-1",
      businessId: "biz-takeout-dhanmondi",
      userId: "usr-contributor-1",
      applicantName: "Kamrul Islam",
      applicantPhone: "01712-998877",
      businessEmail: "info@takeoutbd.com",
      proofDescription: "Trade license and franchise contract copy uploaded.",
      status: "PENDING",
      createdAt: "2026-10-11T11:00:00.000Z",
    },
  ];

  // Excluded categories requested by user: school, college, corporate office, restaurant, university, bank
  const excludedCategoryIds = new Set([
    "cat-school",
    "cat-college",
    "cat-university",
    "cat-corporate",
    "cat-restaurant",
    "cat-bank",
  ]);

  const sanitizedExisting = businesses.filter((b) => !excludedCategoryIds.has(b.categoryId));
  const finalBusinesses = [
    ...sanitizedExisting,
    ...dhakaCtgSylhetCivic500,
    ...allDivisionsCivic800,
    ...dhakaCtgSylhetDistrictsPlaces,
    ...twentyEightDistricts50Places,
    ...remaining36DistrictsEmergency,
    ...sixtyFourDistrictsExtraPlaces,
  ];

  // Generate opening hours for the 500 civic places
  for (const place of dhakaCtgSylhetCivic500) {
    if (
      place.categoryId === "cat-hospital" ||
      place.categoryId === "cat-police" ||
      place.categoryId === "cat-fire" ||
      place.categoryId === "cat-pharmacy"
    ) {
      openingHours.push(...generate24x7Hours(place.id));
    } else {
      // Shopping malls (10:00 to 21:00)
      openingHours.push(
        ...generateWeeklyHours(place.id, {
          weekdays: { open: "10:00", close: "21:00" },
          friday: { open: "14:00", close: "21:30", note: "Jummah prayer break" },
          saturday: { open: "10:00", close: "21:30" },
        })
      );
    }
  }

  // Generate opening hours for the 800 division civic places
  for (const place of allDivisionsCivic800) {
    if (
      place.categoryId === "cat-hospital" ||
      place.categoryId === "cat-police" ||
      place.categoryId === "cat-fire" ||
      place.categoryId === "cat-pharmacy"
    ) {
      openingHours.push(...generate24x7Hours(place.id));
    } else if (place.categoryId === "cat-heritage" || place.categoryId === "cat-place") {
      openingHours.push(...generateParkHours(place.id));
    } else if (place.categoryId === "cat-govt") {
      openingHours.push(...generateOfficeHours(place.id));
    } else {
      // Shopping malls and markets (10:00 to 21:00)
      openingHours.push(
        ...generateWeeklyHours(place.id, {
          weekdays: { open: "10:00", close: "21:00" },
          friday: { open: "14:00", close: "21:30", note: "Jummah prayer break" },
          saturday: { open: "10:00", close: "21:30" },
        })
      );
    }
  }

  // Generate opening hours for the 24 new districts civic places
  for (const place of dhakaCtgSylhetDistrictsPlaces) {
    if (
      place.categoryId === "cat-hospital" ||
      place.categoryId === "cat-police" ||
      place.categoryId === "cat-fire" ||
      place.categoryId === "cat-pharmacy"
    ) {
      openingHours.push(...generate24x7Hours(place.id));
    } else if (place.categoryId === "cat-heritage" || place.categoryId === "cat-place") {
      openingHours.push(...generateParkHours(place.id));
    } else if (place.categoryId === "cat-govt") {
      openingHours.push(...generateOfficeHours(place.id));
    } else {
      openingHours.push(
        ...generateWeeklyHours(place.id, {
          weekdays: { open: "10:00", close: "21:00" },
          friday: { open: "14:00", close: "21:30", note: "Jummah prayer break" },
          saturday: { open: "10:00", close: "21:30" },
        })
      );
    }
  }

  // Generate opening hours for twentyEightDistricts50Places (50+ places per district)
  for (const place of twentyEightDistricts50Places) {
    if (
      place.categoryId === "cat-hospital" ||
      place.categoryId === "cat-police" ||
      place.categoryId === "cat-fire" ||
      place.categoryId === "cat-pharmacy"
    ) {
      openingHours.push(...generate24x7Hours(place.id));
    } else if (place.categoryId === "cat-heritage" || place.categoryId === "cat-place") {
      openingHours.push(...generateParkHours(place.id));
    } else if (place.categoryId === "cat-govt") {
      openingHours.push(...generateOfficeHours(place.id));
    } else {
      openingHours.push(
        ...generateWeeklyHours(place.id, {
          weekdays: { open: "10:00", close: "21:00" },
          friday: { open: "14:00", close: "21:30", note: "Jummah prayer break" },
          saturday: { open: "10:00", close: "21:30" },
        })
      );
    }
  }

  // Attach Transit & Fare Guide to all businesses
  for (const b of finalBusinesses) {
    if (!b.transit) {
      b.transit = getTransitGuide(b.id, b.areaId, b.categoryId);
    }
  }

  // Generate opening hours for remaining36DistrictsEmergency & sixtyFourDistrictsExtraPlaces (all 64 districts coverage)
  for (const place of [...remaining36DistrictsEmergency, ...sixtyFourDistrictsExtraPlaces]) {
    if (
      place.categoryId === "cat-hospital" ||
      place.categoryId === "cat-police" ||
      place.categoryId === "cat-fire" ||
      place.categoryId === "cat-pharmacy"
    ) {
      openingHours.push(...generate24x7Hours(place.id));
    } else if (place.categoryId === "cat-heritage" || place.categoryId === "cat-place") {
      openingHours.push(...generateParkHours(place.id));
    } else if (place.categoryId === "cat-govt") {
      openingHours.push(...generateOfficeHours(place.id));
    } else {
      openingHours.push(
        ...generateWeeklyHours(place.id, {
          weekdays: { open: "10:00", close: "21:00" },
          friday: { open: "14:00", close: "21:30", note: "Jummah prayer break" },
          saturday: { open: "10:00", close: "21:30" },
        })
      );
    }
  }

  return {
    businesses: finalBusinesses,
    openingHours,
    specialHours,
    verifications,
    reports,
    claims,
  };
}
