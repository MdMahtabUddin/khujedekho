// lib/districtCoords.ts - 64 Districts Coordinates & Route Estimator for Bangladesh

export interface DistrictGeoMeta {
  districtBn: string;
  nameEn: string;
  lat: number;
  lon: number;
  transitNoteBn: string;
  hasTrain?: boolean;
  hasAirport?: boolean;
  hasLaunch?: boolean;
}

export const DISTRICT_GEO_META: Record<string, DistrictGeoMeta> = {
  "ঢাকা": { districtBn: "ঢাকা", nameEn: "Dhaka", lat: 23.8103, lon: 90.4125, transitNoteBn: "গাবতলী, সায়েদাবাদ, মহাখালী বাস টার্মিনাল; কমলাপুর রেলস্টেশন; সদরঘাট ও বিমানবন্দর", hasTrain: true, hasAirport: true, hasLaunch: true },
  "গাজীপুর": { districtBn: "গাজীপুর", nameEn: "Gazipur", lat: 24.0023, lon: 90.4264, transitNoteBn: "মহাখালী/উত্তরা থেকে বাস বা কমলাপুর থেকে জয়দেবপুর কমিউটার/আন্তঃনগর ট্রেন", hasTrain: true },
  "নারায়ণগঞ্জ": { districtBn: "নারায়ণগঞ্জ", nameEn: "Narayanganj", lat: 23.6238, lon: 90.5000, transitNoteBn: "গুলিস্তান/যাত্রাবাড়ী থেকে বাস অথবা কমলাপুর থেকে নারায়ণগঞ্জ কমিউটার ট্রেন", hasTrain: true, hasLaunch: true },
  "টাঙ্গাইল": { districtBn: "টাঙ্গাইল", nameEn: "Tangail", lat: 24.2513, lon: 89.9167, transitNoteBn: "মহাখালী/গাবতলী থেকে বাস অথবা কমলাপুর থেকে বঙ্গবন্ধু সেতু পূর্বগামী ট্রেন", hasTrain: true },
  "নরসিংদী": { districtBn: "নরসিংদী", nameEn: "Narsingdi", lat: 23.9322, lon: 90.7151, transitNoteBn: "মহাখালী/সায়েদাবাদ থেকে বাস অথবা কমলাপুর থেকে তিতাস/চট্টগ্রাম/সিলেট রুট ট্রেন", hasTrain: true },
  "মানিকগঞ্জ": { districtBn: "মানিকগঞ্জ", nameEn: "Manikganj", lat: 23.8644, lon: 90.0047, transitNoteBn: "গাবতলী বাস টার্মিনাল থেকে ঢাকা-আরিচা মহাসড়ক হয়ে সরাসরি বাস" },
  "মুন্সিগঞ্জ": { districtBn: "মুন্সিগঞ্জ", nameEn: "Munshiganj", lat: 23.5422, lon: 90.5305, transitNoteBn: "গুলিস্তান/যাত্রাবাড়ী থেকে মাওয়া/মুক্তারপুর রোডে বাস অথবা সদরঘাট থেকে লঞ্চ", hasLaunch: true },
  "কিশোরগঞ্জ": { districtBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj", lat: 24.4449, lon: 90.7766, transitNoteBn: "মহাখালী/সায়েদাবাদ থেকে বাস অথবা কমলাপুর থেকে এগারসিন্দুর/কিশোরগঞ্জ এক্সপ্রেস ট্রেন", hasTrain: true },
  "ফরিদপুর": { districtBn: "ফরিদপুর", nameEn: "Faridpur", lat: 23.6071, lon: 89.8429, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস বা সুন্দরবন/মধুমতি এক্সপ্রেস ট্রেন", hasTrain: true },
  "মাদারীপুর": { districtBn: "মাদারীপুর", nameEn: "Madaripur", lat: 23.1641, lon: 90.1897, transitNoteBn: "সায়েদাবাদ/গুলিস্তান থেকে পদ্মা সেতু হয়ে সরাসরি বাস", hasLaunch: true },
  "শরীয়তপুর": { districtBn: "শরীয়তপুর", nameEn: "Shariatpur", lat: 23.2423, lon: 90.4348, transitNoteBn: "সায়েদাবাদ/গুলিস্তান থেকে পদ্মা সেতু হয়ে বাস বা সদরঘাট থেকে লঞ্চ", hasLaunch: true },
  "গোপালগঞ্জ": { districtBn: "গোপালগঞ্জ", nameEn: "Gopalganj", lat: 23.0051, lon: 89.8266, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস বা টুঙ্গিপাড়া এক্সপ্রেস ট্রেন", hasTrain: true },
  "রাজবাড়ী": { districtBn: "রাজবাড়ী", nameEn: "Rajbari", lat: 23.7574, lon: 89.6445, transitNoteBn: "গাবতলী থেকে পাটুরিয়া-দৌলতদিয়া বা পদ্মা সেতু হয়ে বাস ও বেনাপোল/মধুমতি ট্রেন", hasTrain: true },

  "চট্টগ্রাম": { districtBn: "চট্টগ্রাম", nameEn: "Chattogram", lat: 22.3569, lon: 91.7832, transitNoteBn: "সায়েদাবাদ/ফকিরাপুল থেকে এসি/নন-এসি বাস, সুবর্ণ/সোনার বাংলা ট্রেন ও শাহ আমানত বিমানবন্দর", hasTrain: true, hasAirport: true },
  "কক্সবাজার": { districtBn: "কক্সবাজার", nameEn: "Cox's Bazar", lat: 21.4272, lon: 92.0058, transitNoteBn: "ফকিরাপুল/সায়েদাবাদ থেকে সরাসরি বাস, কক্সবাজার এক্সপ্রেস ট্রেন ও অভ্যন্তরীণ ফ্লাইট", hasTrain: true, hasAirport: true },
  "কুমিল্লা": { districtBn: "কুমিল্লা", nameEn: "Cumilla", lat: 23.4607, lon: 91.1809, transitNoteBn: "সায়েদাবাদ/কমলাপুর থেকে বাস অথবা চট্টগ্রামগামী ট্রেন" , hasTrain: true },
  "ফেনী": { districtBn: "ফেনী", nameEn: "Feni", lat: 23.0159, lon: 91.3976, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা ঢাকা-চট্টগ্রাম রুটের আন্তঃনগর ট্রেন", hasTrain: true },
  "ব্রাহ্মণবাড়িয়া": { districtBn: "ব্রাহ্মণবাড়িয়া", nameEn: "Brahmanbaria", lat: 23.9571, lon: 91.1119, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা কমলাপুর থেকে তিতাস/মহানগর/উপকূল এক্সপ্রেস ট্রেন", hasTrain: true },
  "চাঁদপুর": { districtBn: "চাঁদপুর", nameEn: "Chandpur", lat: 23.2333, lon: 90.6713, transitNoteBn: "সদরঘাট থেকে বিলাসবহুল লঞ্চ অথবা সায়েদাবাদ থেকে বাস", hasTrain: true, hasLaunch: true },
  "নোয়াখালী": { districtBn: "নোয়াখালী", nameEn: "Noakhali", lat: 22.8696, lon: 91.0994, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা কমলাপুর থেকে উপকূল এক্সপ্রেস ট্রেন", hasTrain: true },
  "লক্ষ্মীপুর": { districtBn: "লক্ষ্মীপুর", nameEn: "Lakshmipur", lat: 22.9425, lon: 90.8412, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা চাঁদপুর লঞ্চ হয়ে সড়কপথ" },
  "রাঙামাটি": { districtBn: "রাঙামাটি", nameEn: "Rangamati", lat: 22.7324, lon: 92.2985, transitNoteBn: "সায়েদাবাদ/ফকিরাপুল থেকে সরাসরি পাহাড়ি বাস বা চট্টগ্রাম হয়ে বাস" },
  "বান্দরবান": { districtBn: "বান্দরবান", nameEn: "Bandarban", lat: 22.1953, lon: 92.2184, transitNoteBn: "ফকিরাপুল/সায়েদাবাদ থেকে সরাসরি বাস অথবা চট্টগ্রাম বহদ্দারহাট হয়ে বাস" },
  "খাগড়াছড়ি": { districtBn: "খাগড়াছড়ি", nameEn: "Khagrachhari", lat: 23.1193, lon: 91.9847, transitNoteBn: "সায়েদাবাদ/ফকিরাপুল থেকে সরাসরি বাস" },

  "রাজশাহী": { districtBn: "রাজশাহী", nameEn: "Rajshahi", lat: 24.3636, lon: 88.6241, transitNoteBn: "গাবতলী থেকে বাস, বনলতা/সিল্কসিটি এক্সপ্রেস ট্রেন ও শাহ মখদুম বিমানবন্দর", hasTrain: true, hasAirport: true },
  "বগুড়া": { districtBn: "বগুড়া", nameEn: "Bogura", lat: 24.8465, lon: 89.3776, transitNoteBn: "গাবতলী/মহাখালী থেকে সরাসরি বাস অথবা রংপুর/লালমনি এক্সপ্রেস ট্রেন", hasTrain: true },
  "পাবনা": { districtBn: "পাবনা", nameEn: "Pabna", lat: 24.0064, lon: 89.2372, transitNoteBn: "গাবতলী থেকে যমুনা সেতু বা পাটুরিয়া হয়ে বাস ও ঢালারচর এক্সপ্রেস ট্রেন", hasTrain: true },
  "সিরাজগঞ্জ": { districtBn: "সিরাজগঞ্জ", nameEn: "Sirajganj", lat: 24.4534, lon: 89.7007, transitNoteBn: "মহাখালী/গাবতলী থেকে বাস অথবা সিরাজগঞ্জ এক্সপ্রেস ট্রেন", hasTrain: true },
  "নাটোর": { districtBn: "নাটোর", nameEn: "Natore", lat: 24.4206, lon: 89.0003, transitNoteBn: "গাবতলী থেকে বাস অথবা উত্তরবঙ্গগামী আন্তঃনগর ট্রেন", hasTrain: true },
  "নওগাঁ": { districtBn: "নওগাঁ", nameEn: "Naogaon", lat: 24.7936, lon: 88.9318, transitNoteBn: "গাবতলী থেকে সরাসরি বাস অথবা সান্তাহার জংশন ট্রেন", hasTrain: true },
  "চাঁপাইনবাবগঞ্জ": { districtBn: "চাঁপাইনবাবগঞ্জ", nameEn: "Chapainawabganj", lat: 24.5965, lon: 88.2775, transitNoteBn: "গাবতলী থেকে বাস অথবা বনলতা এক্সপ্রেস ট্রেন", hasTrain: true },
  "জয়পুরহাট": { districtBn: "জয়পুরহাট", nameEn: "Joypurhat", lat: 25.0968, lon: 89.0227, transitNoteBn: "গাবতলী থেকে বাস অথবা একতা/দ্রুতযান এক্সপ্রেস ট্রেন", hasTrain: true },

  "খুলনা": { districtBn: "খুলনা", nameEn: "Khulna", lat: 22.8456, lon: 89.5403, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস, সুন্দরবন/চিত্রা এক্সপ্রেস ট্রেন", hasTrain: true },
  "যশোর": { districtBn: "যশোর", nameEn: "Jashore", lat: 23.1664, lon: 89.2081, transitNoteBn: "পদ্মা সেতু হয়ে বাস, বেনাপোল এক্সপ্রেস ট্রেন ও যশোর বিমানবন্দর", hasTrain: true, hasAirport: true },
  "সাতক্ষীরা": { districtBn: "সাতক্ষীরা", nameEn: "Satkhira", lat: 22.7185, lon: 89.0705, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে সরাসরি বাস" },
  "বাগেরহাট": { districtBn: "বাগেরহাট", nameEn: "Bagerhat", lat: 22.6516, lon: 89.7859, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে সরাসরি বাস" },
  "কুষ্টিয়া": { districtBn: "কুষ্টিয়া", nameEn: "Kushtia", lat: 23.9013, lon: 89.1205, transitNoteBn: "গাবতলী থেকে বাস অথবা সুন্দরবন/চিত্রা এক্সপ্রেস ট্রেন (পোড়াদহ)", hasTrain: true },
  "ঝিনাইদহ": { districtBn: "ঝিনাইদহ", nameEn: "Jhenaidah", lat: 23.5448, lon: 89.1539, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস" },
  "মাগুরা": { districtBn: "মাগুরা", nameEn: "Magura", lat: 23.4873, lon: 89.4199, transitNoteBn: "গাবতলী/সায়েদাবাদ থেকে পদ্মা সেতু হয়ে সরাসরি বাস" },
  "নড়াইল": { districtBn: "নড়াইল", nameEn: "Narail", lat: 23.1725, lon: 89.5127, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু ও মধুমতি সেতু হয়ে সরাসরি বাস" },
  "চুয়াডাঙ্গা": { districtBn: "চুয়াডাঙ্গা", nameEn: "Chuadanga", lat: 23.6402, lon: 88.8418, transitNoteBn: "গাবতলী থেকে বাস অথবা সুন্দরবন/চিত্রা/বেনাপোল ট্রেন", hasTrain: true },
  "মেহেরপুর": { districtBn: "মেহেরপুর", nameEn: "Meherpur", lat: 23.7622, lon: 88.6318, transitNoteBn: "গাবতলী থেকে সরাসরি এসি/নন-এসি বাস" },

  "বরিশাল": { districtBn: "বরিশাল", nameEn: "Barishal", lat: 22.7010, lon: 90.3535, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস, সদরঘাট থেকে লঞ্চ ও বরিশাল বিমানবন্দর", hasAirport: true, hasLaunch: true },
  "পটুয়াখালী": { districtBn: "পটুয়াখালী", nameEn: "Patuakhali", lat: 22.3596, lon: 90.3299, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে কুয়াকাটা/পটুয়াখালী বাস অথবা সদরঘাট থেকে লঞ্চ", hasLaunch: true },
  "ভোলা": { districtBn: "ভোলা", nameEn: "Bhola", lat: 22.6859, lon: 90.6482, transitNoteBn: "সদরঘাট থেকে সরাসরি লঞ্চ অথবা বরিশাল-লাহারহাট ফেরি", hasLaunch: true },
  "পিরোজপুর": { districtBn: "পিরোজপুর", nameEn: "Pirojpur", lat: 22.5841, lon: 89.9720, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস বা সদরঘাট থেকে হুলারহাট লঞ্চ", hasLaunch: true },
  "বরগুনা": { districtBn: "বরগুনা", nameEn: "Barguna", lat: 22.1592, lon: 90.1256, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস বা সদরঘাট থেকে লঞ্চ", hasLaunch: true },
  "ঝালকাঠি": { districtBn: "ঝালকাঠি", nameEn: "Jhalokati", lat: 22.6406, lon: 90.1987, transitNoteBn: "সায়েদাবাদ থেকে পদ্মা সেতু হয়ে বাস বা সদরঘাট থেকে লঞ্চ", hasLaunch: true },

  "সিলেট": { districtBn: "সিলেট", nameEn: "Sylhet", lat: 24.8949, lon: 91.8687, transitNoteBn: "ফকিরাপুল/সায়েদাবাদ থেকে বাস, পারাবত/কালনী/উপবন ট্রেন ও ওসমানী বিমানবন্দর", hasTrain: true, hasAirport: true },
  "মৌলভীবাজার": { districtBn: "মৌলভীবাজার", nameEn: "Moulvibazar", lat: 24.4829, lon: 91.7774, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা কমলাপুর থেকে শ্রীমঙ্গল/ভানুগাছ ট্রেন", hasTrain: true },
  "হবিগঞ্জ": { districtBn: "হবিগঞ্জ", nameEn: "Habiganj", lat: 24.3749, lon: 91.4155, transitNoteBn: "সায়েদাবাদ থেকে বাস অথবা শায়েস্তাগঞ্জ রেলস্টেশন ট্রেন", hasTrain: true },
  "সুনামগঞ্জ": { districtBn: "সুনামগঞ্জ", nameEn: "Sunamganj", lat: 25.0658, lon: 91.3950, transitNoteBn: "সায়েদাবাদ/ফকিরাপুল থেকে সরাসরি বাস বা সিলেট হয়ে বাস" },

  "রংপুর": { districtBn: "রংপুর", nameEn: "Rangpur", lat: 25.7439, lon: 89.2752, transitNoteBn: "গাবতলী/মহাখালী থেকে বাস, রংপুর এক্সপ্রেস ট্রেন ও সৈয়দপুর বিমানবন্দর", hasTrain: true },
  "দিনাজপুর": { districtBn: "দিনাজপুর", nameEn: "Dinajpur", lat: 25.6279, lon: 88.6332, transitNoteBn: "গাবতলী থেকে বাস অথবা একতা/দ্রুতযান/পঞ্চগড় এক্সপ্রেস ট্রেন", hasTrain: true },
  "কুড়িগ্রাম": { districtBn: "কুড়িগ্রাম", nameEn: "Kurigram", lat: 25.8054, lon: 89.6362, transitNoteBn: "গাবতলী থেকে বাস অথবা কুড়িগ্রাম এক্সপ্রেস ট্রেন", hasTrain: true },
  "গাইবান্ধা": { districtBn: "গাইবান্ধা", nameEn: "Gaibandha", lat: 25.3288, lon: 89.5281, transitNoteBn: "গাবতলী থেকে বাস অথবা লালমনি/রংপুর এক্সপ্রেস ট্রেন", hasTrain: true },
  "নীলফামারী": { districtBn: "নীলফামারী", nameEn: "Nilphamari", lat: 25.9318, lon: 88.8560, transitNoteBn: "গাবতলী থেকে বাস, নীলসাগর এক্সপ্রেস ট্রেন ও সৈয়দপুর বিমানবন্দর", hasTrain: true, hasAirport: true },
  "লালমনিরহাট": { districtBn: "লালমনিরহাট", nameEn: "Lalmonirhat", lat: 25.9923, lon: 89.2847, transitNoteBn: "গাবতলী থেকে বাস অথবা লালমনি এক্সপ্রেস ট্রেন", hasTrain: true },
  "ঠাকুরগাঁও": { districtBn: "ঠাকুরগাঁও", nameEn: "Thakurgaon", lat: 26.0337, lon: 88.4617, transitNoteBn: "গাবতলী থেকে বাস অথবা একতা/দ্রুতযান/পঞ্চগড় এক্সপ্রেস ট্রেন", hasTrain: true },
  "পঞ্চগড়": { districtBn: "পঞ্চগড়", nameEn: "Panchagarh", lat: 26.3411, lon: 88.5542, transitNoteBn: "গাবতলী থেকে বাস অথবা পঞ্চগড় এক্সপ্রেস ট্রেন", hasTrain: true },

  "ময়মনসিংহ": { districtBn: "ময়মনসিংহ", nameEn: "Mymensingh", lat: 24.7471, lon: 90.4203, transitNoteBn: "মহাখালী থেকে সরাসরি বাস অথবা কমলাপুর থেকে তিস্তা/ব্রহ্মপুত্র এক্সপ্রেস ট্রেন", hasTrain: true },
  "ময়মনসিংহ": { districtBn: "ময়মনসিংহ", nameEn: "Mymensingh", lat: 24.7471, lon: 90.4203, transitNoteBn: "মহাখালী থেকে সরাসরি বাস অথবা কমলাপুর থেকে তিস্তা/ব্রহ্মপুত্র এক্সপ্রেস ট্রেন", hasTrain: true },
  "জামালপুর": { districtBn: "জামালপুর", nameEn: "Jamalpur", lat: 24.9375, lon: 89.9378, transitNoteBn: "মহাখালী থেকে বাস অথবা তিস্তা/যমুনা/জামালপুর এক্সপ্রেস ট্রেন", hasTrain: true },
  "নেত্রকোণা": { districtBn: "নেত্রকোণা", nameEn: "Netrokona", lat: 24.8703, lon: 90.7279, transitNoteBn: "মহাখালী থেকে বাস অথবা মোহনগঞ্জ/হাওর এক্সপ্রেস ট্রেন", hasTrain: true },
  "শেরপুর": { districtBn: "শেরপুর", nameEn: "Sherpur", lat: 25.0205, lon: 90.0153, transitNoteBn: "মহাখালী থেকে সরাসরি সোনার বাংলা/ড্রিমল্যান্ড বাস" },
};

export function getDistrictGeo(districtBn: string): DistrictGeoMeta {
  const norm = districtBn.replace(/য়/g, "য়").trim();
  return (
    DISTRICT_GEO_META[districtBn] ||
    DISTRICT_GEO_META[norm] || {
      districtBn,
      nameEn: districtBn,
      lat: 23.8103,
      lon: 90.4125,
      transitNoteBn: "সংশ্লিষ্ট জেলার কেন্দ্রীয় বাস টার্মিনাল ও মহাসড়ক রুট",
    }
  );
}

export function getRouteTransportSuggestions(fromBn: string, toBn: string) {
  const fromGeo = getDistrictGeo(fromBn);
  const toGeo = getDistrictGeo(toBn);

  const pair = `${fromBn} ${toBn}`;
  const isCtgBelt = /চট্টগ্রাম|কক্সবাজার|ফেনী|কুমিল্লা|রাঙামাটি|বান্দরবান|খাগড়াছড়ি/.test(pair);
  const isSylhetBelt = /সিলেট|মৌলভীবাজার|সুনামগঞ্জ|হবিগঞ্জ/.test(pair);
  const isNorthBelt = /রাজশাহী|বগুড়া|পাবনা|সিরাজগঞ্জ|নাটোর|নওগাঁ|চাঁপাইনবাবগঞ্জ|জয়পুরহাট|রংপুর|দিনাজপুর|কুড়িগ্রাম|গাইবান্ধা|নীলফামারী|লালমনিরহাট|ঠাকুরগাঁও|পঞ্চগড়/.test(pair);
  const isKhulnaBelt = /খুলনা|যশোর|সাতক্ষীরা|বাগেরহাট|কুষ্টিয়া|ঝিনাইদহ|মাগুরা|নড়াইল|চুয়াডাঙ্গা|মেহেরপুর/.test(pair);
  const isBarishalBelt = /বরিশাল|পটুয়াখালী|ভোলা|পিরোজপুর|বরগুনা|ঝালকাঠি|চাঁদপুর|শরীয়তপুর/.test(pair);
  const isMymensinghBelt = /ময়মনসিংহ|ময়মনসিংহ|জামালপুর|নেত্রকোণা|শেরপুর/.test(pair);

  let buses: string[] = ["হানিফ এন্টারপ্রাইজ", "শ্যামলী পরিবহন", "এনা পরিবহন"];
  if (isCtgBelt) {
    buses = ["গ্রীন লাইন", "হানিফ এন্টারপ্রাইজ", "শ্যামলী পরিবহন", "সৌদিয়া", "সোহাগ পরিবহন", "সেন্টমার্টিন"];
  } else if (isSylhetBelt) {
    buses = ["এনা পরিবহন", "লন্ডন এক্সপ্রেস", "গ্রীন লাইন", "হানিফ এন্টারপ্রাইজ", "শ্যামলী পরিবহন"];
  } else if (isNorthBelt) {
    buses = ["দেশ ট্রাভেলস", "নাবিল পরিবহন", "গ্রামীণ ট্রাভেলস", "এসআর ট্রাভেলস", "হানিফ", "শ্যামলী"];
  } else if (isKhulnaBelt) {
    buses = ["সোহাগ পরিবহন", "ঈগল পরিবহন", "হানিফ", "টুঙ্গিপাড়া এক্সপ্রেস", "ইমাদ পরিবহন"];
  } else if (isBarishalBelt) {
    buses = ["সাকুরা পরিবহন", "হানিফ", "সোহাগ পরিবহন", "গোল্ডেন লাইন", "ইমাদ পরিবহন"];
  } else if (isMymensinghBelt) {
    buses = ["এনা পরিবহন", "আলম এশিয়া", "সৌখিন এক্সপ্রেস", "ইসলাম পরিবহন"];
  }

  let launches: string[] = [];
  if (toBn === "বরিশাল" || fromBn === "বরিশাল") {
    launches = ["এমভি সুন্দরবন", "এমভি পারাবত", "এমভি সুরভী", "এমভি কীর্তনখোলা", "এমভি মানামী"];
  } else if (toBn === "চাঁদপুর" || fromBn === "চাঁদপুর") {
    launches = ["এমভি বোগদাদিয়া", "এমভি রফরফ", "এমভি সোনার তরী", "এমভি প্রিন্স আওলাদ"];
  } else if (toBn === "ভোলা" || toBn === "পটুয়াখালী" || toBn === "বরগুনা" || toBn === "পিরোজপুর" || toBn === "ঝালকাঠি") {
    launches = ["এমভি কর্ণফুলী", "এমভি তাসরিফ", "এমভি পূবালী", "এমভি কুয়াকাটা", "এমভি ফারহান"];
  } else if (toGeo.hasLaunch) {
    launches = ["সদরঘাট–জেলা বিলাসবহুল লঞ্চ সার্ভিস"];
  }

  let planes: string[] = [];
  if (toGeo.hasAirport || /রংপুর|দিনাজপুর|ঠাকুরগাঁও|পঞ্চগড়/.test(toBn)) {
    planes = ["বিমান বাংলাদেশ এয়ারলাইন্স", "ইউএস-বাংলা এয়ারলাইন্স", "নভোএয়ার", "এয়ার অ্যাস্ট্রা"];
  }

  return {
    buses,
    launches,
    planes,
    hasTrain: Boolean(toGeo.hasTrain),
    fromNameEn: fromGeo.nameEn,
    toNameEn: toGeo.nameEn,
  };
}

export function estimateRoadRoute(fromBn: string, toBn: string, fromPlaceBn?: string, toPlaceBn?: string) {
  const a = getDistrictGeo(fromBn);
  const b = getDistrictGeo(toBn);
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const straightKm = 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  // Road distance in Bangladesh is typically ~1.28x straight-line distance
  const roadKm = Math.max(12, Math.round(straightKm * 1.28));
  const avgHours = roadKm / 48; // ~48 km/h realistic highway average
  const hours = Math.floor(avgHours);
  const mins = Math.round((avgHours - hours) * 60);
  const durationBn =
    fromBn === toBn
      ? "একই জেলা (১৫–৪৫ মিনিট)"
      : hours > 0
      ? `${hours} ঘণ্টা ${mins} মিনিট (প্রায়)`
      : `${mins} মিনিট (প্রায়)`;

  const originQuery = fromPlaceBn ? `${fromPlaceBn}, ${a.nameEn}, Bangladesh` : `${a.lat},${a.lon}`;
  const destQuery = toPlaceBn ? `${toPlaceBn}, ${b.nameEn}, Bangladesh` : `${b.lat},${b.lon}`;
  const transport = getRouteTransportSuggestions(fromBn, toBn);

  return {
    from: a,
    to: b,
    roadKm: fromBn === toBn ? 0 : roadKm,
    durationBn,
    transport,
    googleMapsDirUrl: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originQuery)}&destination=${encodeURIComponent(destQuery)}&travelmode=driving`,
  };
}
