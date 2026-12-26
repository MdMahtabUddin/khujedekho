import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সরকারি ই-জিপি দরপত্র ও বিপিপিএ (BPPA e-GP Tenders) লাইভ ফিড",
  description:
    "বাংলাদেশ পাবলিক প্রকিউরমেন্ট অথরিটি (BPPA) ও ই-জিপি (e-GP) সরকারি দরপত্র, টেন্ডার বিজ্ঞপ্তি ও ক্রয় সংক্রান্ত লাইভ নোটিশ — KhujeDekho।",
  keywords: [
    "bppa",
    "e-gp",
    "e-gp tender bangladesh",
    "সরকারি দরপত্র",
    "ই-জিপি টেন্ডার",
    "bppa tenders",
    "khujedekho",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/bppa-tenders",
  },
  openGraph: {
    title: "সরকারি ই-জিপি দরপত্র ও বিপিপিএ (BPPA) | KhujeDekho",
    description: "বাংলাদেশ সরকারি ক্রয় কর্তৃপক্ষ (BPPA) ও e-GP লাইভ দরপত্র তালিকা।",
    url: "https://khujedekho.xyz/bppa-tenders",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "সরকারি ই-জিপি দরপত্র ও বিপিপিএ (BPPA) - KhujeDekho",
      },
    ],
  },
};

const bppaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
        { "@type": "ListItem", "position": 2, "name": "BPPA ও e-GP দরপত্র", "item": "https://khujedekho.xyz/bppa-tenders" },
      ],
    },
    {
      "@type": "GovernmentService",
      "name": "BPPA ও e-GP সরকারি দরপত্র বিজ্ঞপ্তি",
      "serviceType": "Public Procurement & e-GP Tender Information",
      "provider": { "@type": "Organization", "name": "Bangladesh Public Procurement Authority (BPPA)", "url": "https://bppa.gov.bd" },
      "areaServed": "Bangladesh",
    },
  ],
};

export default function BppaTendersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bppaJsonLd) }}
      />
      {children}
    </>
  );
}
