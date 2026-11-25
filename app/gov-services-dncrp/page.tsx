import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "ভোক্তা অধিকার অভিযোগ (DNCRP) | KhujeDekho",
  description: "জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে অভিযোগ ও আইন।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-dncrp",
  },
};

export default function GovServicesDncrpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="dncrp" />
    </Suspense>
  );
}
