import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "বিআরটিএ ড্রাইভিং লাইসেন্স ও গাড়ি নিবন্ধন | KhujeDekho",
  description: "ড্রাইভিং লাইসেন্স, স্মার্ট কার্ড, ফিটনেস ও বিআরটিএ সরকারি ফি।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-brta",
  },
};

export default function GovServicesBrtaPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="brta" />
    </Suspense>
  );
}
