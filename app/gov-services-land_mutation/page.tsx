import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "ই-নামজারি, খতিয়ান ও ভূমি সেবা | KhujeDekho",
  description: "অনলাইনে জমির খতিয়ান, ই-নামজারি আবেদন ও ভূমি উন্নয়ন কর।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-land_mutation",
  },
};

export default function GovServicesLandMutationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="land_mutation" />
    </Suspense>
  );
}
