import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "সরকারি চাকরি ও মেগা সার্কুলার | KhujeDekho",
  description: "সকল সরকারি চাকরি সার্কুলার, আবেদনের শেষ সময়, লাইভ নোটিশ বোর্ড ও টেলিটক আবেদন গাইড।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-jobs",
  },
};

export default function GovServicesJobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="jobs" />
    </Suspense>
  );
}
