// app/transit-flights/layout.tsx - SEO layout for Dhaka airport live flight board
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা বিমানবন্দর লাইভ ফ্লাইট — আজকের ছাড়া ও আসা",
  description:
    "হযরত শাহজালাল বিমানবন্দরের আজকের আন্তর্জাতিক ফ্লাইটের লাইভ অবস্থা ও আকাশে থাকা ফ্লাইটের আসল অবস্থান — ছাড়া, আসা, বিলম্ব, বাতিল, টার্মিনাল ও গেট HSIA অফিসিয়াল বোর্ড থেকে।",
  keywords: [
    "ঢাকা বিমানবন্দর ফ্লাইট লাইভ",
    "শাহজালাল বিমানবন্দর ফ্লাইট স্ট্যাটাস",
    "Dhaka airport flight status live",
    "HSIA flight info",
    "বিমান বাংলাদেশ ফ্লাইট স্ট্যাটাস",
    "ইউএস বাংলা ফ্লাইট স্ট্যাটাস",
    "ঢাকা বিমানবন্দর হেল্পলাইন ১৩৬০০",
    "flight delayed cancelled Dhaka airport",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-flights",
  },
  openGraph: {
    title: "ঢাকা বিমানবন্দর লাইভ ফ্লাইট অবস্থা | KhujeDekho",
    description:
      "আজকের আন্তর্জাতিক ফ্লাইটের ছাড়া, আসা, বিলম্ব ও বাতিল — HSIA অফিসিয়াল বোর্ড থেকে লাইভ।",
    url: "https://khujedekho.xyz/transit-flights",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ঢাকা বিমানবন্দর লাইভ ফ্লাইট অবস্থা - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা বিমানবন্দর লাইভ ফ্লাইট | KhujeDekho",
    description:
      "আজকের ফ্লাইটের লাইভ ছাড়া, আসা, বিলম্ব ও বাতিলের তথ্য।",
    images: ["/opengraph-image"],
  },
};

const flightJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম (Home)",
          item: "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "সফরনামা • Safarnama",
          item: "https://khujedekho.xyz/transit",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ফ্লাইট ও বিমানবন্দর",
          item: "https://khujedekho.xyz/transit-flights",
        },
      ],
    },
    {
      "@type": "Service",
      name: "ঢাকা বিমানবন্দর লাইভ ফ্লাইট তথ্য",
      serviceType: "Live Airport Flight Status",
      provider: {
        "@type": "Organization",
        name: "KhujeDekho",
        url: "https://khujedekho.xyz",
      },
      areaServed: "Bangladesh",
      description:
        "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দরের আজকের আন্তর্জাতিক ফ্লাইটের লাইভ ছাড়া, আসা, বিলম্ব ও বাতিলের তথ্য HSIA অফিসিয়াল বোর্ড থেকে",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "এই তথ্য কতটা লাইভ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আন্তর্জাতিক ছাড়া/আসার তালিকা সরাসরি HSIA অফিসিয়াল বোর্ড থেকে আসে এবং প্রতি ২ মিনিটে হালনাগাদ হয়। লাইভ অবস্থান বিমানের ADS-B সংকেত থেকে আসে, প্রতি ১ মিনিটে হালনাগাদ হয়।",
          },
        },
        {
          "@type": "Question",
          name: "ফ্লাইট কখন ছেড়েছে, সেটা জানবো কীভাবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HSIA বোর্ডে আসল ছাড়া/পৌঁছানোর সময় প্রকাশ হয় না — শুধু নির্ধারিত সময় ও বিলম্ব হলে হালনাগাদ সময় থাকে। তাই এখানে বোর্ডের সময় ও কতক্ষণ বাকি/পেরিয়েছে তা দেখানো হয়। ফ্লাইট আকাশে থাকলে লাইভ অবস্থানেই বোঝা যাবে সেটি ছেড়েছে।",
          },
        },
        {
          "@type": "Question",
          name: "সব ফ্লাইটের লাইভ অবস্থান দেখা যায় না কেন?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "লাইভ অবস্থান আসে বিমানের ADS-B সংকেত থেকে, যা মাটির রিসিভার ধরতে পারলেই পাওয়া যায়। দূরের আকাশে বা রিসিভার কম থাকা এলাকায় সংকেত মেলে না, আবার কিছু এয়ারলাইন্স আলাদা কলসাইন ব্যবহার করে। যেখানে নিশ্চিত মিল নেই, সেখানে আমরা অনুমান করা অবস্থান দেখাই না।",
          },
        },
        {
          "@type": "Question",
          name: "আমার ফ্লাইট তালিকায় নেই কেন?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "এই বোর্ডে শুধু আজকের আন্তর্জাতিক ফ্লাইট থাকে। অভ্যন্তরীণ ফ্লাইট, আগামীকালের ফ্লাইট বা চট্টগ্রাম/সিলেটের ফ্লাইট এখানে থাকবে না — এয়ারলাইন্সের সাইটে দেখুন।",
          },
        },
        {
          "@type": "Question",
          name: "ফ্লাইট বাতিল বা বিলম্ব হলে কী করবো?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "সবার আগে এয়ারলাইন্সের হটলাইন বা অফিসিয়াল সাইটে যোগাযোগ করুন — রি-বুকিং ও রিফান্ডের সিদ্ধান্ত এয়ারলাইন্সই দেয়। বিমানবন্দরের তথ্যের জন্য হটলাইন ১৩৬০০।",
          },
        },
      ],
    },
  ],
};

export default function FlightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(flightJsonLd) }}
      />
      {children}
    </>
  );
}
