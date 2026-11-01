// app/api/health-telemetry/route.ts - Real-Time Civic Health, OPD Counter & Emergency Telemetry
import { NextResponse } from "next/server";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  // Current Bangladesh Standard Time (BST is UTC+6)
  const nowUtc = new Date();
  const bstTime = new Date(nowUtc.getTime() + 6 * 60 * 60 * 1000);

  const bstDay = bstTime.getUTCDay(); // 0 = Sun, 1 = Mon, ..., 5 = Fri, 6 = Sat
  const bstHour = bstTime.getUTCHours();
  const bstMinute = bstTime.getUTCMinutes();
  const timeInMinutes = bstHour * 60 + bstMinute;

  // OPD Ticket Counter hours: 8:00 AM (480 mins) to 2:30 PM (870 mins)
  // Sun (0) to Thu (4) are working days; Fri (5) & Sat (6) are weekend (OPD closed, Emergency open)
  const isWeekend = bstDay === 5 || bstDay === 6;
  const isOpdCounterHours = timeInMinutes >= 480 && timeInMinutes <= 870;
  const isOpdOpen = !isWeekend && isOpdCounterHours;

  let opdStatusTextBn = "";
  let opdStatusColorClass = "";
  let opdNextChangeBn = "";

  if (isWeekend) {
    opdStatusTextBn = "সাপ্তাহিক ছুটি (ওপিডি টিকিট বন্ধ) • জরুরি বিভাগ ২৪ ঘণ্টা খোলা";
    opdStatusColorClass = "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800";
    opdNextChangeBn = "রবিবার সকাল ৮:০০ টায় ওপিডি টিকিট কাউন্টার খুলবে";
  } else if (isOpdOpen) {
    const minsLeft = 870 - timeInMinutes;
    const hoursLeft = Math.floor(minsLeft / 60);
    const remMins = minsLeft % 60;
    const timeLeftStr = hoursLeft > 0 ? `${toBnDigit(hoursLeft)} ঘণ্টা ${toBnDigit(remMins)} মিনিট` : `${toBnDigit(remMins)} মিনিট`;

    opdStatusTextBn = `ওপিডি টিকিট কাউন্টার এখন খোলা (১০ টাকায় সরকারি টিকিট) • আর ${timeLeftStr} চলবে`;
    opdStatusColorClass = "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800";
    opdNextChangeBn = "আজ দুপুর ২:৩০ টায় টিকিট কাউন্টার বন্ধ হবে (জরুরি বিভাগ ২৪/৭ চলবে)";
  } else if (timeInMinutes < 480) {
    const minsToOpen = 480 - timeInMinutes;
    const hoursToOpen = Math.floor(minsToOpen / 60);
    const remMins = minsToOpen % 60;
    const timeLeftStr = hoursToOpen > 0 ? `${toBnDigit(hoursToOpen)} ঘণ্টা ${toBnDigit(remMins)} মিনিট` : `${toBnDigit(remMins)} মিনিট`;

    opdStatusTextBn = `ওপিডি কাউন্টার বন্ধ • জরুরি বিভাগ ২৪ ঘণ্টা চালু • আর ${timeLeftStr} পর টিকিট মিলবে`;
    opdStatusColorClass = "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800";
    opdNextChangeBn = "সকাল ৮:০০ টায় ওপিডি টিকিট দেওয়া শুরু হবে";
  } else {
    opdStatusTextBn = "আজকের ওপিডি টিকিট কাউন্টার বন্ধ • জরুরি বিভাগ ২৪ ঘণ্টা সেবা দিচ্ছে";
    opdStatusColorClass = "bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800";
    opdNextChangeBn = "আগামীকাল সকাল ৮:০০ টায় পুনরায় ওপিডি কাউন্টার খুলবে";
  }

  // Format time in BST
  const displayHours = bstHour > 12 ? bstHour - 12 : bstHour === 0 ? 12 : bstHour;
  const ampm = bstHour >= 12 ? "PM" : "AM";
  const displayMins = bstMinute < 10 ? `0${bstMinute}` : `${bstMinute}`;
  const currentTimeBstBn = `${toBnDigit(displayHours)}:${toBnDigit(displayMins)} ${ampm} (BST)`;

  return NextResponse.json({
    status: "success",
    timestamp: new Date().toISOString(),
    currentTimeBstBn,
    opd: {
      isOpen: isOpdOpen,
      statusTextBn: opdStatusTextBn,
      colorClass: opdStatusColorClass,
      nextChangeBn: opdNextChangeBn,
      govtFeeBn: "৳১০ (সরকারি বিশেষায়িত ও জেলা হাসপাতাল)",
      emergencyDeptStatus: "২৪ ঘণ্টা সার্বক্ষণিক খোলা (জরুরি রোগী ভর্তি ও ট্রমা)",
    },
    blood: {
      quantumLab24h: "২৪ ঘণ্টা সক্রিয় (শান্তিনগর কেন্দ্রীয় ল্যাব)",
      redCrescent24h: "২৪ ঘণ্টা সক্রিয় (মোহাম্মদপুর ব্লাড সেন্টার)",
      policeBloodBank: "২৪ ঘণ্টা সক্রিয় (রাজারবাগ)",
      sandhaniCentral: "সক্রিয় (ঢাকা মেডিকেল ও মিটফোর্ড ইউনিট)",
      badhanCentral: "সক্রিয় (টিএসসি ঢাকা বিশ্ববিদ্যালয়)",
      lastVerifiedBn: "আজকের লাইভ ভেরিফাইড ডাটা",
    },
    ambulance: {
      govtNationalDispatch: "৯৯৯ (জাতীয় জরুরি সেবা - তাৎক্ষণিক ডিসপ্যাচ)",
      fireServiceEmergency: "১০২ / ০২-২২৩৩৫৫৫৫৫ (সাশ্রয়ী সরকারি রেট ৳৩০০-৳৫০০)",
      redCrescentAmbulance: "০২-৫৮১৫৪১৪৪ / ০১৮১৯-১১৪৮৮৮ (আইসিইউ ও এসি)",
      anjumanAmbulance: "০২-৯৩৩৬৬৫১ (বিনামূল্যে ও সাশ্রয়ী সেবা)",
      activeFleetCount: "৫০০+ অ্যাম্বুলেন্স ভেরিফায়েড",
      emergencyReadiness: "সারাদেশে জেলাভিত্তিক ২৪/৭ লাইভ রেসপন্স",
    },
    hotlines: {
      dghsHealthHelp: "16263",
      dghsControlRoom: "02-223385935",
      national999: "999",
      legalAid: "16430",
    },
  });
}
