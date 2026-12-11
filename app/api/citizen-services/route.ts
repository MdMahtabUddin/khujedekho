// app/api/citizen-services/route.ts - Government e-Service portal status.
// Portal status is MEASURED per request (lightweight HEAD, GET fallback,
// 3s timeout): real online/offline + measured ms, or "unknown" when the
// check itself cannot be completed. No ping/status is ever invented.
import { NextResponse } from "next/server";
import { getDhakaDayInfo, getDhakaNow, getNextBangladeshHoliday, toBnDigit } from "@/lib/bangladeshDateHelper";

export const revalidate = 300;

export interface LiveGovPortalStatus {
  id: string;
  serviceTabId: string;
  nameBn: string;
  domain: string;
  url: string;
  helpline: string;
  onlineStatus: "online" | "offline" | "unknown";
  responseMs: number | null;
  checkedAt: string;
  onlineStatusBn: string;
  responsePingBn: string;
  processingTimeBn: string;
  govtFeeSummaryBn: string;
}

export async function GET() {
  const dhakaNow = getDhakaNow();
  const dayInfo = getDhakaDayInfo();
  const nextHoliday = getNextBangladeshHoliday();
  const isGovtHoliday = nextHoliday?.daysRemaining === 0;
  const dayOfWeek = dhakaNow.getDay(); // 0 = Sun ... 4 = Thu, 5 = Fri, 6 = Sat
  const hour24 = dhakaNow.getHours();
  const minute = dhakaNow.getMinutes();

  const isWeekend = dayOfWeek === 5 || dayOfWeek === 6; // Friday & Saturday
  const isPhysicalOfficeOpen = !isWeekend && !isGovtHoliday && hour24 >= 9 && hour24 < 17;

  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const periodBn =
    hour24 < 6
      ? "ভোর"
      : hour24 < 12
      ? "সকাল"
      : hour24 < 15
      ? "দুপুর"
      : hour24 < 18
      ? "বিকাল"
      : hour24 < 20
      ? "সন্ধ্যা"
      : "রাত";

  const mPad = minute < 10 ? `0${minute}` : `${minute}`;
  const hourlySessionBn = `পোর্টাল স্ট্যাটাস যাচাই: আজ ${periodBn} ${toBnDigit(hour12)}:${toBnDigit(mPad)} (সরাসরি চেক)`;
  const displayTimeBn = `${dayInfo.formattedDateBn} • ${periodBn} ${toBnDigit(hour12)}:${toBnDigit(mPad)}`;

  const physicalOfficeStatusBn = isPhysicalOfficeOpen
    ? "সরকারি ফিল্ড অফিস খোলা (সকাল ৯:০০ - বিকাল ৫:০০)"
    : isWeekend
    ? "সাপ্তাহিক ছুটি (শুক্র-শনি ফিল্ড অফিস বন্ধ • অনলাইন পোর্টাল ২৪/৭ খোলা)"
    : isGovtHoliday
    ? `সরকারি ছুটি (${nextHoliday?.nameBn || "ফিল্ড অফিস বন্ধ"} • অনলাইন পোর্টাল ২৪/৭ খোলা)`
    : "ফিল্ড অফিসের সময় সমাপ্ত (রবি-বৃহস্পতি ৯টা-৫টা • অনলাইন পোর্টাল ২৪/৭ খোলা)";

  const portalDefs: Omit<LiveGovPortalStatus, "onlineStatus" | "onlineStatusBn" | "responsePingBn" | "responseMs" | "checkedAt">[] = [
    {
      id: "portal-gd",
      serviceTabId: "gd_police",
      nameBn: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স",
      domain: "gd.police.gov.bd / pcc.police.gov.bd",
      url: "https://gd.police.gov.bd",
      helpline: "999 / 01320001428",
      processingTimeBn: "অনলাইন জিডি: ৩ মিনিটে কিউআর কপি • ক্লিয়ারেন্স: ৭-১০ কর্মদিবস",
      govtFeeSummaryBn: "জিডি ও মামলা: ১০০% ফ্রি • পুলিশ ক্লিয়ারেন্স: ৳৫০০ (ই-চালান)",
    },
    {
      id: "portal-brta",
      serviceTabId: "brta",
      nameBn: "বিআরটিএ ড্রাইভিং লাইসেন্স ও মোটরযান (BSP)",
      domain: "bsp.brta.gov.bd",
      url: "https://bsp.brta.gov.bd",
      helpline: "16107",
      processingTimeBn: "লার্নার কার্ড: তাৎক্ষণিক • ই-লাইসেন্স: বায়োমেট্রিকের পরপরই",
      govtFeeSummaryBn: "লার্নার: ৳৫১৮/৳৭৪৮ • স্মার্ট কার্ড DL: ৳৫,১৫১ (১০ বছর)",
    },
    {
      id: "portal-passport",
      serviceTabId: "passport",
      nameBn: "ই-পাসপোর্ট অনলাইন আবেদন ও স্ট্যাটাস",
      domain: "epassport.gov.bd",
      url: "https://www.epassport.gov.bd",
      helpline: "16445",
      processingTimeBn: "রেগুলার: ১৫-২১ দিন • এক্সপ্রেস: ৭-১০ দিন • সুপার এক্সপ্রেস: ২ দিন",
      govtFeeSummaryBn: "৪৮ পৃষ্ঠা: ৳৪,০২৫ - ৳১০,৩৫০ • ৬৪ পৃষ্ঠা: ৳৬,৩২৫ - ৳১৩,৮০০",
    },
    {
      id: "portal-nid",
      serviceTabId: "nid",
      nameBn: "জাতীয় পরিচয়পত্র (Smart NID) সেবা",
      domain: "services.nidw.gov.bd",
      url: "https://services.nidw.gov.bd",
      helpline: "105",
      processingTimeBn: "ডাউনলোড: তাৎক্ষণিক • সংশোধন ও রি-ইস্যু: ৩-১৫ কর্মদিবস",
      govtFeeSummaryBn: "নতুন ভোটার: ফ্রি • সংশোধন: ৳১১৫-৳৩৪৫ • রি-ইস্যু: ৳৩৪৫-৳৫৭৫",
    },
    {
      id: "portal-land",
      serviceTabId: "land_mutation",
      nameBn: "ভূমি ই-নামজারি, খতিয়ান ও খাজনা",
      domain: "land.gov.bd / mutation.land.gov.bd",
      url: "https://land.gov.bd",
      helpline: "16122",
      processingTimeBn: "ই-নামজারি: ২৮ কর্মদিবস • খাজনা দাখিলা: তাৎক্ষণিক",
      govtFeeSummaryBn: "ই-নামজারি মোট সরকারি ফি: ৳১,১৭০ • খতিয়ান (পর্চা): ৳১০০",
    },
    {
      id: "portal-bdris",
      serviceTabId: "bdris",
      nameBn: "জন্ম ও মৃত্যু নিবন্ধন যাচাই (BDRIS)",
      domain: "bdris.gov.bd",
      url: "https://bdris.gov.bd",
      helpline: "16122 / 333",
      processingTimeBn: "অনলাইন যাচাই: তাৎক্ষণিক • নতুন/সংশোধন: ৩-১০ কর্মদিবস",
      govtFeeSummaryBn: "০-৪৫ দিন: ফ্রি • ৫ বছর পর্যন্ত: ৳২৫ • ৫+ বছর: ৳৫০ • সংশোধন: ৳৫০-৳১০০",
    },
    {
      id: "portal-etin",
      serviceTabId: "public_demanded",
      nameBn: "এনবিআর ই-টিন (e-TIN) ও ই-রিটার্ন",
      domain: "etaxnbr.gov.bd",
      url: "https://etaxnbr.gov.bd",
      helpline: "333 / 09611777111",
      processingTimeBn: "ই-টিন ও জিরো রিটার্ন PSR স্লিপ: ৫ মিনিটে তাৎক্ষণিক ডাউনলোড",
      govtFeeSummaryBn: "১০০% ফ্রি (ই-টিন রেজিস্ট্রেশন ও অনলাইন রিটার্ন দাখিল)",
    },
    {
      id: "portal-rights",
      serviceTabId: "dncrp",
      nameBn: "ভোক্তা অধিকার (DNCRP) ও লিগ্যাল এইড",
      domain: "dncrp.portal.gov.bd / legalaid.gov.bd",
      url: "https://dncrp.portal.gov.bd",
      helpline: "16121 / 16430",
      processingTimeBn: "অভিযোগ দাখিল: ক্রয়ের ৩০ দিনের মধ্যে • লিগ্যাল এইড: তাৎক্ষণিক",
      govtFeeSummaryBn: "অভিযোগ ফ্রি (প্রমাণিত হলে জরিমানার ২৫% পুরস্কার) • সরকারি উকিল ফ্রি",
    },
  ];


  // Real lightweight status checks (pattern follows bd-open-data checkStatus,
  // plus measured latency and a GET fallback for portals that reject HEAD).
  async function checkPortal(url: string): Promise<{
    onlineStatus: "online" | "offline" | "unknown";
    responseMs: number | null;
  }> {
    const started = Date.now();
    try {
      let res = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(3000),
        headers: { "User-Agent": "KhujeDekho-StatusCheck/1.0 (+https://khujedekho.xyz)" },
      });
      if (res.status === 405 || res.status === 403) {
        // Some gov portals block HEAD/bots; retry once with GET before judging.
        res = await fetch(url, {
          method: "GET",
          redirect: "follow",
          signal: AbortSignal.timeout(3000),
          headers: { "User-Agent": "KhujeDekho-StatusCheck/1.0 (+https://khujedekho.xyz)" },
        });
      }
      const responseMs = Date.now() - started;
      // Any HTTP response < 500 means the portal server is reachable.
      return { onlineStatus: res.status < 500 ? "online" : "offline", responseMs };
    } catch {
      // Timeout/DNS/TLS failure: we cannot tell whether the portal is down
      // or only unreachable from here — report unknown, never a fake ping.
      return { onlineStatus: "unknown", responseMs: null };
    }
  }

  const checkedAt = new Date().toISOString();
  const portals: LiveGovPortalStatus[] = await Promise.all(
    portalDefs.map(async (def) => {
      const check = await checkPortal(def.url);
      return {
        ...def,
        onlineStatus: check.onlineStatus,
        onlineStatusBn:
          check.onlineStatus === "online"
            ? "অনলাইন সচল (যাচাইকৃত)"
            : check.onlineStatus === "offline"
            ? "সার্ভার ত্রুটি (যাচাইকৃত)"
            : "স্ট্যাটাস যাচাই করা যায়নি",
        responsePingBn:
          check.responseMs !== null ? `${toBnDigit(check.responseMs)} ms` : "—",
        responseMs: check.responseMs,
        checkedAt,
      };
    })
  );

  return NextResponse.json(
    {
      success: true,
      updatedAt: new Date().toISOString(),
      displayTimeBn,
      hourlySessionBn,
      isPhysicalOfficeOpen,
      physicalOfficeStatusBn,
      totalServicesCount: 10,
      portals,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=180",
      },
    }
  );
}
