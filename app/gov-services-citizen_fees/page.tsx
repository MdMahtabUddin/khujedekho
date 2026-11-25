import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "সকল সরকারি ফি ও নাগরিক সেবা তালিকা | KhujeDekho",
  description: "পাসপোর্ট, এনআইডি, বিআরটিএ, ভূমি ও জন্ম নিবন্ধনের সরকারি ফি তালিকা।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-citizen_fees",
  },
};

export default function GovServicesCitizenFeesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="citizen_fees" />
    </Suspense>
  );
}
