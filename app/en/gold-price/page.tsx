import React from "react";
import Link from "next/link";
import EnShell, { EnFaq, EnHero } from "@/components/en/EnShell";
import GoldEn from "@/components/en/GoldEn";
import { enMetadata, enJsonLd } from "@/lib/enSeo";

const FAQS = [
  {
    q: "What is the gold price in Bangladesh today?",
    a: "Gold prices in Bangladesh are set by BAJUS (Bangladesh Jewellers Association) per gram for 22, 21 and 18 karat and traditional gold. The table above shows the current BAJUS rate per gram and per bhori, synced from the same source as our Bangla gold page.",
  },
  {
    q: "How many grams are in 1 bhori of gold?",
    a: "1 bhori equals 11.664 grams in Bangladesh. Traditionally 1 bhori is also counted as 16 ana or 96 roti (1 ana = 6 roti = 0.729 grams).",
  },
  {
    q: "Why does a jeweller charge more than the BAJUS rate?",
    a: "The BAJUS rate is the metal price only. Jewellery bills add government VAT and the shop's making charge (mojuri), so the final price is higher than the per-gram rate multiplied by the weight.",
  },
  {
    q: "What happens when I sell old gold in Bangladesh?",
    a: "Under BAJUS rules, hallmarked gold jewellery sold for cash is typically bought back at up to 10% below the current market rate, and exchanging old jewellery for new usually deducts up to 20%. Always confirm the deduction with the shop before selling.",
  },
];

export const metadata = enMetadata({
  title: "Gold Price in Bangladesh Today — BAJUS 22, 21 & 18 Karat Rate",
  description:
    "Today's BAJUS gold and silver price in Bangladesh per gram and per bhori for 22, 21 and 18 karat, with a metal-value calculator. Same source as the Bangla Mohor page, labelled with its freshness.",
  path: "/en/gold-price",
  banglaPath: "/gold",
  keywords: [
    "gold price in bangladesh today",
    "bajus gold price today",
    "22 karat gold price bangladesh",
    "gold price per bhori",
    "silver price in bangladesh",
  ],
});

export default function EnGoldPricePage() {
  return (
    <EnShell active="/en/gold-price" banglaHref="/gold">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(enJsonLd({ name: "Gold Price in Bangladesh", path: "/en/gold-price", faqs: FAQS })),
        }}
      />
      <EnHero accent="amber" eyebrow="Mohor · KhujeDekho gold brand" title="Gold Price in Bangladesh Today" chips={["BAJUS official rate","Per gram & per bhori","22 · 21 · 18 karat","Value calculator"]} intro={<>The official BAJUS rate for 22, 21 and 18 karat gold and silver — per gram and per bhori (11.664 grams).
        This is the English version of our Bangla{" "}
        <Link href="/gold" hrefLang="bn-BD">
          মোহর (Mohor) gold page
        </Link>
        , using exactly the same data source.</>} />
      <div className="mt-8">
        <GoldEn />
      </div>
      <section className="mt-10 max-w-3xl space-y-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
        <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100">How gold pricing works in Bangladesh</h2>
        <p>
          Unlike many countries, Bangladesh does not price gold purely off the international spot market. BAJUS, the
          national jewellers' association, publishes a fixed retail rate per gram for each purity, and shops across
          the country sell at that rate plus VAT and making charges. That is why the same 22 karat bangle costs the
          same metal price in Dhaka, Chattogram or Sylhet on a given day.
        </p>
        <p>
          22 karat (91.6% pure) is the most popular jewellery standard in Bangladesh, while 21 karat (87.5%) is
          stronger for stone-set pieces and 18 karat (75%) is used for lighter, modern designs. Traditional
          (sonaton) gold has no fixed hallmark purity and trades at the lowest rate.
        </p>
      </section>
      <EnFaq faqs={FAQS} />
    </EnShell>
  );
}
