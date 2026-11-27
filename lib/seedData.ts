// lib/seedData.ts - Realistic Bangladesh Seed Data for KholaAche
import { Division, District, Area, Category, Holiday, Business, OpeningHourSlot, SpecialHour, User, TransitInfo } from "./types";
import bcrypt from "bcryptjs";

// Salt password helper
export function hashPass(password: string): string {
  return bcrypt.hashSync(password, 10);
}

export const initialUsers: User[] = [
  {
    id: "usr-admin-1",
    name: "Mahtab (Admin)",
    email: "mahtab@kholaache.com",
    username: "mahtab",
    passwordHash: hashPass("7845"),
    role: "ADMIN",
    phone: "01711000000",
    avatar: "/avatars/admin.png",
    contributionCount: 154,
    reputationScore: 100,
    isVerified: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "usr-owner-1",
    name: "Aarong Store Manager",
    email: "owner@aarong.com",
    passwordHash: hashPass("owner123"),
    role: "OWNER",
    phone: "01819000000",
    avatar: "/avatars/owner.png",
    contributionCount: 42,
    reputationScore: 85,
    isVerified: true,
    createdAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: "usr-contributor-1",
    name: "Tanvir Ahmed",
    email: "user@kholaache.com",
    passwordHash: hashPass("user123"),
    role: "USER",
    phone: "01912000000",
    avatar: "/avatars/user.png",
    contributionCount: 68,
    reputationScore: 78,
    isVerified: true,
    createdAt: "2026-02-01T00:00:00.000Z",
  },
];

export const initialDivisions: Division[] = [
  { id: "div-dhaka", name: "Dhaka", banglaName: "ঢাকা", slug: "dhaka" },
  { id: "div-chattogram", name: "Chattogram", banglaName: "চট্টগ্রাম", slug: "chattogram" },
  { id: "div-sylhet", name: "Sylhet", banglaName: "সিলেট", slug: "sylhet" },
  { id: "div-rajshahi", name: "Rajshahi", banglaName: "রাজশাহী", slug: "rajshahi" },
  { id: "div-khulna", name: "Khulna", banglaName: "খুলনা", slug: "khulna" },
  { id: "div-barishal", name: "Barishal", banglaName: "বরিশাল", slug: "barishal" },
  { id: "div-rangpur", name: "Rangpur", banglaName: "রংপুর", slug: "rangpur" },
  { id: "div-mymensingh", name: "Mymensingh", banglaName: "ময়মনসিংহ", slug: "mymensingh" },
];

export const initialDistricts: District[] = [
  // Dhaka Division (13 Districts)
  { id: "dist-dhaka", divisionId: "div-dhaka", name: "Dhaka", banglaName: "ঢাকা", slug: "dhaka" },
  { id: "dist-gazipur", divisionId: "div-dhaka", name: "Gazipur", banglaName: "গাজীপুর", slug: "gazipur" },
  { id: "dist-narayanganj", divisionId: "div-dhaka", name: "Narayanganj", banglaName: "নারায়ণগঞ্জ", slug: "narayanganj" },
  { id: "dist-manikganj", divisionId: "div-dhaka", name: "Manikganj", banglaName: "মানিকগঞ্জ", slug: "manikganj" },
  { id: "dist-munshiganj", divisionId: "div-dhaka", name: "Munshiganj", banglaName: "মুন্সিগঞ্জ", slug: "munshiganj" },
  { id: "dist-narsingdi", divisionId: "div-dhaka", name: "Narsingdi", banglaName: "নরসিংদী", slug: "narsingdi" },
  { id: "dist-tangail", divisionId: "div-dhaka", name: "Tangail", banglaName: "টাঙ্গাইল", slug: "tangail" },
  { id: "dist-kishoreganj", divisionId: "div-dhaka", name: "Kishoreganj", banglaName: "কিশোরগঞ্জ", slug: "kishoreganj" },
  { id: "dist-faridpur", divisionId: "div-dhaka", name: "Faridpur", banglaName: "ফরিদপুর", slug: "faridpur" },
  { id: "dist-gopalganj", divisionId: "div-dhaka", name: "Gopalganj", banglaName: "গোপালগঞ্জ", slug: "gopalganj" },
  { id: "dist-madaripur", divisionId: "div-dhaka", name: "Madaripur", banglaName: "মাদারীপুর", slug: "madaripur" },
  { id: "dist-rajbari", divisionId: "div-dhaka", name: "Rajbari", banglaName: "রাজবাড়ী", slug: "rajbari" },
  { id: "dist-shariatpur", divisionId: "div-dhaka", name: "Shariatpur", banglaName: "শরীয়তপুর", slug: "shariatpur" },

  // Chattogram Division (11 Districts)
  { id: "dist-chattogram", divisionId: "div-chattogram", name: "Chattogram", banglaName: "চট্টগ্রাম", slug: "chattogram" },
  { id: "dist-coxsbazar", divisionId: "div-chattogram", name: "Cox's Bazar", banglaName: "কক্সবাজার", slug: "coxs-bazar" },
  { id: "dist-cumilla", divisionId: "div-chattogram", name: "Cumilla", banglaName: "কুমিল্লা", slug: "cumilla" },
  { id: "dist-feni", divisionId: "div-chattogram", name: "Feni", banglaName: "ফেনী", slug: "feni" },
  { id: "dist-brahmanbaria", divisionId: "div-chattogram", name: "Brahmanbaria", banglaName: "ব্রাহ্মণবাড়িয়া", slug: "brahmanbaria" },
  { id: "dist-noakhali", divisionId: "div-chattogram", name: "Noakhali", banglaName: "নোয়াখালী", slug: "noakhali" },
  { id: "dist-lakshmipur", divisionId: "div-chattogram", name: "Lakshmipur", banglaName: "লক্ষ্মীপুর", slug: "lakshmipur" },
  { id: "dist-chandpur", divisionId: "div-chattogram", name: "Chandpur", banglaName: "চাঁদপুর", slug: "chandpur" },
  { id: "dist-rangamati", divisionId: "div-chattogram", name: "Rangamati", banglaName: "রাঙ্গামাটি", slug: "rangamati" },
  { id: "dist-khagrachhari", divisionId: "div-chattogram", name: "Khagrachhari", banglaName: "খাগড়াছড়ি", slug: "khagrachhari" },
  { id: "dist-bandarban", divisionId: "div-chattogram", name: "Bandarban", banglaName: "বান্দরবান", slug: "bandarban" },

  // Sylhet Division (4 Districts)
  { id: "dist-sylhet", divisionId: "div-sylhet", name: "Sylhet", banglaName: "সিলেট", slug: "sylhet" },
  { id: "dist-moulvibazar", divisionId: "div-sylhet", name: "Moulvibazar", banglaName: "মৌলভীবাজার", slug: "moulvibazar" },
  { id: "dist-habiganj", divisionId: "div-sylhet", name: "Habiganj", banglaName: "হবিগঞ্জ", slug: "habiganj" },
  { id: "dist-sunamganj", divisionId: "div-sylhet", name: "Sunamganj", banglaName: "সুনামগঞ্জ", slug: "sunamganj" },

  // Rajshahi Division (8 Districts)
  { id: "dist-rajshahi", divisionId: "div-rajshahi", name: "Rajshahi", banglaName: "রাজশাহী", slug: "rajshahi" },
  { id: "dist-bogura", divisionId: "div-rajshahi", name: "Bogura", banglaName: "বগুড়া", slug: "bogura" },
  { id: "dist-pabna", divisionId: "div-rajshahi", name: "Pabna", banglaName: "পাবনা", slug: "pabna" },
  { id: "dist-sirajganj", divisionId: "div-rajshahi", name: "Sirajganj", banglaName: "সিরাজগঞ্জ", slug: "sirajganj" },
  { id: "dist-natore", divisionId: "div-rajshahi", name: "Natore", banglaName: "নাটোর", slug: "natore" },
  { id: "dist-naogaon", divisionId: "div-rajshahi", name: "Naogaon", banglaName: "নওগাঁ", slug: "naogaon" },
  { id: "dist-chapainawabganj", divisionId: "div-rajshahi", name: "Chapainawabganj", banglaName: "চাঁপাইনবাবগঞ্জ", slug: "chapainawabganj" },
  { id: "dist-joypurhat", divisionId: "div-rajshahi", name: "Joypurhat", banglaName: "জয়পুরহাট", slug: "joypurhat" },

  // Khulna Division (10 Districts)
  { id: "dist-khulna", divisionId: "div-khulna", name: "Khulna", banglaName: "খুলনা", slug: "khulna" },
  { id: "dist-jashore", divisionId: "div-khulna", name: "Jashore", banglaName: "যশোর", slug: "jashore" },
  { id: "dist-satkhira", divisionId: "div-khulna", name: "Satkhira", banglaName: "সাতক্ষীরা", slug: "satkhira" },
  { id: "dist-bagerhat", divisionId: "div-khulna", name: "Bagerhat", banglaName: "বাগেরহাট", slug: "bagerhat" },
  { id: "dist-kushtia", divisionId: "div-khulna", name: "Kushtia", banglaName: "কুষ্টিয়া", slug: "kushtia" },
  { id: "dist-jhenaidah", divisionId: "div-khulna", name: "Jhenaidah", banglaName: "ঝিনাইদহ", slug: "jhenaidah" },
  { id: "dist-magura", divisionId: "div-khulna", name: "Magura", banglaName: "মাগুরা", slug: "magura" },
  { id: "dist-narail", divisionId: "div-khulna", name: "Narail", banglaName: "নড়াইল", slug: "narail" },
  { id: "dist-chuadanga", divisionId: "div-khulna", name: "Chuadanga", banglaName: "চুয়াডাঙ্গা", slug: "chuadanga" },
  { id: "dist-meherpur", divisionId: "div-khulna", name: "Meherpur", banglaName: "মেহেরপুর", slug: "meherpur" },

  // Barishal Division (6 Districts)
  { id: "dist-barishal", divisionId: "div-barishal", name: "Barishal", banglaName: "বরিশাল", slug: "barishal" },
  { id: "dist-patuakhali", divisionId: "div-barishal", name: "Patuakhali", banglaName: "পটুয়াখালী", slug: "patuakhali" },
  { id: "dist-bhola", divisionId: "div-barishal", name: "Bhola", banglaName: "ভোলা", slug: "bhola" },
  { id: "dist-pirojpur", divisionId: "div-barishal", name: "Pirojpur", banglaName: "পিরোজপুর", slug: "pirojpur" },
  { id: "dist-barguna", divisionId: "div-barishal", name: "Barguna", banglaName: "বরগুনা", slug: "barguna" },
  { id: "dist-jhalokati", divisionId: "div-barishal", name: "Jhalokati", banglaName: "ঝালকাঠি", slug: "jhalokati" },

  // Rangpur Division (8 Districts)
  { id: "dist-rangpur", divisionId: "div-rangpur", name: "Rangpur", banglaName: "রংপুর", slug: "rangpur" },
  { id: "dist-dinajpur", divisionId: "div-rangpur", name: "Dinajpur", banglaName: "দিনাজপুর", slug: "dinajpur" },
  { id: "dist-kurigram", divisionId: "div-rangpur", name: "Kurigram", banglaName: "কুড়িগ্রাম", slug: "kurigram" },
  { id: "dist-gaibandha", divisionId: "div-rangpur", name: "Gaibandha", banglaName: "গাইবান্ধা", slug: "gaibandha" },
  { id: "dist-nilphamari", divisionId: "div-rangpur", name: "Nilphamari", banglaName: "নীলফামারী", slug: "nilphamari" },
  { id: "dist-lalmonirhat", divisionId: "div-rangpur", name: "Lalmonirhat", banglaName: "লালমনিরহাট", slug: "lalmonirhat" },
  { id: "dist-thakurgaon", divisionId: "div-rangpur", name: "Thakurgaon", banglaName: "ঠাকুরগাঁও", slug: "thakurgaon" },
  { id: "dist-panchagarh", divisionId: "div-rangpur", name: "Panchagarh", banglaName: "পঞ্চগড়", slug: "panchagarh" },

  // Mymensingh Division (4 Districts)
  { id: "dist-mymensingh", divisionId: "div-mymensingh", name: "Mymensingh", banglaName: "ময়মনসিংহ", slug: "mymensingh" },
  { id: "dist-jamalpur", divisionId: "div-mymensingh", name: "Jamalpur", banglaName: "জামালপুর", slug: "jamalpur" },
  { id: "dist-netrokona", divisionId: "div-mymensingh", name: "Netrokona", banglaName: "নেত্রকোণা", slug: "netrokona" },
  { id: "dist-sherpur", divisionId: "div-mymensingh", name: "Sherpur", banglaName: "শেরপুর", slug: "sherpur" },
];

export const initialAreas: Area[] = [
  // Dhaka Areas
  { id: "area-dhanmondi", districtId: "dist-dhaka", name: "Dhanmondi", banglaName: "ধানমন্ডি", slug: "dhanmondi" },
  { id: "area-gulshan", districtId: "dist-dhaka", name: "Gulshan", banglaName: "গুলশান", slug: "gulshan" },
  { id: "area-banani", districtId: "dist-dhaka", name: "Banani", banglaName: "বনানী", slug: "banani" },
  { id: "area-uttara", districtId: "dist-dhaka", name: "Uttara", banglaName: "উত্তরা", slug: "uttara" },
  { id: "area-mirpur", districtId: "dist-dhaka", name: "Mirpur", banglaName: "মিরপুর", slug: "mirpur" },
  { id: "area-newmarket", districtId: "dist-dhaka", name: "New Market", banglaName: "নিউ মার্কেট", slug: "new-market" },
  { id: "area-panthapath", districtId: "dist-dhaka", name: "Panthapath", banglaName: "পান্থপথ", slug: "panthapath" },
  { id: "area-motijheel", districtId: "dist-dhaka", name: "Motijheel", banglaName: "মতিঝিল", slug: "motijheel" },
  { id: "area-olddhaka", districtId: "dist-dhaka", name: "Old Dhaka", banglaName: "পুরান ঢাকা", slug: "old-dhaka" },
  { id: "area-kalabagan", districtId: "dist-dhaka", name: "Kalabagan", banglaName: "কলাবাগান", slug: "kalabagan" },
  { id: "area-elephantroad", districtId: "dist-dhaka", name: "Elephant Road", banglaName: "এলিফ্যান্ট রোড", slug: "elephant-road" },
  { id: "area-bashundhara", districtId: "dist-dhaka", name: "Bashundhara R/A", banglaName: "বসুন্ধরা আ/এ", slug: "bashundhara-ra" },
  { id: "area-lalbagh", districtId: "dist-dhaka", name: "Lalbagh", banglaName: "লালবাগ", slug: "lalbagh" },
  { id: "area-shahbagh", districtId: "dist-dhaka", name: "Shahbagh", banglaName: "শাহবাগ", slug: "shahbagh" },
  { id: "area-farmgate", districtId: "dist-dhaka", name: "Farmgate / Tejgaon", banglaName: "ফার্মগেট / তেজগাঁও", slug: "farmgate" },
  { id: "area-mohammadpur", districtId: "dist-dhaka", name: "Mohammadpur", banglaName: "মোহাম্মদপুর", slug: "mohammadpur" },
  { id: "area-airport", districtId: "dist-dhaka", name: "Airport / Kurmitola", banglaName: "বিমানবন্দর / কুর্মিটোলা", slug: "airport" },
  { id: "area-agargaon", districtId: "dist-dhaka", name: "Agargaon", banglaName: "আগারগাঁও", slug: "agargaon" },
  { id: "area-badda", districtId: "dist-dhaka", name: "Badda / Rampura", banglaName: "বাড্ডা / রামপুরা", slug: "badda" },
  { id: "area-segunbagicha", districtId: "dist-dhaka", name: "Segunbagicha", banglaName: "সেগুনবাগিচা", slug: "segunbagicha" },
  { id: "area-khilgaon", districtId: "dist-dhaka", name: "Khilgaon / Malibagh", banglaName: "খিলগাঁও / মালিবাগ", slug: "khilgaon" },
  { id: "area-savar", districtId: "dist-dhaka", name: "Savar", banglaName: "সাভার", slug: "savar" },
  { id: "area-keraniganj", districtId: "dist-dhaka", name: "Keraniganj", banglaName: "কেরানীগঞ্জ", slug: "keraniganj" },

  // Gazipur Areas
  { id: "area-joydebpur", districtId: "dist-gazipur", name: "Joydebpur (Sadar)", banglaName: "জয়দেবপুর (সদর)", slug: "joydebpur" },
  { id: "area-chandana", districtId: "dist-gazipur", name: "Chandana Chowrasta", banglaName: "চান্দনা চৌরাস্তা", slug: "chandana-chowrasta" },
  { id: "area-tongi", districtId: "dist-gazipur", name: "Tongi", banglaName: "টঙ্গী", slug: "tongi" },
  { id: "area-konabari", districtId: "dist-gazipur", name: "Konabari", banglaName: "কোনাবাড়ী", slug: "konabari" },
  { id: "area-sreepur", districtId: "dist-gazipur", name: "Sreepur", banglaName: "শ্রীপুর", slug: "sreepur" },
  { id: "area-kaliakair", districtId: "dist-gazipur", name: "Kaliakair", banglaName: "কালিয়াকৈর", slug: "kaliakair" },
  { id: "area-kapasia", districtId: "dist-gazipur", name: "Kapasia", banglaName: "কাপাসিয়া", slug: "kapasia" },

  // Narayanganj Areas
  { id: "area-chasara", districtId: "dist-narayanganj", name: "Chashara", banglaName: "চাষাঢ়া", slug: "chasara" },
  { id: "area-khanpur", districtId: "dist-narayanganj", name: "Khanpur", banglaName: "খানপুর", slug: "khanpur" },
  { id: "area-signboard-ng", districtId: "dist-narayanganj", name: "Signboard", banglaName: "সাইনবোর্ড", slug: "signboard-ng" },
  { id: "area-siddhirganj", districtId: "dist-narayanganj", name: "Siddhirganj", banglaName: "সিদ্ধিরগঞ্জ", slug: "siddhirganj" },
  { id: "area-rupganj", districtId: "dist-narayanganj", name: "Rupganj", banglaName: "রূপগঞ্জ", slug: "rupganj" },
  { id: "area-sonargaon", districtId: "dist-narayanganj", name: "Sonargaon", banglaName: "সোনারগাঁও", slug: "sonargaon" },
  { id: "area-fatullah", districtId: "dist-narayanganj", name: "Fatullah", banglaName: "ফতুল্লা", slug: "fatullah" },

  // Manikganj Areas
  { id: "area-manikganj-sadar", districtId: "dist-manikganj", name: "Manikganj Sadar", banglaName: "মানিকগঞ্জ সদর", slug: "manikganj-sadar" },
  { id: "area-paturia", districtId: "dist-manikganj", name: "Paturia Ghat", banglaName: "পাটুরিয়া ঘাট", slug: "paturia-ghat" },
  { id: "area-singair", districtId: "dist-manikganj", name: "Singair", banglaName: "সিংগাইর", slug: "singair" },
  { id: "area-shibalaya", districtId: "dist-manikganj", name: "Shibalaya", banglaName: "শিবালয়", slug: "shibalaya" },

  // Munshiganj Areas
  { id: "area-munshiganj-sadar", districtId: "dist-munshiganj", name: "Munshiganj Sadar", banglaName: "মুন্সিগঞ্জ সদর", slug: "munshiganj-sadar" },
  { id: "area-mawa", districtId: "dist-munshiganj", name: "Mawa (Padma Bridge)", banglaName: "মাওয়া ঘাট (পদ্মা সেতু)", slug: "mawa-padma-bridge" },
  { id: "area-sreenagar", districtId: "dist-munshiganj", name: "Sreenagar", banglaName: "শ্রীনগর", slug: "sreenagar" },
  { id: "area-gajaria", districtId: "dist-munshiganj", name: "Gajaria", banglaName: "গজারিয়া", slug: "gajaria" },

  // Narsingdi Areas
  { id: "area-velanagar", districtId: "dist-narsingdi", name: "Velanagar (Sadar)", banglaName: "ভেলানগর (সদর)", slug: "velanagar" },
  { id: "area-madhabdi", districtId: "dist-narsingdi", name: "Madhabdi", banglaName: "মাধবদী", slug: "madhabdi" },
  { id: "area-ghorashal", districtId: "dist-narsingdi", name: "Ghorashal", banglaName: "ঘোড়াশাল", slug: "ghorashal" },
  { id: "area-belabo", districtId: "dist-narsingdi", name: "Belabo", banglaName: "বেলাবো", slug: "belabo" },
  { id: "area-shibpur-narsingdi", districtId: "dist-narsingdi", name: "Shibpur", banglaName: "শিবপুর", slug: "shibpur-narsingdi" },

  // Tangail Areas
  { id: "area-tangail-sadar", districtId: "dist-tangail", name: "Tangail Sadar", banglaName: "টাঙ্গাইল সদর", slug: "tangail-sadar" },
  { id: "area-mirzapur", districtId: "dist-tangail", name: "Mirzapur", banglaName: "মির্জাপুর", slug: "mirzapur" },
  { id: "area-elenga", districtId: "dist-tangail", name: "Elenga", banglaName: "এলেঙ্গা", slug: "elenga" },
  { id: "area-madhupur", districtId: "dist-tangail", name: "Madhupur", banglaName: "মধুপুর", slug: "madhupur" },
  { id: "area-ghatail", districtId: "dist-tangail", name: "Ghatail", banglaName: "ঘাটাইল", slug: "ghatail" },

  // Kishoreganj Areas
  { id: "area-kishoreganj-sadar", districtId: "dist-kishoreganj", name: "Kishoreganj Sadar", banglaName: "কিশোরগঞ্জ সদর", slug: "kishoreganj-sadar" },
  { id: "area-bhairab", districtId: "dist-kishoreganj", name: "Bhairab Bazar", banglaName: "ভৈরব বাজার", slug: "bhairab" },
  { id: "area-nikli", districtId: "dist-kishoreganj", name: "Nikli Haor", banglaName: "নিকলী হাওর", slug: "nikli-haor" },
  { id: "area-bajitpur", districtId: "dist-kishoreganj", name: "Bajitpur", banglaName: "বাজিতপুর", slug: "bajitpur" },

  // Faridpur Areas
  { id: "area-faridpur-sadar", districtId: "dist-faridpur", name: "Faridpur Sadar", banglaName: "ফরিদপুর সদর", slug: "faridpur-sadar" },
  { id: "area-bhanga", districtId: "dist-faridpur", name: "Bhanga Junction", banglaName: "ভাঙ্গা জংশন", slug: "bhanga" },
  { id: "area-goalchamot", districtId: "dist-faridpur", name: "Goalchamot", banglaName: "গোয়ালচামট", slug: "goalchamot" },
  { id: "area-boalmari", districtId: "dist-faridpur", name: "Boalmari", banglaName: "বোয়ালমারী", slug: "boalmari" },

  // Gopalganj Areas
  { id: "area-gopalganj-sadar", districtId: "dist-gopalganj", name: "Gopalganj Sadar", banglaName: "গোপালগঞ্জ সদর", slug: "gopalganj-sadar" },
  { id: "area-tungipara", districtId: "dist-gopalganj", name: "Tungipara", banglaName: "টুঙ্গিপাড়া", slug: "tungipara" },
  { id: "area-kotalipara", districtId: "dist-gopalganj", name: "Kotalipara", banglaName: "কোটালীপাড়া", slug: "kotalipara" },
  { id: "area-kashiani", districtId: "dist-gopalganj", name: "Kashiani", banglaName: "কাশিয়ানী", slug: "kashiani" },

  // Madaripur Areas
  { id: "area-madaripur-sadar", districtId: "dist-madaripur", name: "Madaripur Sadar", banglaName: "মাদারীপুর সদর", slug: "madaripur-sadar" },
  { id: "area-shibchar", districtId: "dist-madaripur", name: "Shibchar (Padma Bridge)", banglaName: "শিবচর (পদ্মা সেতু)", slug: "shibchar" },
  { id: "area-kalkini", districtId: "dist-madaripur", name: "Kalkini", banglaName: "কালকিনি", slug: "kalkini" },
  { id: "area-tekerhat", districtId: "dist-madaripur", name: "Tekerhat", banglaName: "টেকেরহাট", slug: "tekerhat" },

  // Rajbari Areas
  { id: "area-rajbari-sadar", districtId: "dist-rajbari", name: "Rajbari Sadar", banglaName: "রাজবাড়ী সদর", slug: "rajbari-sadar" },
  { id: "area-daulatdia", districtId: "dist-rajbari", name: "Daulatdia Ghat", banglaName: "দৌলতদিয়া ঘাট", slug: "daulatdia" },
  { id: "area-goalanda", districtId: "dist-rajbari", name: "Goalanda", banglaName: "গোয়ালন্দ", slug: "goalanda" },
  { id: "area-pangsha", districtId: "dist-rajbari", name: "Pangsha", banglaName: "পাংশা", slug: "pangsha" },

  // Shariatpur Areas
  { id: "area-shariatpur-sadar", districtId: "dist-shariatpur", name: "Shariatpur Sadar", banglaName: "শরীয়তপুর সদর", slug: "shariatpur-sadar" },
  { id: "area-janjira", districtId: "dist-shariatpur", name: "Janjira (Padma Bridge)", banglaName: "জাজিরা (পদ্মা সেতু)", slug: "janjira" },
  { id: "area-naria", districtId: "dist-shariatpur", name: "Naria", banglaName: "নড়িয়া", slug: "naria" },
  { id: "area-damudya", districtId: "dist-shariatpur", name: "Damudya", banglaName: "ডামুড্যা", slug: "damudya" },

  // Chattogram Areas
  { id: "area-agrabad", districtId: "dist-chattogram", name: "Agrabad", banglaName: "আগ্রাবাদ", slug: "agrabad" },
  { id: "area-gec", districtId: "dist-chattogram", name: "GEC Circle", banglaName: "জিইসি মোড়", slug: "gec-circle" },
  { id: "area-nasirabad", districtId: "dist-chattogram", name: "Nasirabad", banglaName: "নাসিরাবাদ", slug: "nasirabad" },
  { id: "area-chawkbazar-ctg", districtId: "dist-chattogram", name: "Chawkbazar", banglaName: "চকবাজার", slug: "chawkbazar-ctg" },
  { id: "area-khulshi", districtId: "dist-chattogram", name: "Khulshi", banglaName: "খুলশী", slug: "khulshi" },
  { id: "area-halishahar", districtId: "dist-chattogram", name: "Halishahar", banglaName: "হালিশহর", slug: "halishahar" },
  { id: "area-panchlaish", districtId: "dist-chattogram", name: "Panchlaish", banglaName: "পাঁচলাইশ", slug: "panchlaish" },
  { id: "area-patenga", districtId: "dist-chattogram", name: "Patenga", banglaName: "পতেঙ্গা", slug: "patenga" },
  { id: "area-andarkilla", districtId: "dist-chattogram", name: "Andarkilla", banglaName: "আন্দরকিল্লা", slug: "andarkilla" },
  { id: "area-kotwali-ctg", districtId: "dist-chattogram", name: "Kotwali", banglaName: "কোতোয়ালী", slug: "kotwali-ctg" },
  { id: "area-bahaddarhat", districtId: "dist-chattogram", name: "Bahaddarhat", banglaName: "বহদ্দারহাট", slug: "bahaddarhat" },
  { id: "area-muradpur", districtId: "dist-chattogram", name: "Muradpur", banglaName: "মুরাদপুর", slug: "muradpur" },

  // Cox's Bazar Areas
  { id: "area-coxsbazar-sea", districtId: "dist-coxsbazar", name: "Cox's Bazar Beach", banglaName: "কক্সবাজার সমুদ্র সৈকত", slug: "coxsbazar-beach" },
  { id: "area-coxsbazar-sadar", districtId: "dist-coxsbazar", name: "Cox's Bazar Sadar", banglaName: "কক্সবাজার সদর (ঝাউতলা)", slug: "coxsbazar-sadar" },
  { id: "area-laboni", districtId: "dist-coxsbazar", name: "Laboni Point", banglaName: "লাবণী পয়েন্ট", slug: "laboni-point" },
  { id: "area-inani", districtId: "dist-coxsbazar", name: "Inani Marine Drive", banglaName: "ইনানী মেরিন ড্রাইভ", slug: "inani-marine-drive" },
  { id: "area-teknaf", districtId: "dist-coxsbazar", name: "Teknaf", banglaName: "টেকনাফ", slug: "teknaf" },

  // Cumilla Areas
  { id: "area-kandirpar", districtId: "dist-cumilla", name: "Kandirpar", banglaName: "কান্দিরপাড়", slug: "kandirpar" },
  { id: "area-shasongacha", districtId: "dist-cumilla", name: "Shasongacha", banglaName: "শাসনগাছা", slug: "shasongacha" },
  { id: "area-paduar-bazar", districtId: "dist-cumilla", name: "Paduar Bazar Biswa Road", banglaName: "পদুয়ার বাজার বিশ্বরোড", slug: "paduar-bazar" },
  { id: "area-kotbari", districtId: "dist-cumilla", name: "Kotbari / Shalban Vihara", banglaName: "কোটবাড়ি / শালবন বিহার", slug: "kotbari" },
  { id: "area-laksam", districtId: "dist-cumilla", name: "Laksam Junction", banglaName: "লাকসাম জংশন", slug: "laksam" },
  { id: "area-daudkandi", districtId: "dist-cumilla", name: "Daudkandi", banglaName: "দাউদকান্দি", slug: "daudkandi" },

  // Feni Areas
  { id: "area-mohipal", districtId: "dist-feni", name: "Mohipal Flyover", banglaName: "মহিপাল ফ্লাইওভার মোড়", slug: "mohipal" },
  { id: "area-trunk-road", districtId: "dist-feni", name: "Trunk Road", banglaName: "ট্রাঙ্ক রোড", slug: "trunk-road-feni" },
  { id: "area-feni-sadar", districtId: "dist-feni", name: "Feni Sadar", banglaName: "ফেনী সদর", slug: "feni-sadar" },
  { id: "area-chhagalnaiya", districtId: "dist-feni", name: "Chhagalnaiya", banglaName: "ছাগলনাইয়া", slug: "chhagalnaiya" },

  // Brahmanbaria Areas
  { id: "area-bb-sadar", districtId: "dist-brahmanbaria", name: "Brahmanbaria Sadar", banglaName: "ব্রাহ্মণবাড়িয়া সদর", slug: "bb-sadar" },
  { id: "area-kautoli", districtId: "dist-brahmanbaria", name: "Kautoli", banglaName: "কাউতলী", slug: "kautoli" },
  { id: "area-sarail", districtId: "dist-brahmanbaria", name: "Sarail Biswa Road", banglaName: "সরাইল বিশ্বরোড", slug: "sarail" },
  { id: "area-akhaura", districtId: "dist-brahmanbaria", name: "Akhaura", banglaName: "আখাউড়া", slug: "akhaura" },

  // Noakhali Areas
  { id: "area-maijdee", districtId: "dist-noakhali", name: "Maijdee Court", banglaName: "মাইজদী কোর্ট", slug: "maijdee" },
  { id: "area-sonapur", districtId: "dist-noakhali", name: "Sonapur Zero Point", banglaName: "সোনাপুর জিরো পয়েন্ট", slug: "sonapur" },
  { id: "area-chowmuhani", districtId: "dist-noakhali", name: "Chowmuhani", banglaName: "চৌমুহনী", slug: "chowmuhani" },
  { id: "area-begumganj", districtId: "dist-noakhali", name: "Begumganj", banglaName: "বেগমগঞ্জ", slug: "begumganj" },

  // Lakshmipur Areas
  { id: "area-lakshmipur-sadar", districtId: "dist-lakshmipur", name: "Lakshmipur Sadar", banglaName: "লক্ষ্মীপুর সদর", slug: "lakshmipur-sadar" },
  { id: "area-uttar-temuhani", districtId: "dist-lakshmipur", name: "Uttar Temuhani", banglaName: "উত্তর তেমুহনী", slug: "uttar-temuhani" },
  { id: "area-ramganj", districtId: "dist-lakshmipur", name: "Ramganj", banglaName: "রামগঞ্জ", slug: "ramganj" },
  { id: "area-raypur", districtId: "dist-lakshmipur", name: "Raypur", banglaName: "রায়পুর", slug: "raypur" },

  // Chandpur Areas
  { id: "area-chandpur-ghat", districtId: "dist-chandpur", name: "Chandpur Launch Ghat", banglaName: "চাঁদপুর সদর লঞ্চঘাট", slug: "chandpur-launch-ghat" },
  { id: "area-nazirpara", districtId: "dist-chandpur", name: "Nazirpara", banglaName: "নাজিরপাড়া", slug: "nazirpara" },
  { id: "area-babuhat", districtId: "dist-chandpur", name: "Babuhat", banglaName: "বাবুরহাট", slug: "babuhat" },
  { id: "area-hajiganj", districtId: "dist-chandpur", name: "Hajiganj", banglaName: "হাজীগঞ্জ", slug: "hajiganj" },

  // Rangamati Areas
  { id: "area-tabalchhari", districtId: "dist-rangamati", name: "Tabalchhari", banglaName: "তবলছড়ি", slug: "tabalchhari" },
  { id: "area-reserve-bazar", districtId: "dist-rangamati", name: "Reserve Bazar", banglaName: "রিজার্ভ বাজার", slug: "reserve-bazar" },
  { id: "area-banarupa", districtId: "dist-rangamati", name: "Banarupa", banglaName: "বনরূপা", slug: "banarupa" },
  { id: "area-kaptai", districtId: "dist-rangamati", name: "Kaptai", banglaName: "কাপ্তাই", slug: "kaptai" },

  // Khagrachhari Areas
  { id: "area-pankhaiyapara", districtId: "dist-khagrachhari", name: "Pankhaiyapara", banglaName: "পানখাইয়া পাড়া", slug: "pankhaiyapara" },
  { id: "area-shapla-chottor-khag", districtId: "dist-khagrachhari", name: "Shapla Chottor", banglaName: "শাপলা চত্বর", slug: "shapla-chottor-khag" },
  { id: "area-khagrachhari-sadar", districtId: "dist-khagrachhari", name: "Khagrachhari Sadar", banglaName: "খাগড়াছড়ি সদর", slug: "khagrachhari-sadar" },
  { id: "area-sajek-valley", districtId: "dist-khagrachhari", name: "Sajek Valley", banglaName: "সাজেক ভ্যালি", slug: "sajek-valley" },

  // Bandarban Areas
  { id: "area-bandarban-sadar", districtId: "dist-bandarban", name: "Bandarban Sadar", banglaName: "বান্দরবান সদর", slug: "bandarban-sadar" },
  { id: "area-member-para", districtId: "dist-bandarban", name: "Member Para", banglaName: "মেম্বার পাড়া", slug: "member-para" },
  { id: "area-balaghata", districtId: "dist-bandarban", name: "Balaghata", banglaName: "বালাঘাটা", slug: "balaghata" },
  { id: "area-ruma", districtId: "dist-bandarban", name: "Ruma", banglaName: "রুমা", slug: "ruma" },

  // Sylhet Areas
  { id: "area-zindabazar", districtId: "dist-sylhet", name: "Zindabazar", banglaName: "জিন্দাবাজার", slug: "zindabazar" },
  { id: "area-amberkhana", districtId: "dist-sylhet", name: "Amberkhana", banglaName: "আম্বারখানা", slug: "amberkhana" },
  { id: "area-subidbazar", districtId: "dist-sylhet", name: "Subidbazar", banglaName: "সুবিদবাজার", slug: "subidbazar" },
  { id: "area-upashahar-sylhet", districtId: "dist-sylhet", name: "Shahjalal Upashahar", banglaName: "শাহজালাল উপশহর", slug: "shahjalal-upashahar" },
  { id: "area-bandarbazar", districtId: "dist-sylhet", name: "Bandar Bazar", banglaName: "বন্দরবাজার", slug: "bandarbazar" },
  { id: "area-shibganj-sylhet", districtId: "dist-sylhet", name: "Shibganj", banglaName: "শিবগঞ্জ", slug: "shibganj" },
  { id: "area-kumarpara", districtId: "dist-sylhet", name: "Kumarpara", banglaName: "কুমারপাড়া", slug: "kumarpara" },
  { id: "area-lamabazar", districtId: "dist-sylhet", name: "Lama Bazar", banglaName: "লামাবাজার", slug: "lamabazar" },
  { id: "area-kadamtoli", districtId: "dist-sylhet", name: "Kadamtoli", banglaName: "কদমতলী", slug: "kadamtoli" },
  { id: "area-chowhatta", districtId: "dist-sylhet", name: "Chowhatta", banglaName: "চৌহাট্টা", slug: "chowhatta" },
  { id: "area-tilagarh", districtId: "dist-sylhet", name: "Tilagarh", banglaName: "টিলাগড়", slug: "tilagarh" },

  // Moulvibazar Areas
  { id: "area-kusumbag", districtId: "dist-moulvibazar", name: "Kusumbag More", banglaName: "কুসুমবাগ মোড়", slug: "kusumbag" },
  { id: "area-sreemangal", districtId: "dist-moulvibazar", name: "Sreemangal (Tea Zone)", banglaName: "শ্রীমঙ্গল (চা বাগান)", slug: "sreemangal" },
  { id: "area-moulvibazar-sadar", districtId: "dist-moulvibazar", name: "Moulvibazar Sadar", banglaName: "মৌলভীবাজার সদর", slug: "moulvibazar-sadar" },
  { id: "area-kamalganj", districtId: "dist-moulvibazar", name: "Kamalganj", banglaName: "কমলগঞ্জ", slug: "kamalganj" },
  { id: "area-kulaura", districtId: "dist-moulvibazar", name: "Kulaura Junction", banglaName: "কুলাউড়া জংশন", slug: "kulaura" },

  // Habiganj Areas
  { id: "area-habiganj-sadar", districtId: "dist-habiganj", name: "Habiganj Sadar", banglaName: "হবিগঞ্জ সদর", slug: "habiganj-sadar" },
  { id: "area-court-station", districtId: "dist-habiganj", name: "Court Station Road", banglaName: "কোর্ট স্টেশন রোড", slug: "court-station" },
  { id: "area-shaistaganj", districtId: "dist-habiganj", name: "Shaistaganj Junction", banglaName: "শায়েস্তাগঞ্জ জংশন", slug: "shaistaganj" },
  { id: "area-madhabpur", districtId: "dist-habiganj", name: "Madhabpur", banglaName: "মাধবপুর", slug: "madhabpur" },
  { id: "area-chunarughat", districtId: "dist-habiganj", name: "Chunarughat", banglaName: "চুনারুঘাট", slug: "chunarughat" },

  // Sunamganj Areas
  { id: "area-sunamganj-sadar", districtId: "dist-sunamganj", name: "Sunamganj Sadar", banglaName: "সুনামগঞ্জ সদর", slug: "sunamganj-sadar" },
  { id: "area-hasannagar", districtId: "dist-sunamganj", name: "Hasannagar", banglaName: "হাসননগর", slug: "hasannagar" },
  { id: "area-puran-busstand", districtId: "dist-sunamganj", name: "Puran Bus Stand", banglaName: "পুরান বাসস্ট্যান্ড", slug: "puran-bus-stand" },
  { id: "area-tanguar", districtId: "dist-sunamganj", name: "Tanguar Haor Road", banglaName: "টাঙ্গুয়ার হাওর রোড", slug: "tanguar-haor" },
  { id: "area-chhatak", districtId: "dist-sunamganj", name: "Chhatak", banglaName: "ছাতক", slug: "chhatak" },
  // Rajshahi Areas
  { id: "area-shahebbazar", districtId: "dist-rajshahi", name: "Shaheb Bazar", banglaName: "সাহেব বাজার", slug: "shaheb-bazar" },
  { id: "area-motihar", districtId: "dist-rajshahi", name: "Motihar", banglaName: "মতিহার", slug: "motihar" },
  { id: "area-boalia", districtId: "dist-rajshahi", name: "Boalia", banglaName: "বোয়ালিয়া", slug: "boalia" },
  { id: "area-rajpara", districtId: "dist-rajshahi", name: "Rajpara", banglaName: "রাজপাড়া", slug: "rajpara" },
  { id: "area-kazla", districtId: "dist-rajshahi", name: "Kazla", banglaName: "কাজলা", slug: "kazla" },
  { id: "area-upashahar-rajshahi", districtId: "dist-rajshahi", name: "Upashahar", banglaName: "উপশহর", slug: "upashahar-rajshahi" },
  { id: "area-laxmipur", districtId: "dist-rajshahi", name: "Laxmipur Medical More", banglaName: "লক্ষ্মীপুর মেডিকেল মোড়", slug: "laxmipur" },
  // Khulna Areas
  { id: "area-shibbari", districtId: "dist-khulna", name: "Shibbari", banglaName: "শিববাড়ি", slug: "shibbari" },
  { id: "area-daulatpur", districtId: "dist-khulna", name: "Daulatpur", banglaName: "দৌলতপুর", slug: "daulatpur" },
  { id: "area-khalishpur", districtId: "dist-khulna", name: "Khalishpur", banglaName: "খালিশপুর", slug: "khalishpur" },
  { id: "area-sonadanga", districtId: "dist-khulna", name: "Sonadanga", banglaName: "সোনাডাঙ্গা", slug: "sonadanga" },
  { id: "area-boyra", districtId: "dist-khulna", name: "Boyra", banglaName: "বয়রা", slug: "boyra" },
  { id: "area-kda-avenue", districtId: "dist-khulna", name: "KDA Avenue", banglaName: "কেডিএ এভিনিউ", slug: "kda-avenue" },
  { id: "area-dakbangla", districtId: "dist-khulna", name: "Dakbangla More", banglaName: "ডাকবাংলা মোড়", slug: "dakbangla-more" },
  // Barishal Areas
  { id: "area-sadar-barishal", districtId: "dist-barishal", name: "Sadar Road", banglaName: "সদর রোড", slug: "sadar-road-barishal" },
  { id: "area-nathullabad", districtId: "dist-barishal", name: "Nathullabad", banglaName: "নথুল্লাবাদ", slug: "nathullabad" },
  { id: "area-rupatoli", districtId: "dist-barishal", name: "Rupatoli", banglaName: "রূপাতলী", slug: "rupatoli" },
  { id: "area-chandmari", districtId: "dist-barishal", name: "Chandmari", banglaName: "চাঁদমারী", slug: "chandmari" },
  { id: "area-c-and-b-road", districtId: "dist-barishal", name: "C&B Road", banglaName: "সিঅ্যান্ডবি রোড", slug: "c-and-b-road" },
  { id: "area-band-road", districtId: "dist-barishal", name: "Band Road", banglaName: "বান্দ রোড", slug: "band-road" },
  // Rangpur Areas
  { id: "area-jahajcompany", districtId: "dist-rangpur", name: "Jahaj Company More", banglaName: "জাহাজ কোম্পানি মোড়", slug: "jahaj-company-more" },
  { id: "area-dhap", districtId: "dist-rangpur", name: "Dhap Medical More", banglaName: "ধাপ মেডিকেল মোড়", slug: "dhap" },
  { id: "area-payra-chottor", districtId: "dist-rangpur", name: "Payra Chottor", banglaName: "পায়রা চত্বর", slug: "payra-chottor" },
  { id: "area-kamarpara", districtId: "dist-rangpur", name: "Kamarpara", banglaName: "কামারপাড়া", slug: "kamarpara" },
  { id: "area-radhaballav", districtId: "dist-rangpur", name: "Radhaballav", banglaName: "রাধা বল্লভ", slug: "radhaballav" },
  { id: "area-lalbagh-rangpur", districtId: "dist-rangpur", name: "Lalbagh Rangpur", banglaName: "লালবাগ রংপুর", slug: "lalbagh-rangpur" },
  // Mymensingh Areas
  { id: "area-ganginarpar", districtId: "dist-mymensingh", name: "Ganginarpar", banglaName: "গাঙ্গিনারপাড়", slug: "ganginarpar" },
  { id: "area-charpara", districtId: "dist-mymensingh", name: "Charpara Medical More", banglaName: "চরপাড়া মেডিকেল মোড়", slug: "charpara" },
  { id: "area-notunbazar-mym", districtId: "dist-mymensingh", name: "Notun Bazar", banglaName: "নতুন বাজার", slug: "notunbazar-mym" },
  { id: "area-townhall-mym", districtId: "dist-mymensingh", name: "Town Hall", banglaName: "টাউন হল", slug: "townhall-mym" },
  { id: "area-shombhuganj", districtId: "dist-mymensingh", name: "Shombhuganj", banglaName: "শম্ভুগঞ্জ", slug: "shombhuganj" },
  { id: "area-bridge-more", districtId: "dist-mymensingh", name: "Bridge More", banglaName: "ব্রিজ মোড়", slug: "bridge-more" },
];

export const initialCategories: Category[] = [
  { id: "cat-hospital", name: "Hospital & Medical", banglaName: "হাসপাতাল", slug: "hospital", icon: "Hospital", description: "Government and private hospitals, 24/7 emergency care" },
  { id: "cat-pharmacy", name: "Pharmacy & Medicine", banglaName: "ফার্মেসি", slug: "pharmacy", icon: "Pill", description: "Medicine stores, 24/7 pharmacies, dispensaries" },
  { id: "cat-mall", name: "Shopping Mall", banglaName: "শপিং মল", slug: "mall", icon: "ShoppingBag", description: "Modern multi-storey shopping complexes" },
  { id: "cat-police", name: "Police Station (Thana)", banglaName: "পুলিশ ও থানা", slug: "police", icon: "ShieldAlert", description: "Police stations, thana emergency service, 999 hotline" },
  { id: "cat-fire", name: "Fire Service Station", banglaName: "ফায়ার সার্ভিস", slug: "fire-service", icon: "Flame", description: "Fire rescue stations and emergency civil defence" },
  { id: "cat-market", name: "Market & Bazar", banglaName: "মার্কেট", slug: "market", icon: "ShoppingCart", description: "Traditional bazars and kacha bazars" },
  { id: "cat-govt", name: "Government Office & Public Service", banglaName: "সরকারি দপ্তর ও জনসেবা", slug: "govt", icon: "Building2", description: "Passport offices, BRTA, City Corporations, Ministries, NID wings" },
  { id: "cat-service", name: "Service & Care Center", banglaName: "সার্ভিস সেন্টার ও রিপেয়ার", slug: "service", icon: "Wrench", description: "Mobile brand service, electronics care, vehicle repairs" },
  { id: "cat-electronics", name: "Electronics & Mobile", banglaName: "ইলেকট্রনিক্স", slug: "electronics", icon: "Smartphone", description: "Mobile phone, computer, and appliance shops" },
  { id: "cat-grocery", name: "Grocery & Super Shop", banglaName: "মুদি দোকান", slug: "grocery", icon: "PackageCheck", description: "Neighborhood grocery and supershops" },
  { id: "cat-place", name: "Popular Place & Spot", banglaName: "ঘোরার স্থান ও আড্ডা", slug: "place", icon: "Compass", description: "Parks, promenades, hangout spots, and heritage places" },
  { id: "cat-heritage", name: "Tourist & Heritage Spot", banglaName: "দর্শনীয় স্থান ও পর্যটন", slug: "tourist", icon: "Landmark", description: "Historic forts, palaces, museums, lakes, gardens, and sightseeing" },
  { id: "cat-store", name: "General Shop", banglaName: "দোকান", slug: "shop", icon: "Store", description: "Local retail and variety stores" },
  { id: "cat-salon", name: "Salon & Parlour", banglaName: "সেলুন", slug: "salon", icon: "Scissors", description: "Hair cut, grooming, beauty salons" },
];

export const initialHolidays: Holiday[] = [
  { id: "hol-1", name: "Pohela Boishakh (Bengali New Year)", banglaName: "পহেলা বৈশাখ", date: "2026-04-14", year: 2026, isRecurring: true, description: "Celebration of the Bengali New Year" },
  { id: "hol-2", name: "Eid-ul-Fitr (Day 1)", banglaName: "ঈদুল ফিতর (১ম দিন)", date: "2026-03-21", year: 2026, isRecurring: false, description: "Major Muslim festival celebration" },
  { id: "hol-3", name: "Eid-ul-Fitr (Day 2)", banglaName: "ঈদুল ফিতর (২য় দিন)", date: "2026-03-22", year: 2026, isRecurring: false, description: "Second day of Eid celebration" },
  { id: "hol-4", name: "Eid-ul-Fitr (Day 3)", banglaName: "ঈদুল ফিতর (৩য় দিন)", date: "2026-03-23", year: 2026, isRecurring: false, description: "Third day of Eid celebration" },
  { id: "hol-5", name: "Eid-ul-Adha (Day 1)", banglaName: "ঈদুল আজহা (১ম দিন)", date: "2026-05-27", year: 2026, isRecurring: false, description: "Feast of Sacrifice" },
  { id: "hol-6", name: "Independence Day", banglaName: "স্বাধীনতা দিবস", date: "2026-03-26", year: 2026, isRecurring: true, description: "National Independence Day" },
  { id: "hol-7", name: "Victory Day", banglaName: "বিজয় দিবস", date: "2026-12-16", year: 2026, isRecurring: true, description: "National Victory Day" },
  { id: "hol-8", name: "International Mother Language Day", banglaName: "আন্তর্জাতিক মাতৃভাষা দিবস", date: "2026-02-21", year: 2026, isRecurring: true, description: "Shahid Dibosh" },
  { id: "hol-9", name: "May Day", banglaName: "মে দিবস", date: "2026-05-01", year: 2026, isRecurring: true, description: "International Workers' Day" },
];

// Helper to generate full weekly standard opening hours
export function generateWeeklyHours(
  businessId: string,
  config: {
    weekdays: { open: string; close: string; isClosed?: boolean };
    friday?: { open: string; close: string; isClosed?: boolean; note?: string };
    saturday?: { open: string; close: string; isClosed?: boolean };
  }
): OpeningHourSlot[] {
  const result: OpeningHourSlot[] = [];
  // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  const days = [0, 1, 2, 3, 4, 5, 6];

  for (const day of days) {
    if (day === 5 && config.friday) {
      result.push({
        id: `hour-${businessId}-${day}-1`,
        businessId,
        dayOfWeek: day,
        isClosed: !!config.friday.isClosed,
        openTime: config.friday.open,
        closeTime: config.friday.close,
        slotNumber: 1,
        note: config.friday.note || "Friday special schedule",
      });
    } else if (day === 6 && config.saturday) {
      result.push({
        id: `hour-${businessId}-${day}-1`,
        businessId,
        dayOfWeek: day,
        isClosed: !!config.saturday.isClosed,
        openTime: config.saturday.open,
        closeTime: config.saturday.close,
        slotNumber: 1,
      });
    } else {
      result.push({
        id: `hour-${businessId}-${day}-1`,
        businessId,
        dayOfWeek: day,
        isClosed: !!config.weekdays.isClosed,
        openTime: config.weekdays.open,
        closeTime: config.weekdays.close,
        slotNumber: 1,
      });
    }
  }

  return result;
}

// 24/7 Hours Generator
export function generate24x7Hours(businessId: string): OpeningHourSlot[] {
  return [0, 1, 2, 3, 4, 5, 6].map((day) => ({
    id: `hour-${businessId}-${day}-1`,
    businessId,
    dayOfWeek: day,
    isClosed: false,
    openTime: "00:00",
    closeTime: "23:59",
    slotNumber: 1,
    note: "Open 24 Hours / ২৪ ঘণ্টা খোলা",
  }));
}

// Bank Hours Generator (Sunday-Thursday 10:00 - 16:00, Friday/Saturday Closed)
export function generateBankHours(businessId: string): OpeningHourSlot[] {
  const slots: OpeningHourSlot[] = [];
  for (let day = 0; day <= 6; day++) {
    const isWeekend = day === 5 || day === 6; // Fri or Sat
    slots.push({
      id: `hour-${businessId}-${day}-1`,
      businessId,
      dayOfWeek: day,
      isClosed: isWeekend,
      openTime: isWeekend ? undefined : "10:00",
      closeTime: isWeekend ? undefined : "16:00",
      slotNumber: 1,
      note: isWeekend ? "Weekend Closed" : "Banking hours (Cash till 3:30 PM)",
    });
  }
  return slots;
}

// Corporate Office Hours (Sunday-Thursday 09:00 - 18:00, Friday/Saturday Closed)
export function generateOfficeHours(businessId: string): OpeningHourSlot[] {
  const slots: OpeningHourSlot[] = [];
  for (let day = 0; day <= 6; day++) {
    const isWeekend = day === 5 || day === 6; // Friday & Saturday
    slots.push({
      id: `hour-${businessId}-${day}-1`,
      businessId,
      dayOfWeek: day,
      isClosed: isWeekend,
      openTime: isWeekend ? undefined : "09:00",
      closeTime: isWeekend ? undefined : "18:00",
      slotNumber: 1,
      note: isWeekend ? "Weekend Official Closure (সাপ্তাহিক ছুটি)" : "Official Working Hours (সকাল ৯:০০ – সন্ধ্যা ৬:০০)",
    });
  }
  return slots;
}

// Public Place & Park Hours (Every day 06:00 - 22:00)
export function generateParkHours(businessId: string): OpeningHourSlot[] {
  const slots: OpeningHourSlot[] = [];
  for (let day = 0; day <= 6; day++) {
    slots.push({
      id: `hour-${businessId}-${day}-1`,
      businessId,
      dayOfWeek: day,
      isClosed: false,
      openTime: "06:00",
      closeTime: "22:00",
      slotNumber: 1,
      note: "Open Daily for Public Walk & Sightseeing (সকাল ৬:০০ – রাত ১০:০০)",
    });
  }
  return slots;
}

// Transit & Fare Guide Generator for Bangladesh Places
export function getTransitGuide(businessId: string, areaId: string, categoryId: string): TransitInfo {
  // 1. Specific top landmarks
  if (businessId === "biz-newmarket-dhaka") {
    return {
      busStops: "নিউ মার্কেট ওভারব্রিজ / নীলক্ষেত মোড়",
      metroStation: "ঢাকা বিশ্ববিদ্যালয় বা সচিবালয় স্টেশন (নেমে রিকশায় ৩০ টাকা)",
      popularBuses: "বিহঙ্গ, বিকাশ, ঠিকানা, মিরপুর লিংক, তানজিল, ভিআইপি",
      busFare: "৳২০ – ৳৪০",
      cngFare: "৳২৫০ – ৳৪০০",
      lastMileTransit: "বাস থেকে নেমে ওভারব্রিজ পার হয়ে সরাসরি ১ নং বা ২ নং গেট দিয়ে ঢুকবেন। কোনো রিকশায় ওঠার প্রয়োজন নেই।",
      directionTips: "মিরপুর বা উত্তরা থেকে বাসে এলে সোজা নিউ মার্কেট স্টপেজে নামবেন। গুলিস্তান থেকে এলে আজিমপুর বা নীলক্ষেতগামী বাসে আসবেন।",
    };
  }

  if (businessId === "biz-bashundhara-city") {
    return {
      busStops: "পান্থপথ সিগন্যাল / কারওয়ান বাজার মোড়",
      metroStation: "কারওয়ান বাজার মেট্রো স্টেশন (সোজা হেঁটে ৫ মিনিট)",
      popularBuses: "তরঙ্গ প্লাস, বোরাক, শুভযাত্রা, ৮ নম্বর, বিকল্প অটো",
      busFare: "৳১৫ – ৳৩৫",
      cngFare: "৳১৫০ – ৳৩০০",
      lastMileTransit: "কারওয়ান বাজার মোড় বা মেট্রো স্টেশন থেকে সোজা পশ্চিম দিকে হেঁটে ৫ মিনিটেই মলের গেট। রিকশায় ২০ টাকা ভাড়া।",
      directionTips: "সোনারগাঁও হোটেলের পাশ দিয়ে পান্থপথ রোডে ঢুকে ঠিক বামেই সুবিশাল মল।",
    };
  }

  if (businessId === "biz-dhaka-medical-college-hospital-dmch") {
    return {
      busStops: "চাঁনখারপুল মোড় / বকশীবাজার / শহীদ মিনার মোড়",
      metroStation: "ঢাকা বিশ্ববিদ্যালয় মেট্রো স্টেশন (১ কিমি দূরে, রিকশায় ২৫ টাকা)",
      popularBuses: "তানজিল, মিডলাইন, বাহন, দেওয়ান, স্কাইলাইন",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "চাঁনখারপুল বা বকশীবাজার মোড়ে বাস থেকে নেমে রিকশায় ২০ টাকা দিয়ে জরুরি টিকিট কাউন্টারের সামনে নামা যায়। হেঁটে ৫ মিনিট।",
      directionTips: "জরুরি রোগী নিয়ে এলে গুলিস্তান বা চাঁনখারপুল ফ্লাইওভার দিয়ে দ্রুত পৌঁছানো যায়।",
    };
  }

  if (businessId === "biz-dhaka-university") {
    return {
      busStops: "টিএসসি চত্বর / নীলক্ষেত মোড় / শাহবাগ",
      metroStation: "সরাসরি ঢাকা বিশ্ববিদ্যালয় মেট্রো স্টেশন (টিএসসিতে)",
      popularBuses: "বিহঙ্গ, দেওয়ান, মিডলাইন, স্বাধীন, বিকল্প",
      busFare: "৳১৫ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "মেট্রোরেলে এলে সরাসরি টিএসসি চত্বরে নামবেন। কোনো রিকশা লাগবে না। নীলক্ষেতে নামলে ক্যাম্পাসে রিকশা ভাড়া ১৫-২০ টাকা।",
      directionTips: "মেট্রোরেল হলো ঢাকা বিশ্ববিদ্যালয়ে আসার সবচেয়ে দ্রুত ও জ্যামমুক্ত মাধ্যম।",
    };
  }

  if (businessId === "biz-buet") {
    return {
      busStops: "পলাশী মোড় / নীলক্ষেত মোড়",
      metroStation: "ঢাকা বিশ্ববিদ্যালয় মেট্রো স্টেশন (টিএসসি থেকে রিকশায় ২০ টাকা)",
      popularBuses: "বিহঙ্গ, দেওয়ান, তানজিল, বিকাশ",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "পলাশী মোড়ে বাস থেকে নেমে হেঁটে ২ মিনিটেই বুয়েটের অডিটোরিয়াম ও ক্যাফেটেরিয়া। অন্য গাড়িতে ওঠার প্রয়োজন নেই।",
      directionTips: "আজিমপুর বা নীলক্ষেত হয়ে পলাশী মোড়ে প্রবেশ করুন।",
    };
  }

  if (businessId === "biz-hatirjheel") {
    return {
      busStops: "এফডিসি মোড় / রামপুরা ব্রিজ / মধুবাগ",
      popularBuses: "তরঙ্গ প্লাস, রাইদা, তুরাগ, অনাবিল",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳১৫০ – ৳৩০০",
      lastMileTransit: "এফডিসি বা রামপুরায় বাস থেকে নেমে হাতিরঝিলের চক্রাকার এসি বাস (ভাড়া ৳১৫-৳৩০) অথবা ওয়াটার ট্যাক্সি (বোট ভাড়া ৳৩০)।",
      directionTips: "কারওয়ান বাজার বা রামপুরা থেকে সরাসরি হাতিরঝিলে নামা যায়।",
    };
  }

  if (businessId === "biz-gphouse") {
    return {
      busStops: "বসুন্ধরা মেইন গেট / কুড়িল বিশ্বরোড",
      popularBuses: "অনাবিল, রাইদা, তুরাগ, ভিক্টর, বসুমতি",
      busFare: "৳২৫ – ৳৪৫",
      cngFare: "৳৩০০ – ৳৪৫০",
      lastMileTransit: "কুড়িল বা বসুন্ধরা মেইন গেটে বাস থেকে নেমে রিকশা বা সিএনজি নিতে হবে, জিপি হাউজ পর্যন্ত ভাড়া ৩০-৪০ টাকা।",
      directionTips: "এয়ারপোর্ট রোড বা কুড়িল ফ্লাইওভার পার হয়ে বসুন্ধরা গেটে নামুন।",
    };
  }

  if (businessId === "biz-lalbagh-fort") {
    return {
      busStops: "আজিমপুর বাস স্ট্যান্ড / লালবাগ কেল্লার মোড়",
      metroStation: "ঢাকা বিশ্ববিদ্যালয় স্টেশন (নেমে রিকশায় ৩৫ টাকা)",
      popularBuses: "আজমিরী গ্লোরি, শিকড়, বিকাশ",
      busFare: "৳২৫ – ৳৪০",
      cngFare: "৳২৫০ – ৳৪০০",
      lastMileTransit: "আজিমপুর বাস স্ট্যান্ডে নামার পর রিকশা ছাড়া কেল্লায় যাওয়া কঠিন। আজিমপুর থেকে লালবাগ কেল্লার গেট পর্যন্ত রিকশা ভাড়া ২৫-৩০ টাকা।",
      directionTips: "আজিমপুর কবরস্থানের পাশ দিয়ে কেল্লার রাস্তা সোজা চলে গেছে।",
    };
  }

  if (businessId === "biz-rabindra-sarobar") {
    return {
      busStops: "জিগাতলা বাস স্ট্যান্ড / কলাবাগান সোবহানবাগ",
      popularBuses: "বিকাশ, মিডলাইন, তরঙ্গ প্লাস, ভিআইপি",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "জিগাতলা বাস স্ট্যান্ডে নেমে সোজা রোড ৮/এ দিয়ে হেঁটে ৩ মিনিটেই রবীন্দ্র সরোবর মুক্তমঞ্চ। রিকশায় ২০ টাকা।",
      directionTips: "ধানমন্ডি লেকের ৮/এ রোডে অবস্থিত।",
    };
  }

  if (businessId === "biz-sultans-dine" || businessId === "biz-kacchi-bhai") {
    return {
      busStops: "ধানমন্ডি ২৭ / জিগাতলা / শংকর",
      popularBuses: "বিকাশ, মিরপুর লিংক, তরঙ্গ প্লাস, ভিআইপি",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳১৮০ – ৳৩০০",
      lastMileTransit: "সাতমসজিদ রোডের বাসে নামলে ঠিক সামনেই নামবেন। মিরপুর রোডের বাসে নামলে সোবহানবাগে নেমে রিকশায় ২০ টাকা।",
      directionTips: "সাতমসজিদ রোডের মূল খাবারের গলিতে অবস্থিত।",
    };
  }

  if (businessId === "biz-square-hospital") {
    return {
      busStops: "পান্থপথ সিগন্যাল / রাসেল স্কয়ার / শুক্রাবাদ",
      metroStation: "কারওয়ান বাজার স্টেশন (নেমে রিকশায় ২৫ টাকা বা হেঁটে ৮ মিনিট)",
      popularBuses: "বিকাশ, তরঙ্গ প্লাস, ভিআইপি, বোরাক, মিরপুর সুপার",
      busFare: "৳১৫ – ৳৩৫",
      cngFare: "৳১৫০ – ৳৩০০",
      lastMileTransit: "রাসেল স্কয়ার বা শুক্রাবাদ মোড়ে বাস থেকে নেমে সোজা হেঁটে ২ মিনিটেই স্কয়ার হাসপাতালের জরুরি গেট। অন্য কোনো গাড়িতে ওঠার প্রয়োজন নেই।",
      directionTips: "পান্থপথ প্রধান সড়কের ঠিক উত্তর পাশে সুবিশাল হাসপাতাল কমপ্লেক্স।",
    };
  }

  if (businessId === "biz-evercare-hospital") {
    return {
      busStops: "বসুন্ধরা আবাসিক গেট / কুড়িল বিশ্বরোড",
      popularBuses: "অনাবিল, রাইদা, তুরাগ, ভিক্টর, বসুমতি",
      busFare: "৳২৫ – ৳৪৫",
      cngFare: "৳৩০০ – ৳৫০০",
      lastMileTransit: "কুড়িল বা বসুন্ধরা মেইন গেট থেকে হাসপাতালটি কিছুটা ভেতরে (ব্লক-ই)। গেট থেকে সিএনজি বা ব্যাটারি অটোরিকশা নিতে হবে, ভাড়া ৪০-৫০ টাকা।",
      directionTips: "কুড়িল ফ্লাইওভার পার হয়ে বসুন্ধরা মেইন এভিনিউ ধরে সোজা ভেতরে যেতে হবে।",
    };
  }

  if (businessId === "biz-bkash-headquarters") {
    return {
      busStops: "বাংলামোটর মোড় / সোনারগাঁও মোড়",
      metroStation: "শাহবাগ বা কারওয়ান বাজার মেট্রো স্টেশন (নেমে রিকশায় ২০ টাকা)",
      popularBuses: "তরঙ্গ প্লাস, বিহঙ্গ, শিকড়, বিকল্প, ভিআইপি",
      busFare: "৳১৫ – ৳৩৫",
      cngFare: "৳১৫০ – ৳৩০০",
      lastMileTransit: "বাংলামোটর মোড়ে বাস থেকে নেমে হাতিরপুলমুখী সি আর দত্ত রোডে হেঁটে ৩ মিনিটেই স্বাধীনতা টাওয়ার।",
      directionTips: "বীর উত্তম সি আর দত্ত রোডে অবস্থিত।",
    };
  }

  if (businessId === "biz-pathao-hq") {
    return {
      busStops: "মহাখালী আমতলী / গুলশান-১ গোলচত্বর",
      popularBuses: "রাইদা, অনাবিল, তুরাগ, প্রজাপতি, দেওয়ান",
      busFare: "৳২০ – ৳৪০",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "আমতলী বা গুলশান-১ মোড় থেকে রিকশায় ২০-২৫ টাকা ভাড়া অথবা লিঙ্ক রোড ধরে হেঁটে ৫ মিনিট।",
      directionTips: "মহাখালী-গুলশান লিঙ্ক রোডের শান্তিনিকেতনে অবস্থিত।",
    };
  }

  if (businessId === "biz-dhanmondi-thana") {
    return {
      busStops: "ধানমন্ডি ২৭ মোড় / জেনেটিক প্লাজা",
      popularBuses: "বিকাশ, মিডলাইন, তরঙ্গ, মিরপুর লিংক, প্রজাপতি",
      busFare: "৳১৫ – ৳৩০",
      cngFare: "৳১৫০ – ৳৩০০",
      lastMileTransit: "ধানমন্ডি ২৭ নম্বরে বাসে নেমে জেনেটিক প্লাজার পাশে হেঁটে ১-২ মিনিটেই থানা। অন্য গাড়িতে ওঠার প্রয়োজন নেই।",
      directionTips: "২৭ নম্বর প্রধান সড়কের প্রবেশমুখের কাছেই অবস্থিত।",
    };
  }

  if (businessId === "biz-fire-service-hq") {
    return {
      busStops: "ফুলবাড়িয়া বাস স্ট্যান্ড / গুলিস্তান গোলচত্বর",
      metroStation: "বাংলাদেশ সচিবালয় বা মতিঝিল মেট্রো স্টেশন (নেমে হেঁটে ৫-৭ মিনিট)",
      popularBuses: "আজমিরী, শিকড়, গাজীপুর পরিবহন, সাভার পরিবহন, ভিক্টর",
      busFare: "৳২০ – ৳৪৫",
      cngFare: "৳২০০ – ৳৪০০",
      lastMileTransit: "গুলিস্তান বা ফুলবাড়িয়া বাস টার্মিনালে নেমে সোজা হেঁটে ৩ মিনিটেই ফায়ার সার্ভিস হেডকোয়ার্টার কমপ্লেক্স।",
      directionTips: "ফুলবাড়িয়া রেলওয়ে ভবনের ঠিক বিপরীত দিকে সদর দপ্তর।",
    };
  }

  // 2. Area fallback
  if (areaId === "area-dhanmondi") {
    return {
      busStops: "ধানমন্ডি ২৭ / রাসেল স্কয়ার / সোবহানবাগ / জিগাতলা",
      popularBuses: "বিকাশ, তরঙ্গ প্লাস, মিডলাইন, প্রজাপতি",
      busFare: "৳২০ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "বাস থেকে নেমে নির্দিষ্ট রোডে যেতে রিকশায় ২০-৩০ টাকা ভাড়া লাগবে অথবা হেঁটে ৩-৫ মিনিট।",
      directionTips: "মিরপুর রোড বা সাতমসজিদ রোড দিয়ে সহজে যাতায়াত করা যায়।",
    };
  }

  if (areaId === "area-gulshan" || areaId === "area-banani") {
    return {
      busStops: "গুলশান-১ গোলচত্বর / কাকলী বাস স্ট্যান্ড",
      popularBuses: "তুরাগ, অনাবিল, রাইদা, ভিক্টর, দেওয়ান",
      busFare: "৳২৫ – ৳৪৫",
      cngFare: "৳২৫০ – ৳৪৫০",
      lastMileTransit: "গুলশান চত্বর থেকে হেঁটে ৩-৫ মিনিট অথবা রিকশায় ২৫-৩০ টাকা। হাতিরঝিল থেকে ওয়াটার ট্যাক্সিও ব্যবহার করতে পারেন।",
      directionTips: "মহাখালী বা প্রগতি সরণি হয়ে সহজে আসা যায়।",
    };
  }

  if (areaId === "area-uttara") {
    return {
      busStops: "উত্তরা রাজলক্ষ্মী / হাউজবিল্ডিং / আজমপুর",
      metroStation: "উত্তরা উত্তর বা সেন্টার মেট্রো স্টেশন",
      popularBuses: "এনা, এয়ারপোর্ট পরিবহন, বিকাশ, তুরাগ",
      busFare: "৳২০ – ৳৪৫",
      cngFare: "৳২৫০ – ৳৪৫০",
      lastMileTransit: "মেইন রোডের বাস বা মেট্রো স্টেশন থেকে নেমে সেক্টরের ভেতর যেতে রিকশায় ২০-৪০ টাকা ভাড়া লাগবে।",
      directionTips: "মেট্রোরেল অথবা এয়ারপোর্ট রোড দিয়ে সবচেয়ে সহজে আসা যায়।",
    };
  }

  if (areaId === "area-mirpur") {
    return {
      busStops: "মিরপুর ১০ গোলচত্বর / মিরপুর ১",
      metroStation: "মিরপুর ১০ বা ১১ মেট্রো স্টেশন",
      popularBuses: "শিকড়, বিহঙ্গ, প্রজাপতি, বিকল্প, তানজিল",
      busFare: "৳১৫ – ৳৩৫",
      cngFare: "৳২০০ – ৳৩৫০",
      lastMileTransit: "মেট্রো থেকে নেমে হেঁটে ৩ মিনিট অথবা অটোরিকশায় ২০ টাকা।",
      directionTips: "মেট্রোরেলে সবচেয়ে দ্রুত পৌঁছানো সম্ভব।",
    };
  }

  // 3. General Fallback
  return {
    busStops: "নিকটস্থ লোকাল বাস স্ট্যান্ড ও সিএনজি মোড়",
    popularBuses: "লোকাল ও সিটিং সার্ভিস বাস",
    busFare: "৳১৫ – ৳৪০",
    cngFare: "৳১৫০ – ৳৩৫০",
    lastMileTransit: "বাস বা সিএনজি থেকে নেমে নির্দিষ্ট ঠিকানায় যেতে রিকশায় ২০-৩০ টাকা ভাড়া লাগবে অথবা হেঁটে ২-৫ মিনিট।",
    directionTips: "গুগল ম্যাপে লাইভ ট্রাফিক ও ডিরেকশন দেখে রওয়ানা দিন।",
  };
}
