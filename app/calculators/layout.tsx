import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বয়স, জমি মাপ, বিদ্যুৎ বিল ও কিস্তি (EMI) ক্যালকুলেটর বাংলাদেশ ২০২৬ | KhujeDekho",
  description:
    "সরকারি চাকরির বয়স ক্যালকুলেটর, জমি মাপার ক্যালকুলেটর (শতাংশ, কাঠা, বিঘা, বর্গফুট), আবাসিক বিদ্যুৎ বিল হিসাব এবং ব্যাংক লোন/কিস্তি (EMI) ক্যালকুলেটর—সব একসাথে সম্পূর্ণ ফ্রি।",
  keywords: [
    "বয়স ক্যালকুলেটর",
    "সরকারি চাকরির বয়স হিসাব",
    "জমি মাপার ক্যালকুলেটর",
    "শতাংশ থেকে কাঠা",
    "১ কাঠা সমান কত বর্গফুট",
    "বিদ্যুৎ বিল ক্যালকুলেটর বাংলাদেশ",
    "কত ইউনিটে কত বিদ্যুৎ বিল",
    "লোন কিস্তি EMI ক্যালকুলেটর",
    "Age calculator Bangladesh",
    "Land unit converter BD",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/calculators",
  },
  openGraph: {
    title: "বাংলাদেশ নাগরিক ক্যালকুলেটর — বয়স, জমি, বিদ্যুৎ বিল ও EMI | KhujeDekho",
    description:
      "চাকরির বয়স হিসাব, জমি পরিমাপ (শতাংশ/কাঠা/বিঘা), বিদ্যুৎ বিল ও ব্যাংক লোনের কিস্তি সহজেই হিসাব করুন।",
    url: "https://khujedekho.xyz/calculators",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "KhujeDekho নাগরিক ক্যালকুলেটর",
      },
    ],
  },
};

export default function CalculatorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
