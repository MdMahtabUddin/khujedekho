import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব (মেট্রোরেল, বাস, ট্রেন, লঞ্চ ও ফ্লাইট)",
  description:
    "ঢাকা মেট্রোরেল (MRT-6), লোকাল বাস রুট ও ভাড়া, আন্তঃনগর ট্রেন শিডিউল, সদরঘাট লঞ্চ সময়সূচি এবং বিমানবন্দর ফ্লাইট তথ্য এক পেজে — KhujeDekho।",
  keywords: [
    "dhaka metro rail schedule",
    "dhaka local bus route",
    "bangladesh railway train schedule",
    "sadarghat launch schedule",
    "মেট্রোরেল সময়সূচি",
    "ঢাকা বাস রুট",
    "ট্রেন ও লঞ্চ শিডিউল",
    "khujedekho transit",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit",
  },
  openGraph: {
    title: "বাংলাদেশ যাতায়াত ও ট্রানজিট হাব | KhujeDekho",
    description: "মেট্রোরেল, বাস, আন্তঃনগর ট্রেন, সদরঘাট লঞ্চ ও ফ্লাইটের লাইভ সময়সূচি।",
    url: "https://khujedekho.xyz/transit",
    type: "website",
    locale: "bn_BD",
  },
};

export default function TransitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
