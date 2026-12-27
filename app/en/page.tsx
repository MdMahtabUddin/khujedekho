import React from "react";
import Link from "next/link";
import EnShell, { EnHero } from "@/components/en/EnShell";
import { enMetadata } from "@/lib/enSeo";

export const metadata = enMetadata({
  title: "Bangladesh in English — Gold Price, Currency, Travel, Visa & Prayer Times",
  description:
    "KhujeDekho in English: today's BAJUS gold price and USD to BDT rate in Bangladesh, a 142-place travel guide, Bangladesh visa-on-arrival guide and prayer times for Dhaka and all divisions.",
  path: "/en",
  banglaPath: "/",
  keywords: ["bangladesh in english", "bangladesh travel guide", "gold price in bangladesh", "usd to bdt", "bangladesh visa on arrival", "prayer times dhaka"],
});

const FACTS = [
  ["64", "districts covered"],
  ["142", "places in the travel guide"],
  ["8", "divisions for prayer times"],
  ["5", "currencies to taka"],
];

export default function EnHomePage() {
  return (
    <EnShell active="/en" banglaHref="/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "KhujeDekho — Bangladesh in English",
        url: "https://khujedekho.xyz/en",
        inLanguage: "en",
      }) }} />
      <EnHero accent="teal" eyebrow="KhujeDekho · Bangladesh in English" title="Bangladesh, explained in English"
        chips={["Gold price today", "USD to BDT", "142 places to visit", "Visa on arrival", "Prayer times"]}
        intro={<>For visitors, expatriates and the Bangladesh-curious: the rates, times and guides people actually search for — from the same verified sources as our <Link href="/" hrefLang="bn-BD">Bangla platform</Link>, with freshness labelled honestly.</>} />
      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="At a glance">
        {FACTS.map(([n, label]) => (
          <div key={label} className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-4xl font-black tracking-tight text-teal-700 dark:text-teal-400">{n}</p>
            <p className="mt-1 text-sm font-semibold text-zinc-500">{label}</p>
          </div>
        ))}
      </section>
      <section className="mt-10 rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <h2 className="text-2xl font-black tracking-tight">Why an English edition?</h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
          <p>Millions of Bangladeshis live abroad, and more travellers discover the world's longest sea beach, the Sundarbans and Old Dhaka every year. They search in English — so our most-searched information now has proper English pages that search engines can index, not just a language toggle.</p>
          <p>Every figure here matches its Bangla counterpart: the BAJUS gold rate, the hourly currency feed, the Islamic Foundation prayer schedule and the verified GhureDekho place dataset. Where a number can go stale, the page says so.</p>
        </div>
      </section>
    </EnShell>
  );
}
