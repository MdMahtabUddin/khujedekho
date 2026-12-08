import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জরুরি স্বাস্থ্য, হাসপাতাল, অ্যাম্বুলেন্স ও ব্লাড ব্যাংক গাইড",
  description:
    "বাংলাদেশের ৬৪ জেলার সরকারি মেডিকেল কলেজ হাসপাতাল, ওপিডি টিকিট সময়সূচি, ২৪/৭ অ্যাম্বুলেন্স, রক্তদান ও ব্লাড ব্যাংক এবং প্রাইভেট ডায়াগনস্টিক টেস্ট ফি।",
  keywords: [
    "জরুরি স্বাস্থ্য বাংলাদেশ",
    "সরকারি হাসপাতাল ওপিডি সময়সূচি",
    "২৪ ঘণ্টা অ্যাম্বুলেন্স ঢাকা",
    "ব্লাড ব্যাংক বাংলাদেশ",
    "মেডিকেল টেস্ট ফি",
    "স্বাস্থ্য বাতায়ন ১৬২৬৩",
    // Folded in from the former /hospitals page (merged into this hub)
    "জরুরি হাসপাতাল ঢাকা",
    "Dhaka emergency hospital list",
    "ঢাকা মেডিকেল কলেজ হাসপাতাল ফোন নম্বর",
    "আইসিইউ বেড হেল্পলাইন ঢাকা",
    "ICU bed helpline bangladesh",
    "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল",
    "সিলেট এম এ জি ওসমানী মেডিকেল",
    "জাতীয় জরুরি হেল্পলাইন ৯৯৯",
    "সরকারি হাসপাতাল তালিকা",
    "dhaka 24/7 hospital emergency number",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/health_info",
  },
  openGraph: {
    title: "জরুরি স্বাস্থ্য, হাসপাতাল ও ব্লাড ব্যাংক | KhujeDekho",
    description:
      "৬৪ জেলার সরকারি হাসপাতাল, ২৪/৭ অ্যাম্বুলেন্স, ব্লাড ব্যাংক ও মেডিকেল টেস্ট ফি।",
    url: "https://khujedekho.xyz/health_info",
    type: "website",
  },
};

export default function HealthInfoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
