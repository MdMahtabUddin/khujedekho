import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "জনপ্রিয় ও জরুরি সরকারি সেবাসমূহ | KhujeDekho",
  description: "বাংলাদেশের গুরুত্বপূর্ণ ও জরুরি নাগরিক সরকারি সেবা।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-public_demanded",
  },
};

export default function GovServicesPublicDemandedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="public_demanded" />
    </Suspense>
  );
}
