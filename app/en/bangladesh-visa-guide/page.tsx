import React from "react";
import EnShell, { EnFaq, EnHero } from "@/components/en/EnShell";
import { enMetadata, enJsonLd } from "@/lib/enSeo";

// Facts checked 2026-12-27 against Bangladesh Police Special Branch /
// embassy guidance as reported by official and specialist sources:
// VOA eligible list, US$50 cash fee + processing, 30-day stay,
// pre-registration at voa.specialbranch.gov.bd, no general e-visa yet,
// advance visa via visa.gov.bd form + mission. Page tells readers to
// re-check the official source — rules change.
const FAQS = [
  { q: "Can I get a Bangladesh visa on arrival?", a: "Citizens of European countries (including the UK), the USA, Canada, Australia, New Zealand, Russia, China, Japan, Singapore, Malaysia, South Korea, Brunei, the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Egypt and Türkiye may be eligible for a visa on arrival for tourism, business, investment or official duty, at the immigration officer's discretion. Pre-register online before you fly and always re-check the official Special Branch portal, as the list changes." },
  { q: "How much does the Bangladesh visa on arrival cost?", a: "The official fee is US$50 in cash, plus a small processing fee, paid at the airport bank counter. Carry clean US dollar, euro or pound notes — cards are not accepted for this fee. You may also be asked to show at least US$500 in cash or on a credit card." },
  { q: "How long can I stay on a visa on arrival?", a: "A maximum of 30 days, single entry. It can usually be extended once for a further 30 days through the immigration authorities in Dhaka. Overstaying carries a daily fine plus the cost of a new visa, so extend before it expires." },
  { q: "Does Bangladesh have an e-visa?", a: "Not yet for general tourists. The online form at visa.gov.bd starts an advance visa application, but you still submit your passport to a Bangladesh embassy or consulate. Visa-on-arrival travellers pre-register at voa.specialbranch.gov.bd instead." },
  { q: "What documents should I carry?", a: "A passport valid for at least 6 months, a return or onward ticket, hotel booking or host address in Bangladesh, the visa fee in cash, and proof of funds. Business visitors should also carry an invitation letter from their Bangladeshi host company." },
];

export const metadata = enMetadata({
  title: "Bangladesh Visa Guide — Visa on Arrival, Fee & Who Is Eligible",
  description:
    "Who can get a Bangladesh visa on arrival, the US$50 fee, 30-day stay, documents to carry, online pre-registration and how to apply in advance at an embassy. Checked against official guidance — re-verify before travel.",
  path: "/en/bangladesh-visa-guide",
  banglaPath: "/",
  keywords: ["bangladesh visa on arrival", "bangladesh visa fee", "bangladesh tourist visa", "bangladesh e visa", "visa for bangladesh"],
});

const ELIGIBLE = ["European countries incl. UK", "United States", "Canada", "Australia", "New Zealand", "Russia", "China", "Japan", "Singapore", "Malaysia", "South Korea", "Brunei", "UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "Egypt", "Türkiye"];

export default function EnVisaGuidePage() {
  return (
    <EnShell active="/en/bangladesh-visa-guide" banglaHref="/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(enJsonLd({ name: "Bangladesh Visa Guide", path: "/en/bangladesh-visa-guide", faqs: FAQS })) }} />
      <EnHero accent="violet" eyebrow="Entry rules · checked 27 Dec 2026" title="Bangladesh Visa Guide"
        chips={["Visa on arrival: US$50 cash", "Stay up to 30 days", "Pre-register online", "No general e-visa yet"]}
        intro={<>Who can get a visa on arrival, what it costs and what to carry — summarised from Bangladesh Police Special Branch and embassy guidance. Rules change, so <a href="https://voa.specialbranch.gov.bd" target="_blank" rel="noopener noreferrer">re-check the official portal</a> before you travel.</>} />

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <section className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8 lg:col-span-2">
          <h2 className="text-xl font-black">Who is eligible for visa on arrival?</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">For tourism, business, investment or official duty, at the immigration officer&apos;s discretion:</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ELIGIBLE.map((c) => (<li key={c} className="rounded-full bg-violet-50 px-3 py-1.5 text-[13px] font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-200">{c}</li>))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">Citizens of countries with no Bangladesh mission, and foreign citizens of Bangladeshi origin with their spouse and children, may also qualify. Everyone else applies in advance at a Bangladesh embassy or consulate.</p>
        </section>
        <section className="rounded-[2rem] bg-zinc-950 p-6 text-white shadow-xl sm:p-8">
          <h2 className="text-xl font-black">At the airport</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-zinc-300">
            <li>Pre-register at <span className="font-bold text-white">voa.specialbranch.gov.bd</span> and print the acknowledgement.</li>
            <li>Pay <span className="font-bold text-white">US$50 cash</span> plus processing fee at the bank counter.</li>
            <li>Show passport (6+ months valid), return ticket, stay address and funds.</li>
            <li>Get a single-entry visa for up to <span className="font-bold text-white">30 days</span>.</li>
          </ol>
        </section>
      </div>

      <section className="mt-4 rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <h2 className="text-xl font-black">Applying in advance</h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
          <p>Bangladesh has <strong className="text-zinc-900 dark:text-zinc-100">no general e-visa yet</strong>. If you are not eligible for visa on arrival — or want a longer or multiple-entry stay — complete the form at <a className="font-bold text-violet-700 hover:underline dark:text-violet-300" href="https://www.visa.gov.bd" target="_blank" rel="noopener noreferrer">visa.gov.bd</a>, then submit your passport and documents to the nearest Bangladesh embassy or consulate. Advance-visa fees vary by nationality; confirm the current fee with the mission.</p>
          <p className="rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">This guide is general information checked on 27 December 2026, not legal advice. Visa policy can change at short notice — always confirm on the official Special Branch portal or with a Bangladesh mission before booking.</p>
        </div>
      </section>
      <EnFaq faqs={FAQS} />
    </EnShell>
  );
}
