import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "এনআইডি ও স্মার্ট কার্ড সেবা | KhujeDekho",
  description: "নতুন এনআইডি আবেদন, সংশোধন, ডাউনলোড ও ফি তালিকা।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-nid",
  },
};

export default function GovServicesNidPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="nid" />
    </Suspense>
  );
}
