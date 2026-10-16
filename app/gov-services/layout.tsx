// app/gov-services/layout.tsx - SEO Layout for Government Citizen Services Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জরুরি সরকারি হটলাইন ও নাগরিক সেবা ডিরেক্টরি বাংলাদেশ",
  description:
    "জাতীয় জরুরি সেবা ৯৯৯, নারী ও শিশু নির্যাতন প্রতিরোধ ১০৯, দুর্যোগের আগাম বার্তা ১০৯০, জাতীয় পরিচয়পত্র ১০৫, দুদক ১০৬ সহ সকল জরুরি সরকারি সেবা ও টোল-ফ্রি হেল্পলাইন।",
  keywords: [
    "জরুরি সরকারি হেল্পলাইন বাংলাদেশ",
    "জাতীয় জরুরি সেবা ৯৯৯",
    "সরকারি টোল ফ্রি হটলাইন",
    "দুদক হেল্পলাইন ১০৬",
    "জাতীয় পরিচয়পত্র এনআইডি হেল্পলাইন ১০৫",
    "নারী ও শিশু সহায়তা হটলাইন ১০৯",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services",
  },
  openGraph: {
    title: "জরুরি সরকারি হটলাইন ও সেবা | KhujeDekho",
    description: "সকল সরকারি জরুরি সেবা ও হেল্পলাইন ফোন নম্বর এক ক্লিকে।",
    url: "https://khujedekho.vercel.app/gov-services",
    type: "website",
  },
};

export default function GovServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
