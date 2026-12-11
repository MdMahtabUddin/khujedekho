// lib/clusterUniversitiesData.ts - Complete Individual Lists of GST 24, Agri Cluster 9 & 37 Govt Medical + Dental Colleges

export interface ClusterInstitution {
  id: string;
  nameBn: string;
  shortCode: string;
  locationBn: string;
  seatsBn?: string;
  website: string;
}

// GST cluster membership verified 11 Dec 2026 against the GST integrated
// admission committee circular of 5 Dec 2026 (23 universities confirmed for
// 2026-27; Lakshmipur Science & Technology University still in process).
// History: 24 members -> JnU, SUST, KU, HSTU and CoU left in 2024-25 (19),
// Naogaon joined in 2025-26 (20), then Bogura, Thakurgaon and Meherpur
// joined for 2026-27 (23).
export const GST_UNIVERSITIES: ClusterInstitution[] = [
  { id: "gst-1", nameBn: "ইসলামী বিশ্ববিদ্যালয়", shortCode: "IU", locationBn: "কুষ্টিয়া", website: "https://iu.ac.bd" },
  { id: "gst-2", nameBn: "মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "MBSTU", locationBn: "টাঙ্গাইল", website: "https://mbstu.ac.bd" },
  { id: "gst-3", nameBn: "পটুয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "PSTU", locationBn: "পটুয়াখালী", website: "https://pstu.ac.bd" },
  { id: "gst-4", nameBn: "নোয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "NSTU", locationBn: "নোয়াখালী", website: "https://nstu.edu.bd" },
  { id: "gst-5", nameBn: "জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়", shortCode: "JKKNIU", locationBn: "ময়মনসিংহ", website: "https://jkkniu.edu.bd" },
  { id: "gst-6", nameBn: "যশোর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "JUST", locationBn: "যশোর", website: "https://just.edu.bd" },
  { id: "gst-7", nameBn: "পাবনা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "PUST", locationBn: "পাবনা", website: "https://pust.ac.bd" },
  { id: "gst-8", nameBn: "বেগম রোকেয়া বিশ্ববিদ্যালয়", shortCode: "BRUR", locationBn: "রংপুর", website: "https://brur.ac.bd" },
  { id: "gst-9", nameBn: "গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "GSTU", locationBn: "গোপালগঞ্জ", website: "https://bsmrstu.edu.bd" },
  { id: "gst-10", nameBn: "বরিশাল বিশ্ববিদ্যালয়", shortCode: "BU", locationBn: "বরিশাল", website: "https://bu.ac.bd" },
  { id: "gst-11", nameBn: "রাঙ্গামাটি বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "RMSTU", locationBn: "রাঙামাটি", website: "https://rmstu.ac.bd" },
  { id: "gst-12", nameBn: "রবীন্দ্র বিশ্ববিদ্যালয়", shortCode: "RUB", locationBn: "সিরাজগঞ্জ", website: "https://rub.ac.bd" },
  { id: "gst-13", nameBn: "ইউনিভার্সিটি অব ফ্রন্টিয়ার টেকনোলজি", shortCode: "UFT", locationBn: "গাজীপুর", website: "https://bdu.ac.bd" },
  { id: "gst-14", nameBn: "নেত্রকোণা বিশ্ববিদ্যালয়", shortCode: "NeU", locationBn: "নেত্রকোণা", website: "https://shu.edu.bd" },
  { id: "gst-15", nameBn: "জামালপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "BSFMSTU", locationBn: "জামালপুর", website: "https://bsfmstu.ac.bd" },
  { id: "gst-16", nameBn: "চাঁদপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "CSTU", locationBn: "চাঁদপুর", website: "https://cstu.ac.bd" },
  { id: "gst-17", nameBn: "কিশোরগঞ্জ বিশ্ববিদ্যালয়", shortCode: "BSMRU", locationBn: "কিশোরগঞ্জ", website: "https://bsmru.ac.bd" },
  { id: "gst-18", nameBn: "সুনামগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "SSTU", locationBn: "সুনামগঞ্জ", website: "https://sstu.ac.bd" },
  { id: "gst-19", nameBn: "পিরোজপুর বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "BSMRSTUP", locationBn: "পিরোজপুর", website: "https://bsmrstup.ac.bd" },
  { id: "gst-20", nameBn: "নওগাঁ বিশ্ববিদ্যালয়", shortCode: "NaU", locationBn: "নওগাঁ", website: "https://nau.ac.bd" },
  { id: "gst-21", nameBn: "বগুড়া বিশ্ববিদ্যালয়", shortCode: "UB", locationBn: "বগুড়া", website: "https://www.ub.ac.bd" },
  { id: "gst-22", nameBn: "ঠাকুরগাঁও বিশ্ববিদ্যালয়", shortCode: "TU", locationBn: "ঠাকুরগাঁও", website: "https://gstadmission.ac.bd" },
  { id: "gst-23", nameBn: "মেহেরপুর বিশ্ববিদ্যালয়", shortCode: "MU", locationBn: "মেহেরপুর", website: "https://gstadmission.ac.bd" },
];

export const AGRI_9_UNIVERSITIES: ClusterInstitution[] = [
  { id: "agri-1", nameBn: "বাংলাদেশ কৃষি বিশ্ববিদ্যালয়", shortCode: "BAU", locationBn: "ময়মনসিংহ", seatsBn: "১,১১৬ আসন", website: "https://bau.edu.bd" },
  { id: "agri-2", nameBn: "গাজীপুর কৃষি বিশ্ববিদ্যালয় (বশেমুরকৃবি)", shortCode: "GAU", locationBn: "গাজীপুর", seatsBn: "৪৩৫ আসন", website: "https://bsmrau.edu.bd" },
  { id: "agri-3", nameBn: "শেরেবাংলা কৃষি বিশ্ববিদ্যালয়", shortCode: "SAU", locationBn: "ঢাকা", seatsBn: "৭০৪ আসন", website: "https://sau.edu.bd" },
  { id: "agri-4", nameBn: "পটুয়াখালী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়", shortCode: "PSTU", locationBn: "পটুয়াখালী", seatsBn: "৪৪৮ আসন", website: "https://pstu.ac.bd" },
  { id: "agri-5", nameBn: "চট্টগ্রাম ভেটেরিনারি ও এনিম্যাল সাইন্সেস বিশ্ববিদ্যালয়", shortCode: "CVASU", locationBn: "চট্টগ্রাম", seatsBn: "২৭০ আসন", website: "https://cvasu.ac.bd" },
  { id: "agri-6", nameBn: "সিলেট কৃষি বিশ্ববিদ্যালয়", shortCode: "SylAU", locationBn: "সিলেট", seatsBn: "৪৩১ আসন", website: "https://sau.ac.bd" },
  { id: "agri-7", nameBn: "খুলনা কৃষি বিশ্ববিদ্যালয়", shortCode: "KAU", locationBn: "খুলনা", seatsBn: "১৫০ আসন", website: "https://kau.ac.bd" },
  { id: "agri-8", nameBn: "হবিগঞ্জ কৃষি বিশ্ববিদ্যালয়", shortCode: "HAU", locationBn: "হবিগঞ্জ", seatsBn: "৯০ আসন", website: "https://hau.ac.bd" },
  { id: "agri-9", nameBn: "কুড়িগ্রাম কৃষি বিশ্ববিদ্যালয়", shortCode: "KurAU", locationBn: "কুড়িগ্রাম", seatsBn: "৮০ আসন", website: "https://kurau.ac.bd" },
];

// 40 government medical colleges, 5,270 MBBS seats — DGME admission
// circular 2026-27 (25 Nov 2026), table 1.1. New in 2026-27: Thakurgaon,
// Narsingdi and Sarkari Karmachari Medical Colleges (50 seats each).
export const GOVT_MEDICAL_COLLEGES: ClusterInstitution[] = [
  { id: "med-1", nameBn: "ঢাকা মেডিকেল কলেজ", shortCode: "DMC", locationBn: "ঢাকা", seatsBn: "২২৫ আসন", website: "https://dmc.gov.bd" },
  { id: "med-2", nameBn: "চট্টগ্রাম মেডিকেল কলেজ", shortCode: "CMC", locationBn: "চট্টগ্রাম", seatsBn: "২২৫ আসন", website: "https://cmc.gov.bd" },
  { id: "med-3", nameBn: "রাজশাহী মেডিকেল কলেজ", shortCode: "RMC", locationBn: "রাজশাহী", seatsBn: "২২৫ আসন", website: "https://rmc.gov.bd" },
  { id: "med-4", nameBn: "ময়মনসিংহ মেডিকেল কলেজ", shortCode: "MMC", locationBn: "ময়মনসিংহ", seatsBn: "২২৫ আসন", website: "https://mmc.gov.bd" },
  { id: "med-5", nameBn: "সিলেট এমএজি ওসমানী মেডিকেল কলেজ", shortCode: "SOMC", locationBn: "সিলেট", seatsBn: "২২৫ আসন", website: "https://somc.gov.bd" },
  { id: "med-6", nameBn: "শেরেবাংলা মেডিকেল কলেজ", shortCode: "SBMC", locationBn: "বরিশাল", seatsBn: "২২৫ আসন", website: "https://sbmc.gov.bd" },
  { id: "med-7", nameBn: "স্যার সলিমুল্লাহ মেডিকেল কলেজ", shortCode: "SSMC", locationBn: "ঢাকা", seatsBn: "২২৫ আসন", website: "https://ssmc.gov.bd" },
  { id: "med-8", nameBn: "রংপুর মেডিকেল কলেজ", shortCode: "RpMC", locationBn: "রংপুর", seatsBn: "২২৫ আসন", website: "https://rpmc.gov.bd" },
  { id: "med-9", nameBn: "কুমিল্লা মেডিকেল কলেজ", shortCode: "CuMC", locationBn: "কুমিল্লা", seatsBn: "২০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-10", nameBn: "খুলনা মেডিকেল কলেজ", shortCode: "KMC", locationBn: "খুলনা", seatsBn: "২০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-11", nameBn: "শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ", shortCode: "ShSMC", locationBn: "ঢাকা", seatsBn: "২২৫ আসন", website: "https://shsmc.gov.bd" },
  { id: "med-12", nameBn: "শহীদ জিয়াউর রহমান মেডিকেল কলেজ", shortCode: "SZMC", locationBn: "বগুড়া", seatsBn: "২২০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-13", nameBn: "ফরিদপুর মেডিকেল কলেজ", shortCode: "FMC", locationBn: "ফরিদপুর", seatsBn: "২০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-14", nameBn: "দিনাজপুর মেডিকেল কলেজ", shortCode: "DjMC", locationBn: "দিনাজপুর", seatsBn: "২০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-15", nameBn: "পাবনা মেডিকেল কলেজ", shortCode: "PMC", locationBn: "পাবনা", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-16", nameBn: "আব্দুল মালেক উকিল মেডিকেল কলেজ", shortCode: "AMUMC", locationBn: "নোয়াখালী", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-17", nameBn: "কক্সবাজার মেডিকেল কলেজ", shortCode: "CoxMC", locationBn: "কক্সবাজার", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-18", nameBn: "যশোর মেডিকেল কলেজ", shortCode: "JMC", locationBn: "যশোর", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-19", nameBn: "সাতক্ষীরা মেডিকেল কলেজ", shortCode: "SMC", locationBn: "সাতক্ষীরা", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-20", nameBn: "শহীদ সৈয়দ নজরুল ইসলাম মেডিকেল কলেজ", shortCode: "SSNIMC", locationBn: "কিশোরগঞ্জ", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-21", nameBn: "কুষ্টিয়া মেডিকেল কলেজ", shortCode: "KuMC", locationBn: "কুষ্টিয়া", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-22", nameBn: "গোপালগঞ্জ মেডিকেল কলেজ", shortCode: "GMC", locationBn: "গোপালগঞ্জ", seatsBn: "১২৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-23", nameBn: "শহীদ তাজউদ্দীন আহমদ মেডিকেল কলেজ", shortCode: "STAMC", locationBn: "গাজীপুর", seatsBn: "১২৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-24", nameBn: "টাঙ্গাইল মেডিকেল কলেজ", shortCode: "TMC", locationBn: "টাঙ্গাইল", seatsBn: "১২৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-25", nameBn: "জামালপুর মেডিকেল কলেজ", shortCode: "JpMC", locationBn: "জামালপুর", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-26", nameBn: "কর্নেল মালেক মেডিকেল কলেজ", shortCode: "CMMC", locationBn: "মানিকগঞ্জ", seatsBn: "১২৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-27", nameBn: "শহীদ এম মনসুর আলী মেডিকেল কলেজ", shortCode: "SMMAMC", locationBn: "সিরাজগঞ্জ", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-28", nameBn: "পটুয়াখালী মেডিকেল কলেজ", shortCode: "PkMC", locationBn: "পটুয়াখালী", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-29", nameBn: "রাঙ্গামাটি মেডিকেল কলেজ", shortCode: "RmMC", locationBn: "রাঙামাটি", seatsBn: "৭৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-30", nameBn: "মুগদা মেডিকেল কলেজ", shortCode: "MuMC", locationBn: "ঢাকা", seatsBn: "১০০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-31", nameBn: "হবিগঞ্জ মেডিকেল কলেজ", shortCode: "HMC", locationBn: "হবিগঞ্জ", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-32", nameBn: "নেত্রকোণা মেডিকেল কলেজ", shortCode: "NMC", locationBn: "নেত্রকোণা", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-33", nameBn: "নীলফামারী মেডিকেল কলেজ", shortCode: "NpMC", locationBn: "নীলফামারী", seatsBn: "৭৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-34", nameBn: "মাগুরা মেডিকেল কলেজ", shortCode: "MgMC", locationBn: "মাগুরা", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-35", nameBn: "নওগাঁ মেডিকেল কলেজ", shortCode: "NgMC", locationBn: "নওগাঁ", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-36", nameBn: "চাঁদপুর মেডিকেল কলেজ", shortCode: "ChMC", locationBn: "চাঁদপুর", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-37", nameBn: "সুনামগঞ্জ মেডিকেল কলেজ", shortCode: "SuMC", locationBn: "সুনামগঞ্জ", seatsBn: "৭৫ আসন", website: "https://dgme.gov.bd" },
  { id: "med-38", nameBn: "ঠাকুরগাঁও মেডিকেল কলেজ", shortCode: "ThMC", locationBn: "ঠাকুরগাঁও", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-39", nameBn: "নরসিংদী মেডিকেল কলেজ", shortCode: "NrMC", locationBn: "নরসিংদী", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
  { id: "med-40", nameBn: "সরকারি কর্মচারী মেডিকেল কলেজ", shortCode: "SKMC", locationBn: "ফুলবাড়িয়া, ঢাকা", seatsBn: "৫০ আসন", website: "https://dgme.gov.bd" },
];

export const GOVT_DENTAL_COLLEGES: ClusterInstitution[] = [
  { id: "den-1", nameBn: "ঢাকা ডেন্টাল কলেজ (DDC)", shortCode: "DDC", locationBn: "মিরপুর-১৪, ঢাকা", seatsBn: "১১০ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-2", nameBn: "চট্টগ্রাম মেডিকেল কলেজ ডেন্টাল ইউনিট", shortCode: "CMC-D", locationBn: "চট্টগ্রাম", seatsBn: "৬০ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-3", nameBn: "রাজশাহী মেডিকেল কলেজ ডেন্টাল ইউনিট", shortCode: "RMC-D", locationBn: "রাজশাহী", seatsBn: "৫৯ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-4", nameBn: "শহীদ সোহরাওয়ার্দী মেডিকেল ডেন্টাল ইউনিট", shortCode: "ShSMC-D", locationBn: "ঢাকা", seatsBn: "৫৬ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-5", nameBn: "স্যার সলিমুল্লাহ মেডিকেল ডেন্টাল ইউনিট", shortCode: "SSMC-D", locationBn: "ঢাকা", seatsBn: "৫২ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-6", nameBn: "ময়মনসিংহ মেডিকেল কলেজ ডেন্টাল ইউনিট", shortCode: "MMC-D", locationBn: "ময়মনসিংহ", seatsBn: "৫২ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-7", nameBn: "সিলেট ওসমানী মেডিকেল ডেন্টাল ইউনিট", shortCode: "SOMC-D", locationBn: "সিলেট", seatsBn: "৫২ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-8", nameBn: "শেরেবাংলা মেডিকেল কলেজ ডেন্টাল ইউনিট", shortCode: "SBMC-D", locationBn: "বরিশাল", seatsBn: "৫২ আসন", website: "https://dgme.teletalk.com.bd" },
  { id: "den-9", nameBn: "রংপুর মেডিকেল কলেজ ডেন্টাল ইউনিট", shortCode: "RpMC-D", locationBn: "রংপুর", seatsBn: "৫২ আসন", website: "https://dgme.teletalk.com.bd" },
];
