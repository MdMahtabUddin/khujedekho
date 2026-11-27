import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "যোগাযোগ করুন (Contact Us) - KhujeDekho",
  description:
    "KhujeDekho (খুঁজে দেখো) টিমের সাথে যোগাযোগ করুন। তথ্য সংশোধন, নতুন প্রতিষ্ঠান যুক্ত করা বা যেকোনো পরামর্শের জন্য মেসেজ পাঠান।",
  alternates: {
    canonical: "https://khujedekho.xyz/contact",
  },
  openGraph: {
    title: "যোগাযোগ করুন | KhujeDekho (খুঁজে দেখো)",
    description: "KhujeDekho টিমের সাথে সরাসরি যোগাযোগ করুন।",
    url: "https://khujedekho.xyz/contact",
    type: "website",
    locale: "bn_BD",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
