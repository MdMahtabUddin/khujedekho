import React from "react";
import Link from "next/link";
import EnShell, { EnFaq, EnHero } from "@/components/en/EnShell";
import PrayerEn from "@/components/en/PrayerEn";
import { enMetadata, enJsonLd } from "@/lib/enSeo";

const FAQS = [
  {
    q: "What are today's prayer times in Dhaka, Bangladesh?",
    a: "Today's Fajr, Dhuhr, Asr, Maghrib and Isha times for Dhaka are shown in the cards above, following the Islamic Foundation Bangladesh schedule. Use the division selector for Chattogram, Sylhet, Khulna, Rajshahi, Barishal, Rangpur and Mymensingh.",
  },
  {
    q: "Which calculation method do these prayer times use?",
    a: "The times follow the Islamic Foundation Bangladesh published schedule for Dhaka, with fixed minute offsets for the other seven divisions — the same source as our Bangla prayer-times page. They are shown on the Asia/Dhaka clock (UTC+6) wherever you open the page.",
  },
  {
    q: "Why can my mosque's jamaat time differ from this page?",
    a: "This page shows the start time of each prayer window (waqt). Mosques set their own congregation (jamaat) time inside that window, often 10–30 minutes after the start, so a small difference is normal.",
  },
  {
    q: "What time is Jummah prayer in Bangladesh?",
    a: "Jummah replaces Dhuhr on Fridays. The Dhuhr window start is shown above; most mosques in Bangladesh hold the Jummah khutbah and prayer between about 1:00 PM and 1:45 PM.",
  },
];

export const metadata = enMetadata({
  title: "Prayer Times in Bangladesh Today — Dhaka & All Divisions",
  description:
    "Today's Fajr, Dhuhr, Asr, Maghrib and Isha prayer times for Dhaka and all 8 divisions of Bangladesh, with a 7-day timetable. Islamic Foundation Bangladesh schedule, shown on Dhaka time.",
  path: "/en/prayer-times",
  banglaPath: "/prayer-times",
  keywords: [
    "prayer times bangladesh",
    "prayer times dhaka today",
    "fajr time dhaka",
    "maghrib time bangladesh",
    "namaz time bangladesh",
  ],
});

export default function EnPrayerTimesPage() {
  return (
    <EnShell active="/en/prayer-times" banglaHref="/prayer-times">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            enJsonLd({ name: "Prayer Times in Bangladesh", path: "/en/prayer-times", faqs: FAQS })
          ),
        }}
      />
      <EnHero accent="emerald" eyebrow="Islamic Foundation Bangladesh schedule" title="Prayer Times in Bangladesh Today" chips={["Dhaka & 8 divisions","Next prayer countdown","7-day timetable","Asia/Dhaka clock"]} intro={<>Fajr, sunrise, Dhuhr, Asr, Maghrib and Isha for Dhaka and every division — the English version of our Bangla{" "}
        <Link href="/prayer-times" hrefLang="bn-BD">
          নামাজের সময় page
        </Link>
        , using the same schedule and division offsets.</>} />
      <div className="mt-8">
        <PrayerEn />
      </div>
      <EnFaq faqs={FAQS} />
    </EnShell>
  );
}
