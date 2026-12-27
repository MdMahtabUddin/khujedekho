import React from "react";
import Link from "next/link";
import EnShell, { EnFaq, EnHero } from "@/components/en/EnShell";
import TravelEn, { type EnPlace } from "@/components/en/TravelEn";
import { enMetadata, enJsonLd } from "@/lib/enSeo";
import { BANGLADESH_TOURIST_PLACES } from "@/lib/touristPlacesData";

const CATEGORY_EN: Record<string, string> = {
  "ঐতিহাসিক ও দুর্গ": "History & Forts",
  "অবসর, পার্ক ও নদীতীর": "Parks & Riverside",
  "হাওর ও জলপ্রপাত": "Haors & Waterfalls",
  "চা বাগান ও প্রকৃতি": "Tea Gardens & Nature",
  "সমুদ্র ও দ্বীপ": "Sea & Islands",
  "পাহাড় ও মেঘ": "Hills & Clouds",
  "মাজার ও তীর্থ": "Shrines & Pilgrimage",
  "ধর্মীয় ও মাজার": "Shrines & Pilgrimage",
  "ধর্মীয় ও মাজার": "Shrines & Pilgrimage",
};

const FAQS = [
  {
    q: "What are the best places to visit in Bangladesh?",
    a: "The most visited places are Cox's Bazar (the world's longest natural sea beach), the Sundarbans mangrove forest, Saint Martin's Island, Sajek Valley, Srimangal's tea gardens, and Old Dhaka's Lalbagh Fort and Ahsan Manzil. The guide above lists 142 verified places across all 64 districts.",
  },
  {
    q: "When is the best time to visit Bangladesh?",
    a: "November to February is the most comfortable season — dry, sunny and mild. The monsoon (June to September) turns haors and waterfalls spectacular but makes hill and river travel harder.",
  },
  {
    q: "How many tourist places does this guide cover?",
    a: "142 places across all 8 divisions and 64 districts, from the same verified dataset as our Bangla GhureDekho guide, where each place also has entry fees, opening hours and how-to-reach details in Bangla.",
  },
  {
    q: "Is Bangladesh safe and easy to travel around?",
    a: "Bangladesh is generally welcoming to visitors, with dense bus, train and launch networks connecting every district. Dhaka traffic is slow, so plan extra time in the capital, dress modestly at religious sites, and carry small taka notes for local transport.",
  },
];

export const metadata = enMetadata({
  title: "Bangladesh Travel Guide — 142 Places to Visit in 64 Districts",
  description:
    "A practical Bangladesh travel guide: 142 verified places to visit across 64 districts — Cox's Bazar, Sundarbans, Sajek, Srimangal, Old Dhaka and more, with maps for every place.",
  path: "/en/travel-guide",
  banglaPath: "/tourist-places",
  keywords: [
    "bangladesh travel guide",
    "places to visit in bangladesh",
    "cox's bazar guide",
    "sundarbans tour",
    "dhaka tourist places",
  ],
});

export default function EnTravelGuidePage() {
  const places: EnPlace[] = BANGLADESH_TOURIST_PLACES.map((p) => ({
    id: p.id,
    nameEn: p.nameEn,
    districtEn: p.districtEn,
    divisionId: p.divisionId,
    categoryEn: CATEGORY_EN[p.categoryBn] || "Sightseeing",
    googleMapsUrl: p.googleMapsUrl,
  }));

  return (
    <EnShell active="/en/travel-guide" banglaHref="/tourist-places">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            enJsonLd({ name: "Bangladesh Travel Guide", path: "/en/travel-guide", faqs: FAQS })
          ),
        }}
      />
      <EnHero accent="orange" eyebrow="GhureDekho · KhujeDekho travel brand" title="Bangladesh Travel Guide" chips={["142 verified places","64 districts","Maps for every place","Best season: Nov–Feb"]} intro={<>{places.length} places to visit across all 64 districts — sea beaches, haors, tea gardens, hills and
        Mughal-era forts. This is the English index of our Bangla{" "}
        <Link href="/tourist-places" hrefLang="bn-BD">
          ঘুরে দেখো (GhureDekho) guide
        </Link>
        , where every place has fees, timings and routes in Bangla.</>} />
      <div className="mt-8">
        <TravelEn places={places} />
      </div>
      <EnFaq faqs={FAQS} />
    </EnShell>
  );
}
