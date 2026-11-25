import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "জন্ম ও মৃত্যু নিবন্ধন (BDRIS) | KhujeDekho",
  description: "অনলাইনে জন্ম নিবন্ধন আবেদন, সংশোধন ও যাচাই।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-bdris",
  },
};

export default function GovServicesBdrisPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="bdris" />
    </Suspense>
  );
}
