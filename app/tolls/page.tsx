// app/tolls/page.tsx - Official Bangladesh Bridges, Elevated Expressway & Tunnel Toll Rate Directory
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Coins,
  MapPin,
  ShieldAlert,
  CreditCard,
  Gauge,
  Bus,
  Train,
  Fuel,
  PhoneCall,
} from "lucide-react";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import {
  ELEVATED_EXPRESSWAY_RAMPS,
  TOLL_PLAZAS_LIVE,
} from "@/lib/expresswayTollLive";
import { toBnDigit } from "@/lib/bangladeshDateHelper";

export default function TollsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/transit"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>ট্রানজিট হাবে ফিরুন</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/transit-buses"
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 transition-colors"
            >
              <Bus className="h-3.5 w-3.5 text-emerald-600" />
              <span>বাস রুট ও ভাড়া</span>
            </Link>
            <Link
              href="/transit-trains"
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 transition-colors"
            >
              <Train className="h-3.5 w-3.5 text-teal-600" />
              <span>ট্রেন শিডিউল</span>
            </Link>
            <Link
              href="/fuel-cng"
              className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 transition-colors"
            >
              <Fuel className="h-3.5 w-3.5 text-amber-600" />
              <span>জ্বালানি ও এলপিজি</span>
            </Link>
          </div>
        </div>

        {/* Clean Hero Header */}
        <header className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xs">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/70 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
            <Coins className="h-3.5 w-3.5" />
            <span>বাংলাদেশ সেতু কর্তৃপক্ষ (BBA) নির্ধারিত টোল তালিকা</span>
          </div>
          <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
            বাংলাদেশের সেতু, এক্সপ্রেসওয়ে ও টানেল টোল তালিকা
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            পদ্মা বহুমুখী সেতু, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে, কর্ণফুলী টানেল এবং যমুনা সেতুর যানবাহনভিত্তিক
            সরকারি টোল হার, নিষিদ্ধ যানবাহন, র‍্যাম্প প্রবেশ-প্রস্থান পয়েন্ট ও ইটিসি (ETC/FastPass) পেমেন্ট তথ্য।
          </p>

          {/* Quick Jump Anchors */}
          <div className="mt-5 flex flex-wrap gap-2">
            {bangladeshTollFacilities.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className="rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-transparent hover:border-emerald-300 dark:hover:border-emerald-800 px-3.5 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                {f.nameBn}
              </a>
            ))}
          </div>
        </header>

        {/* Official Toll Rate Tables */}
        <section className="space-y-6" aria-label="সরকারি টোল তালিকা">
          {bangladeshTollFacilities.map((facility) => (
            <article
              key={facility.id}
              id={facility.id}
              className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs scroll-mt-24"
            >
              <div className="p-5 sm:p-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 font-bold">
                      {facility.typeBn}
                    </span>
                    <span>দৈর্ঘ্য: {facility.lengthKm}</span>
                    <span>•</span>
                    <span>{facility.tollOperatorBn}</span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-black text-zinc-900 dark:text-white">
                    {facility.nameBn}{" "}
                    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                      ({facility.name})
                    </span>
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {facility.locationBn} — {facility.connectingRouteBn}
                    </span>
                  </p>
                </div>
              </div>

              {/* Vehicle Rates Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-950/60 border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                      <th className="py-3 px-5 sm:px-6">যানবাহনের ধরন</th>
                      <th className="py-3 px-5 sm:px-6 text-right">নির্ধারিত টোল (টাকা)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-sm">
                    {facility.rates.map((r, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors"
                      >
                        <td className="py-3 px-5 sm:px-6">
                          <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                            {r.vehicleTypeBn}
                          </div>
                          {r.noteBn && (
                            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                              {r.noteBn}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-5 sm:px-6 text-right font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          {typeof r.rateTk === "number"
                            ? `৳ ${toBnDigit(r.rateTk)}`
                            : `৳ ${r.rateTk}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer Info: Payment & Restrictions */}
              <div className="p-5 sm:p-6 bg-zinc-50/70 dark:bg-zinc-950/40 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <CreditCard className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-zinc-800 dark:text-zinc-200">
                      টোল পরিশোধের মাধ্যম
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {facility.paymentMethodsBn.join(" • ")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-zinc-800 dark:text-zinc-200">
                      নিষিদ্ধ যানবাহন ও নির্দেশনা
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {facility.prohibitedVehiclesBn}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Dhaka Elevated Expressway Ramps */}
        <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 space-y-4">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <Gauge className="h-5 w-5 text-sky-600" />
              <span>ঢাকা এলিভেটেড এক্সপ্রেসওয়ে র‍্যাম্প ও প্রবেশ/প্রস্থান পয়েন্ট</span>
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              বিমানবন্দর (কাওলা) থেকে ফার্মগেট পর্যন্ত প্রধান এন্ট্রি ও এক্সিট র‍্যাম্পসমূহের বিবরণ।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ELEVATED_EXPRESSWAY_RAMPS.map((ramp) => (
              <div
                key={ramp.rampId}
                className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/50 dark:bg-zinc-950/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white">
                    {ramp.nameBn}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                      ramp.type === "ENTRY"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                        : "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800"
                    }`}
                  >
                    {ramp.type === "ENTRY" ? "প্রবেশ (Entry)" : "প্রস্থান (Exit)"}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{ramp.locationBn}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {ramp.commuterTipBn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bridge Toll Plaza Control Rooms */}
        {TOLL_PLAZAS_LIVE.length > 0 && (
          <section className="rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white">
              টোল প্লাজা লেন ও জরুরি কন্ট্রোল রুম হেল্পলাইন
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TOLL_PLAZAS_LIVE.map((plaza, idx) => (
                <div
                  key={`${plaza.facilityId}-${idx}`}
                  className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 p-4 flex flex-col justify-between gap-2 bg-zinc-50/50 dark:bg-zinc-950/40"
                >
                  <div>
                    <div className="font-bold text-sm text-zinc-900 dark:text-white">
                      {plaza.facilityNameBn} — {plaza.tollPlazaSideBn}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      সচল লেন: {toBnDigit(plaza.openLanesCount)}/{toBnDigit(plaza.totalLanesCount)} •{" "}
                      {plaza.trafficConditionBn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-200/60 dark:border-zinc-800">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      ইটিসি ওয়েট: ~{toBnDigit(plaza.etcRfidWaitMinutes)} মি. • ক্যাশ: ~
                      {toBnDigit(plaza.cashWaitMinutes)} মি.
                    </span>
                    <a
                      href={`tel:${plaza.controlRoomHelpline}`}
                      className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>{plaza.controlRoomHelpline}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
