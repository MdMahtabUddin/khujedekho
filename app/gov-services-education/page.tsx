import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "শিক্ষা বোর্ড ফলাফল ও বিশ্ববিদ্যালয় ভর্তি | KhujeDekho",
  description: "এসএসসি, এইচএসসি, জাতীয় বিশ্ববিদ্যালয় ও পাবলিক বিশ্ববিদ্যালয় ভর্তি তথ্য ও ফলাফল।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-education",
  },
};

export default function GovServicesEducationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="education" />
    </Suspense>
  );
}
