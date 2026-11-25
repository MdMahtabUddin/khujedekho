import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "আয়কর, ভ্যাট ও ইউটিলিটি বিল গাইড | KhujeDekho",
  description: "অনলাইন আয়কর রিটার্ন, ই-টিআইএন ও বিদ্যুৎ-গ্যাস-পানি বিল পরিশোধের নিয়ম।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-tax_bills",
  },
};

export default function GovServicesTaxBillsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="tax_bills" />
    </Suspense>
  );
}
