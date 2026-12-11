import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KhujeDekho মোবাইল অ্যাপ ডাউনলোড ও ইনস্টল করুন (Android & iPhone)",
  description:
    "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
  alternates: {
    canonical: "https://khujedekho.xyz/app",
  },
  openGraph: {
    title: "KhujeDekho মোবাইল অ্যাপ ডাউনলোড ও ইনস্টল করুন (Android & iPhone) | KhujeDekho (খুঁজে দেখো)",
    description: "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
    url: "https://khujedekho.xyz/app",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KhujeDekho মোবাইল অ্যাপ ডাউনলোড ও ইনস্টল করুন (Android & iPhone) - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KhujeDekho মোবাইল অ্যাপ ডাউনলোড ও ইনস্টল করুন (Android & iPhone) | KhujeDekho",
    description: "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
    images: ["/opengraph-image"],
  },
};

export default function AppInstallLayout({ children }: { children: React.ReactNode }) {
  return children;
}
