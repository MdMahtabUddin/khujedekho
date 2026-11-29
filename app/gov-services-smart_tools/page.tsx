import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "জমি পরিমাপ, বিদ্যুৎ বিল, যাকাত ও বয়স ক্যালকুলেটর | KhujeDekho",
  description: "জমির পরিমাপ (শতক-কাঠা-বিঘা), বিদ্যুৎ বিল, যাকাত ক্যালকুলেটর এবং সরকারি চাকরির বয়স হিসাব ক্যালকুলেটর।",
  alternates: {
    canonical: "https://khujedekho.xyz/gov-services-smart_tools",
  },
};

export default function GovServicesSmartToolsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="smart_tools" />
    </Suspense>
  );
}
