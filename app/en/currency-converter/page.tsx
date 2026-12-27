import React from "react";
import Link from "next/link";
import EnShell, { EnFaq, EnHero } from "@/components/en/EnShell";
import CurrencyEn from "@/components/en/CurrencyEn";
import { enMetadata, enJsonLd } from "@/lib/enSeo";

const FAQS = [
  {
    q: "How much is 1 US dollar in Bangladeshi taka today?",
    a: "The USD card above shows today's mid-market USD to BDT rate, synced hourly from Open Exchange Rates — the same feed behind our Bangla forex page. Banks in Bangladesh typically buy dollars slightly below this rate and sell slightly above it.",
  },
  {
    q: "What is the Saudi riyal (SAR) and UAE dirham (AED) rate in Bangladesh?",
    a: "SAR and AED cards above show the current taka rate for each. These are the two most-searched remittance currencies in Bangladesh; the amount your family receives also depends on the channel (bank, mobile wallet or exchange house) and the government remittance cash incentive where it applies.",
  },
  {
    q: "Why does the rate I get differ from this converter?",
    a: "This converter uses the mid-market rate. Every bank and money changer adds a spread: their buying rate is lower and their selling rate is higher. Cash (kerb/open market) rates can differ again. Compare the buying rate of a few banks before exchanging a large amount.",
  },
  {
    q: "How often do these rates update?",
    a: "The feed refreshes hourly. If the live feed is ever unavailable, the page labels the figures as reference rates instead of presenting them as live, so you always know how fresh the number is.",
  },
];

export const metadata = enMetadata({
  title: "Currency Converter — USD, EUR, GBP, SAR, AED to BDT (Taka)",
  description:
    "Convert US dollar, euro, British pound, Saudi riyal and UAE dirham to Bangladeshi taka at today's mid-market rate, synced hourly. English version of the KhujeDekho forex page.",
  path: "/en/currency-converter",
  banglaPath: "/forex",
  keywords: [
    "usd to bdt today",
    "dollar rate in bangladesh today",
    "sar to bdt",
    "aed to bdt",
    "currency converter bangladesh taka",
  ],
});

export default function EnCurrencyConverterPage() {
  return (
    <EnShell active="/en/currency-converter" banglaHref="/forex">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            enJsonLd({ name: "Currency Converter to BDT", path: "/en/currency-converter", faqs: FAQS })
          ),
        }}
      />
      <EnHero accent="sky" eyebrow="USD · EUR · GBP · SAR · AED to BDT" title="Currency Converter to Bangladeshi Taka" chips={["Hourly rate feed","Remittance currencies","Mid-market rate","Freshness labelled"]} intro={<>Today's dollar, euro, pound, riyal and dirham rate in taka — the English version of our Bangla{" "}
        <Link href="/forex" hrefLang="bn-BD">
          বৈদেশিক মুদ্রার রেট page
        </Link>
        , using the same hourly rate feed.</>} />
      <div className="mt-8">
        <CurrencyEn />
      </div>
      <EnFaq faqs={FAQS} />
    </EnShell>
  );
}
