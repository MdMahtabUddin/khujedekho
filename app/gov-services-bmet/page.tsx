import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "বিএমইটি ও প্রবাসী কর্মসংস্থান সেবা | KhujeDekho",
  description: "বিএমইটি রেজিস্ট্রেশন, স্মার্ট কার্ড ও প্রবাসী কল্যাণ সেবা।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-bmet",
  },
};

export default function GovServicesBmetPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="bmet" />
    </Suspense>
  );
}
