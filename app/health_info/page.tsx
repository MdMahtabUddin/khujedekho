import React from "react";
import Link from "next/link";
import UnifiedHealthHub from "@/components/UnifiedHealthHub";
import { ArrowLeft } from "lucide-react";

export default function HealthInfoPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>মূল পাতায় ফিরুন</span>
          </Link>
        </div>
        <UnifiedHealthHub headingAs="h1" brandLockup />
      </div>
    </div>
  );
}
