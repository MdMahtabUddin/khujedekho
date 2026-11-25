import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও চেকার | KhujeDekho",
  description: "বাংলাদেশ ব্যাংক ১০০ টাকা প্রাইজবন্ড ড্র ফলাফল ও তাৎক্ষণিক নম্বর যাচাই।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-prizebond",
  },
};

export default function GovServicesPrizebondPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="prizebond" />
    </Suspense>
  );
}
