import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "অনলাইন জিডি ও পুলিশ ক্লিয়ারেন্স | KhujeDekho",
  description: "থানায় না গিয়ে অনলাইন জিডি, পুলিশ ক্লিয়ারেন্স ও জরুরি হটলাইন।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-gd_police",
  },
};

export default function GovServicesGdPolicePage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="gd_police" />
    </Suspense>
  );
}
