// components/BusAreaAutocomplete.tsx - Fast Bangla + Banglish Searchable Autocomplete for Bus Areas
"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { MapPin, X, ChevronDown, Check } from "lucide-react";

interface BusAreaAutocompleteProps {
  label: string;
  sublabel: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  accentColor?: "emerald" | "rose";
  options: string[];
}

// Convert English numbers to Bangla digits
function toBnDigits(str: string): string {
  return str.replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
}

// Common Banglish to Bangla area phonetics map
const BANGLISH_MAP: Record<string, string> = {
  mirpur: "মিরপুর",
  dhanmondi: "ধানমন্ডি",
  danmondi: "ধানমন্ডি",
  farmgate: "ফার্মগেট",
  motijheel: "মতিঝিল",
  motijhil: "মতিঝিল",
  uttara: "উত্তরা",
  mohammadpur: "মোহাম্মদপুর",
  gulshan: "গুলশান",
  gulsan: "গুলশান",
  banani: "বনানী",
  shahbagh: "শাহবাগ",
  shahbag: "শাহবাগ",
  sadarghat: "সদরঘাট",
  jatrabari: "যাত্রাবাড়ী",
  mohakhali: "মহাখালী",
  gazipur: "গাজীপুর",
  savar: "সাভার",
  kuril: "কুড়িল",
  panthapath: "পান্থপথ",
  gabtoli: "গাবতলী",
  gabtali: "গাবতলী",
  rampura: "রামপুরা",
  badda: "বাড্ডা",
  bashundhara: "বসুন্ধরা",
  basundhara: "বসুন্ধরা",
  bosundhara: "বসুন্ধরা",
  azimpur: "আজিমপুর",
  newmarket: "নিউ মার্কেট",
  "new market": "নিউ মার্কেট",
  khilgaon: "খিলগাঁও",
  malibagh: "মালিবাগ",
  kakrail: "কাকরাইল",
  moghbazar: "মগবাজার",
  agargaon: "আগারগাঁও",
  shyamoli: "শ্যামলী",
  syamoli: "শ্যামলী",
  kalyanpur: "কল্যাণপুর",
  shewrapara: "শেওড়াপাড়া",
  kazipara: "কাজীপাড়া",
  pallabi: "পল্লবী",
  airport: "বিমানবন্দর",
  kamalapur: "কমলাপুর",
  sayedabad: "সায়েদাবাদ",
  sayedbad: "সায়েদাবাদ",
  chawkbazar: "চকবাজার",
  gulistan: "গুলিস্তান",
  gulisthan: "গুলিস্তান",
  banglamotor: "বাংলামোটর",
  "bangla motor": "বাংলামোটর",
  "karwan bazar": "কারওয়ান বাজার",
  "kawran bazar": "কারওয়ান বাজার",
  karwanbazar: "কারওয়ান বাজার",
  ecb: "ইসিবি",
  "ecb chattar": "ইসিবি চত্বর",
  "japan garden": "জাপান গার্ডেন",
  "japan garden city": "জাপান গার্ডেন সিটি",
  japangarden: "জাপান গার্ডেন",
  kalshi: "কালশী",
  signboard: "সাইনবোর্ড",
  demra: "ডেমরা",
  postogola: "পোস্তগোলা",
  babubazar: "বাবুবাজার",
  tongi: "টঙ্গী",
  babu: "বাবু",
  chittagong: "চিটাগাং",
  "chittagong road": "চিটাগাং রোড",
  signbord: "সাইনবোর্ড",
  fulbaria: "ফুলবাড়িয়া",
};

export function BusAreaAutocomplete({
  label,
  sublabel,
  placeholder,
  value,
  onChange,
  accentColor = "emerald",
  options,
}: BusAreaAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync internal search query when external value changes (React recommended pattern)
  if (value !== prevValue) {
    setPrevValue(value);
    setSearchQuery(value);
  }

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Reset query to selected value if user blurred without selecting
        setSearchQuery(value);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  // Fuzzy & Multi-script filter
  const filteredOptions = useMemo(() => {
    const rawQuery = searchQuery.trim().toLowerCase();
    if (!rawQuery) return options;

    // Check direct Bangla match
    const directMatches = options.filter((opt) =>
      opt.toLowerCase().includes(rawQuery)
    );
    if (directMatches.length > 0) return directMatches;

    // Transliterate Banglish keywords & numbers
    let transliterated = rawQuery;
    for (const [enKey, bnVal] of Object.entries(BANGLISH_MAP)) {
      if (rawQuery.includes(enKey)) {
        transliterated = transliterated.replace(enKey, bnVal);
      }
    }
    transliterated = toBnDigits(transliterated);

    const transliteratedMatches = options.filter((opt) =>
      opt.toLowerCase().includes(transliterated.toLowerCase())
    );
    if (transliteratedMatches.length > 0) return transliteratedMatches;

    // Fallback partial token match
    const tokens = transliterated.split(/\s+/).filter(Boolean);
    return options.filter((opt) =>
      tokens.some((token) => opt.toLowerCase().includes(token.toLowerCase()))
    );
  }, [options, searchQuery]);

  const isEmerald = accentColor === "emerald";
  const labelColorClass = isEmerald ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400";
  const iconColorClass = isEmerald ? "text-emerald-600" : "text-rose-600";
  const focusBorderClass = isEmerald ? "focus-within:border-emerald-500" : "focus-within:border-rose-500";
  const highlightBgClass = isEmerald ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200" : "bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";

  return (
    <div
      ref={containerRef}
      className={`relative rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2.5 space-y-1 shadow-2xs transition-colors ${focusBorderClass}`}
    >
      <label className={`text-[10px] font-black uppercase flex items-center justify-between ${labelColorClass}`}>
        <span className="flex items-center gap-1">
          <MapPin className={`h-3.5 w-3.5 ${iconColorClass}`} />
          <span>{label}</span>
        </span>
        <span className="text-[9px] font-medium text-zinc-400 lowercase">{sublabel}</span>
      </label>

      {/* Input container */}
      <div className="relative flex items-center min-h-[44px]">
        <input
          type="text"
          value={searchQuery}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-xs font-bold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none pr-14"
        />

        {/* Clear (X) and Dropdown Toggle */}
        <div className="absolute right-0 flex items-center gap-1">
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onChange("");
                setIsOpen(true);
              }}
              title="মুছে ফেলুন"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            title="তালিকায় খুঁজুন"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
          >
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-850 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="max-h-56 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800 scrollbar-thin">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onChange("");
                setIsOpen(false);
              }}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-left text-xs font-bold text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 flex items-center justify-between cursor-pointer"
            >
              <span>-- যে কোনো এলাকা --</span>
              {!value && <Check className="h-3.5 w-3.5 text-emerald-600" />}
            </button>

            {filteredOptions.length > 0 ? (
              filteredOptions.map((area) => {
                const isSelected = value === area;
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => {
                      setSearchQuery(area);
                      onChange(area);
                      setIsOpen(false);
                    }}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 text-left text-xs font-bold transition-colors flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? highlightBgClass
                        : "text-zinc-850 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <span>{area}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="p-4 text-center text-xs text-zinc-500 space-y-1">
                <p className="font-bold">কোনো এলাকা মেলেনি</p>
                <p className="text-[11px] text-zinc-400">বানান সঠিক করে লিখুন (যেমন: mirpur 10, ধানমন্ডি)</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
