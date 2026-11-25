import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "স্বাস্থ্যসেবা ও টিকাদান সময়সূচী | KhujeDekho",
  description: "সরকারি হাসপাতাল, ইপিআই টিকাদান ও জরুরি স্বাস্থ্যসেবা তথ্য।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-health_vaccine",
  },
};

export default function GovServicesHealthVaccinePage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="health_vaccine" />
    </Suspense>
  );
}
