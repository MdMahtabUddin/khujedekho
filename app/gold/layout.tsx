// app/gold/layout.tsx - SEO Layout for BAJUS Live Gold & Silver Rates Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাজুস লাইভ স্বর্ণের দাম (২২, ২১ ও ১৮ ক্যারেট) ও ভরি ক্যালকুলেটর | KhujeDekho",
  description:
    "বাংলাদেশ জুয়েলার্স অ্যাসোসিয়েশন (BAJUS) অনুমোদিত আজকের ২২ ক্যারেট, ২১ ক্যারেট, ১৮ ক্যারেট ও সনাতন স্বর্ণের ভরি ও গ্রাম প্রতি লাইভ বাজারদর, আন্তর্জাতিক স্পট গোল্ড রেট এবং ভরি-আনা-রতি গহনা ক্যালকুলেটর।",
  keywords: [
    "আজকের স্বর্ণের দাম",
    "gold rate in bangladesh today",
    "২২ ক্যারেট স্বর্ণের দাম",
    "বাজুস স্বর্ণের দাম",
    "bajus gold price today",
    "স্বর্ণের ভরি কত টাকা",
    "gold vori calculator",
    "রূপার ভরি কত",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/gold",
  },
  openGraph: {
    title: "বাজুস লাইভ স্বর্ণ ও রূপার দর | KhujeDekho",
    description: "২২, ২১ ও ১৮ ক্যারেট স্বর্ণের আজকের ভরি ও গ্রাম প্রতি লাইভ বাজারদর ও ক্যালকুলেটর।",
    url: "https://khujedekho.vercel.app/gold",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "BAJUS Gold & Silver Rates - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাজুস লাইভ স্বর্ণ ও রূপার দর | KhujeDekho",
    description: "আজকের স্বর্ণের ভরি ও গ্রাম প্রতি লাইভ বাজারদর।",
    images: ["/logo-app-icon.jpg"],
  },
};

export default function GoldLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
