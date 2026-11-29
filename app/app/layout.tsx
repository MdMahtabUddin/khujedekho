import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KhujeDekho মোবাইল অ্যাপ ডাউনলোড ও ইনস্টল করুন (Android & iPhone) | KhujeDekho",
  description:
    "কোনো প্লে স্টোর বা অ্যাপ স্টোর ছাড়াই সরাসরি Android, iPhone ও ডেস্কটপে KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন—দ্রুত, হালকা (২ MB) ও অফলাইন সাপোর্টসহ।",
  alternates: {
    canonical: "https://khujedekho.xyz/app",
  },
};

export default function AppInstallLayout({ children }: { children: React.ReactNode }) {
  return children;
}
