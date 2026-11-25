import React, { Suspense } from "react";
import { GovServicesContent } from "@/components/GovServicesClient";

export default function GovServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent />
    </Suspense>
  );
}
