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

export default function BppaTendersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
