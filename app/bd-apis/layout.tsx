// app/bd-apis/layout.tsx - SEO Layout for Open Bangladesh Civic APIs Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ ওপেন সিভিক ও ট্রানজিট ডেভেলপার API | KhujeDekho",
  description:
    "বাংলাদেশ ট্রেন শিডিউল, ঢাকা বাস রুট, লাইভ লোডশেডিং, টিসিবি ন্যায্যমূল্য পণ্য ও কাঁচাবাজার দরদামের ওপেন রেস্ট (REST) API ডকুমেন্টেশন ও ডেভেলপার ইন্টিগ্রেশন কিট।",
  keywords: [
    "Bangladesh open API",
    "বাংলাদেশ পাবলিক এপিআই",
    "Dhaka transit API",
    "Bangladesh train schedule API",
    "TCB price API bd",
    "Weather AQI API Dhaka",
    "KhujeDekho developer API",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/bd-apis",
  },
  openGraph: {
    title: "বাংলাদেশ ওপেন সিভিক API হাব | KhujeDekho",
    description: "নাগরিক ও ট্রানজিট ডেটাবেজের সহজ ও উন্মুক্ত ডেভেলপার এপিআই।",
    url: "https://khujedekho.vercel.app/bd-apis",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Open Bangladesh Civic APIs - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ ডেভেলপার সিভিক API | KhujeDekho",
    description: "উন্মুক্ত ট্রানজিট ও নাগরিক তথ্যের ডেভ এপিআই ডকুমেন্টেশন।",
    images: ["/logo-app-icon.jpg"],
  },
};

export default function BdApisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
