import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "নাগরিক স্মার্ট টুলস ও ক্যালকুলেটর | KhujeDekho",
  description: "জমির পরিমাপ, বিদ্যুৎ বিল ক্যালকুলেটর, যাকাত ক্যালকুলেটর ও নাগরিক সেবা টুলস।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-smart_tools",
  },
};

export default function GovServicesSmartToolsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="smart_tools" />
    </Suspense>
  );
}
