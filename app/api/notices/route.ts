// app/api/notices/route.ts
import { NextResponse } from "next/server";
import { getDhakaNow } from "@/lib/openingHours";

interface CommunityNotice {
  id: string;
  author: string;
  area: string;
  banglaArea: string;
  message: string;
  category: "traffic" | "electricity" | "crowd" | "offer" | "holiday";
  timeAgo: string;
  upvotes: number;
  createdAt: string;
}

// In-memory persistent notices for real-time local updates
let communityNotices: CommunityNotice[] = [
  {
    id: "not-1",
    author: "রাকিব হাসান",
    area: "Dhanmondi 27",
    banglaArea: "ধানমন্ডি ২৭",
    message: "সাতমসজিদ রোডের সব রেস্টুরেন্ট ও ফুডকোর্ট এখন পূর্ণোদমে খোলা। জেনারেটর ব্যাকআপ সচল আছে।",
    category: "electricity",
    timeAgo: "১২ মিনিট আগে",
    upvotes: 24,
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: "not-2",
    author: "সুমাইয়া আক্তার",
    area: "New Market",
    banglaArea: "নিউ মার্কেট",
    message: "নিউ মার্কেটের ভেতরে আজ অনেক ভিড়। ফুটওভারব্রিজে জ্যাম নেই, ১ নং গেট দিয়ে সহজে ঢোকা যাচ্ছে।",
    category: "crowd",
    timeAgo: "২৫ মিনিট আগে",
    upvotes: 41,
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
  {
    id: "not-3",
    author: "ফারহান তানভীর",
    area: "Mirpur 10",
    banglaArea: "মিরপুর ১০ গোলচত্বর",
    message: "মেট্রোরেল চলাচল সম্পূর্ণ স্বাভাবিক। তামান্না ফার্মেসি ও ল্যাবএইড ২৪ ঘণ্টা খোলা রয়েছে।",
    category: "traffic",
    timeAgo: "৪০ মিনিট আগে",
    upvotes: 38,
    createdAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
  },
  {
    id: "not-4",
    author: "ডা. আরিফুল",
    area: "Bakshibazar",
    banglaArea: "ঢাকা মেডিকেল (DMCH)",
    message: "জরুরি টিকিট কাউন্টারে লাইন কম, ট্রমা ও জরুরি বিভাগ সার্বক্ষণিক প্রস্তুত।",
    category: "crowd",
    timeAgo: "১ ঘণ্টা আগে",
    upvotes: 56,
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "not-5",
    author: "নাফিসা",
    area: "Bashundhara R/A",
    banglaArea: "বসুন্ধরা আবাসিক এলাকা",
    message: "এভারকেয়ার হাসপাতাল ও যমুনা ফিউচার পার্কের সামনের রাস্তায় ট্রাফিক স্বাভাবিক।",
    category: "traffic",
    timeAgo: "১ ঘণ্টা ২০ মিনিট আগে",
    upvotes: 19,
    createdAt: new Date(Date.now() - 80 * 60 * 1000).toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    notices: communityNotices,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message, area, author, category } = body;

    if (!message || message.trim().length < 5) {
      return NextResponse.json(
        { error: "বার্তাটি কমপক্ষে ৫ অক্ষরের হতে হবে।" },
        { status: 400 }
      );
    }

    const newNotice: CommunityNotice = {
      id: `not-${Date.now()}`,
      author: author?.trim() || "স্থানীয় নাগরিক",
      area: area?.trim() || "Dhaka",
      banglaArea: area?.trim() || "ঢাকা",
      message: message.trim(),
      category: category || "crowd",
      timeAgo: "এইমাত্র",
      upvotes: 1,
      createdAt: new Date().toISOString(),
    };

    // Prepend notice
    communityNotices = [newNotice, ...communityNotices.slice(0, 19)];

    return NextResponse.json({
      success: true,
      notice: newNotice,
      notices: communityNotices,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to post notice" },
      { status: 500 }
    );
  }
}
