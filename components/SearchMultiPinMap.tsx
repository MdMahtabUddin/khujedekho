// components/SearchMultiPinMap.tsx - Interactive Status-Colored Pin Map for Search Results
"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { Navigation, PhoneCall, ExternalLink, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { toBanglaDigits } from "@/lib/openingHours";
import { OpenStatus } from "@/lib/types";

interface BusinessLocationItem {
  id: string;
  name: string;
  banglaName?: string;
  slug: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  banglaAddress?: string;
  phone?: string;
  verified?: boolean;
  ownerVerified?: boolean;
  distanceKm?: number | null;
  liveStatus?: {
    isOpen?: boolean;
    status?: string;
    banglaTodayHoursDisplay?: string;
    banglaReason?: string;
    nextChange?: string;
  };
}

interface SearchMultiPinMapProps {
  businesses: BusinessLocationItem[];
  userLat?: number | null;
  userLng?: number | null;
  onClose?: () => void;
}

export function SearchMultiPinMap({
  businesses,
  userLat,
  userLng,
  onClose,
}: SearchMultiPinMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessLocationItem | null>(null);

  // Filter businesses that have valid coordinates
  const validPlaces = useMemo(() => {
    return businesses.filter(
      (b) =>
        typeof b.latitude === "number" &&
        typeof b.longitude === "number" &&
        b.latitude > 20 &&
        b.latitude < 27 &&
        b.longitude > 88 &&
        b.longitude < 93
    );
  }, [businesses]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    let isMounted = true;

    async function initMap() {
      try {
        const L = (await import("leaflet")).default;

        // Ensure Leaflet CSS is loaded
        if (!document.getElementById("leaflet-css")) {
          const link = document.createElement("link");
          link.id = "leaflet-css";
          link.rel = "stylesheet";
          link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
          document.head.appendChild(link);
        }

        // Clean up previous instance if exists
        if (mapInstanceRef.current) {
          (mapInstanceRef.current as { remove: () => void }).remove();
          mapInstanceRef.current = null;
        }

        if (!mapContainerRef.current || !isMounted) return;

        // Determine center
        const defaultLat = userLat || (validPlaces[0]?.latitude ?? 23.7533);
        const defaultLng = userLng || (validPlaces[0]?.longitude ?? 90.3768);

        const map = L.map(mapContainerRef.current, {
          scrollWheelZoom: true,
          zoomControl: false,
        }).setView([defaultLat, defaultLng], validPlaces.length === 1 ? 14 : 12);

        mapInstanceRef.current = map;

        // Add zoom control at bottom right
        L.control.zoom({ position: "bottomright" }).addTo(map);

        // OpenStreetMap tile layer
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        }).addTo(map);

        // User GPS location marker
        if (userLat && userLng) {
          const userIcon = L.divIcon({
            className: "user-loc-pin",
            html: `
              <div style="position:relative; width:22px; height:22px; background:#2563eb; border:3px solid #ffffff; border-radius:50%; box-shadow:0 0 10px rgba(37,99,235,0.6);">
                <div style="position:absolute; inset:-6px; border-radius:50%; background:rgba(37,99,235,0.25); animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></div>
              </div>
            `,
            iconSize: [22, 22],
            iconAnchor: [11, 11],
          });
          L.marker([userLat, userLng], { icon: userIcon })
            .addTo(map)
            .bindTooltip("আপনার বর্তমান অবস্থান", { direction: "top", offset: [0, -10] });
        }

        // Group marker bounds
        const bounds = L.latLngBounds([]);
        if (userLat && userLng) {
          bounds.extend([userLat, userLng]);
        }

        validPlaces.forEach((b) => {
          if (!b.latitude || !b.longitude) return;

          const lat = b.latitude;
          const lng = b.longitude;
          bounds.extend([lat, lng]);

          // Status colors
          const status = b.liveStatus?.status;
          let pinColor = "#059669"; // Emerald (Open)
          let glowColor = "rgba(16,185,129,0.4)";
          let statusEmoji = "🟢";

          if (status === "CLOSING_SOON") {
            pinColor = "#d97706"; // Amber
            glowColor = "rgba(245,158,11,0.4)";
            statusEmoji = "🟡";
          } else if (status === "CLOSED") {
            pinColor = "#dc2626"; // Red
            glowColor = "rgba(239,68,68,0.3)";
            statusEmoji = "🔴";
          } else if (status === "UNKNOWN") {
            pinColor = "#64748b"; // Grey
            glowColor = "rgba(100,116,139,0.2)";
            statusEmoji = "⚪";
          }

          // Custom SVG Pin Marker
          const pinHtml = `
            <div style="
              cursor:pointer;
              display:flex;
              align-items:center;
              justify-content:center;
              width:34px;
              height:34px;
              background:${pinColor};
              border:2.5px solid #ffffff;
              border-radius:50% 50% 50% 0;
              transform:rotate(-45deg);
              box-shadow:0 4px 10px ${glowColor};
              transition:transform 0.15s ease;
            ">
              <span style="transform:rotate(45deg); font-size:12px; line-height:1;">${statusEmoji}</span>
            </div>
          `;

          const pinIcon = L.divIcon({
            className: `place-pin-${b.id}`,
            html: pinHtml,
            iconSize: [34, 34],
            iconAnchor: [17, 34],
            popupAnchor: [0, -34],
          });

          const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(map);

          marker.on("click", () => {
            setSelectedBusiness(b);
          });
        });

        // Fit map to show all pins if multiple
        if (validPlaces.length > 1) {
          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
        }
      } catch (err) {
        console.error("Leaflet map load error", err);
      }
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, [validPlaces, userLat, userLng]);

  return (
    <div className="relative w-full h-[520px] sm:h-[580px] rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-md bg-zinc-100 dark:bg-zinc-900">
      {/* Map DOM node */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Legend Bar */}
      <div className="absolute top-3 left-3 right-3 sm:right-auto z-10 flex flex-wrap items-center gap-2 rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-3.5 py-2 border border-zinc-200/80 dark:border-zinc-800 text-[11px] font-bold text-zinc-700 dark:text-zinc-200 shadow-xs">
        <span className="text-zinc-400">স্ট্যাটাস পিন:</span>
        <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> খোলা
        </span>
        <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> শীঘ্রই বন্ধ
        </span>
        <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> বন্ধ
        </span>
        <span className="flex items-center gap-1 text-zinc-500">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-400" /> অজানা
        </span>
        <span className="ml-auto text-zinc-400">
          {validPlaces.length} টি পিন
        </span>
      </div>

      {/* Close Map Overlay Button (If callback provided) */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 dark:bg-zinc-800/95 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 shadow-md hover:bg-zinc-100 cursor-pointer"
          title="ম্যাপ বন্ধ করুন"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Floating Bottom Business Preview Card upon pin click */}
      {selectedBusiness && (
        <div className="absolute bottom-4 left-3 right-3 sm:left-6 sm:right-auto sm:max-w-md z-20 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 shadow-xl animate-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 line-clamp-1">
                {selectedBusiness.banglaName || selectedBusiness.name}
              </h4>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                {selectedBusiness.banglaAddress || selectedBusiness.address}
                {typeof selectedBusiness.distanceKm === "number" && (
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold ml-1">
                    ({toBanglaDigits(selectedBusiness.distanceKm.toFixed(1))} কিমি দূরে)
                  </span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedBusiness(null)}
              className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="mb-3">
            {selectedBusiness.liveStatus && (
              <StatusBadge
                status={(selectedBusiness.liveStatus.status as OpenStatus) || "UNKNOWN"}
                banglaReason={selectedBusiness.liveStatus.banglaReason}
                nextChange={selectedBusiness.liveStatus.nextChange}
                size="sm"
              />
            )}
          </div>

          {/* 44px Action Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <a
              href={`tel:${selectedBusiness.phone || "999"}`}
              className="min-h-[44px] flex items-center justify-center gap-1 rounded-xl bg-emerald-700 text-white font-bold text-xs shadow-xs hover:bg-emerald-800 active:scale-95 transition-all"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>কল</span>
            </a>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedBusiness.latitude},${selectedBusiness.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center justify-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-zinc-100 active:scale-95 transition-all"
            >
              <Navigation className="h-3.5 w-3.5 text-emerald-600" />
              <span>রুট</span>
            </a>

            <Link
              href={`/business/${selectedBusiness.slug}`}
              className="min-h-[44px] flex items-center justify-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-100 active:scale-95 transition-all"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>বিস্তারিত</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
