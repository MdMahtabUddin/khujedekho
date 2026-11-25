import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "ই-পাসপোর্ট আবেদন, চেক ও ফি | KhujeDekho",
  description: "বাংলাদেশ ই-পাসপোর্ট আবেদন প্রক্রিয়া, পুলিশ ভেরিফিকেশন ও সরকারি ফি।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-passport",
  },
};

export default function GovServicesPassportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="passport" />
    </Suspense>
  );
}
