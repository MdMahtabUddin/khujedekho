// app/fuel-cng/layout.tsx - SEO Layout for Bangladesh Fuel Prices, CNG Rationing & Petrol Pumps Directory
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জ্বালানি তেলের দাম, সিএনজি রেশনিং সময় ও পেট্রোল পাম্প ডিরেক্টরি বাংলাদেশ",
  description:
    "আজকের বাংলাদেশ পেট্রোলিয়াম করপোরেশন (BPC) অফিশিয়াল জ্বালানি তেলের দাম (অকটেন, পেট্রোল, ডিজেল, সিএনজি, এলপিজি সিলিন্ডার)। লাইভ সিএনজি পাম্প খোলার সময়সূচি ও সন্ধ্যাকালীন রেশনিং ট্র্যাকার।",
  keywords: [
    "জ্বালানি তেলের দাম বাংলাদেশ",
    "fuel price in bangladesh today",
    "আজকের অকটেন দাম",
    "octane price in bd today",
    "আজকের পেট্রোল দাম",
    "petrol rate bangladesh",
    "ডিজেলের দাম",
    "diesel price bpc",
    "সিএনজি পাম্প খোলার সময়",
    "cng pump rationing time bd",
    "সিএনজি পাম্প কখন বন্ধ থাকে",
    "ঢাকা ২৪ ঘণ্টা পেট্রোল পাম্প",
    "24/7 petrol pump dhaka",
    "এলপিজি ১২ কেজি সিলিন্ডার মূল্য",
    "berc lpg cylinder price",
    "রিফুয়েলিং খরচ ক্যালকুলেটর",
    "ইভি চার্জিং স্টেশন ঢাকা",
    "ev charging station dhaka",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/fuel-cng",
  },
  openGraph: {
    title: "জ্বালানি তেলের দাম, সিএনজি রেশনিং ও পাম্প ডিরেক্টরি | KhujeDekho",
    description: "আজকের অকটেন, পেট্রোল, ডিজেল, সিএনজি সরকারি রেট এবং সিএনজি রেশনিং লাইভ কাউন্টডাউন।",
    url: "https://khujedekho.xyz/fuel-cng",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "জ্বালানি তেলের দাম, সিএনজি রেশনিং ও পাম্প ডিরেক্টরি - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ জ্বালানি তেল ও সিএনজি ডিরেক্টরি | KhujeDekho",
    description: "বিপিসি অনুমোদিত তেলের দাম, সিএনজি রেশনিং সময় ও ২৪/৭ পাম্পের তালিকা।",
    images: ["/opengraph-image"],
  },
};

const fuelCngJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "জ্বালানি তেল ও সিএনজি ডিরেক্টরি",
          "item": "https://khujedekho.xyz/fuel-cng",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "বর্তমানে বাংলাদেশে অকটেন ও পেট্রোলের সরকারি দাম কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "সরকার নির্ধারিত দর (ডিসেম্বর ২০২৬) অনুযায়ী অকটেন প্রতি লিটার ১৬৫.০০ টাকা, পেট্রোল ১৬০.০০ টাকা, ডিজেল ১৩৫.০০ টাকা এবং কেরোসিন ১৫৫.০০ টাকা (জ্বালানি ও খনিজ সম্পদ বিভাগের ৩০ নভেম্বর ২০২৬ প্রজ্ঞাপন, ১ ডিসেম্বর ২০২৬ থেকে কার্যকর)।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশে সিএনজি পাম্প প্রতিদিন কখন বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বিদ্যুৎ উৎপাদনে গ্যাস সরবরাহ নিশ্চিত করতে বিদ্যুৎ, জ্বালানি ও খনিজ সম্পদ মন্ত্রণালয়ের নির্দেশে প্রতিদিন বিকেল ৫:০০ টা থেকে রাত ১১:০০ টা পর্যন্ত (সন্ধ্যা পিক আওয়ার) সারাদেশের সকল সিএনজি ফিলিং স্টেশন গ্যাস বিক্রি বন্ধ রাখে। রাত ১১:০০ টার পর থেকে পরদিন বিকেল ৫:০০ টা পর্যন্ত সিএনজি স্টেশন খোলা থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "বর্তমানে ১২ কেজি এলপিজি সিলিন্ডারের বিইআরসি নির্ধারিত মূল্য কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "সরকার নির্ধারিত দর (ডিসেম্বর ২০২৬) অনুযায়ী বাংলাদেশ এনার্জি রেগুলেটরি কমিশন (BERC) ঘোষিত বাসাবাড়ির বেসরকারি ১২ কেজি এলপিজি (LPG) সিলিন্ডারের ভোক্তা পর্যায়ের দর ২,১৩৫ টাকা (৩ ডিসেম্বর ২০২৬ থেকে কার্যকর); অটোগ্যাস প্রতি লিটার ৯৫.৪১ টাকা।",
          },
        },
      ],
    },
  ],
};

export default function FuelCngLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fuelCngJsonLd) }}
      />
      {children}
    </>
  );
}
