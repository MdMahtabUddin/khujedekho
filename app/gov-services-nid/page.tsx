import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";
import { buildGovServiceMetadata, buildGovServiceJsonLd } from "@/lib/govServicesSeo";

export const metadata: Metadata = buildGovServiceMetadata("nid");

const jsonLd = buildGovServiceJsonLd("nid");

export default function GovServicesNidPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
        <GovServicesContent initialTab="nid" detail />
      </Suspense>
    </>
  );
}
