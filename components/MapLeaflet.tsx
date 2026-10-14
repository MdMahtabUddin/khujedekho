// components/MapLeaflet.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Navigation, MapPin } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface MapLeafletProps {
  latitude: number;
  longitude: number;
  name: string;
  address: string;
  googleMapsUrl?: string;
}

export function MapLeaflet({
  latitude,
  longitude,
  name,
  address,
  googleMapsUrl,
}: MapLeafletProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const { lang, t } = useLanguage();

  useEffect(() => {
    let mapInstance: any = null;

    async function initLeaflet() {
      try {
        const L = (await import("leaflet")).default;
        // Import leaflet stylesheet dynamically
        if (!document.getElementById("leaflet-css")) {
          const link = document.createElement("link");
          link.id = "leaflet-css";
          link.rel = "stylesheet";
          link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
          document.head.appendChild(link);
        }

        if (mapContainerRef.current) {
          // Clean existing map instance if any
          if ((mapContainerRef.current as any)._leaflet_id) {
            return;
          }

          const lat = latitude || 23.7533;
          const lng = longitude || 90.3768;

          mapInstance = L.map(mapContainerRef.current, {
            scrollWheelZoom: false,
          }).setView([lat, lng], 15);

          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }).addTo(mapInstance);

          // Add a custom marker
          const customIcon = L.divIcon({
            className: "custom-map-marker",
            html: `
              <div style="background-color: #059669; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3); border: 2px solid white;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
            `,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32],
          });

          L.marker([lat, lng], { icon: customIcon })
            .addTo(mapInstance)
            .bindPopup(`<strong>${name}</strong><br/><span style="font-size:12px">${address}</span>`)
            .openPopup();

          setMapLoaded(true);
        }
      } catch (err) {
        console.warn("Leaflet load error:", err);
      }
    }

    initLeaflet();

    return () => {
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [latitude, longitude, name, address]);

  const directionsUrl =
    googleMapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
      <div ref={mapContainerRef} className="h-64 sm:h-80 w-full z-0" />

      {/* Floating directions card */}
      <div className="absolute bottom-3 left-3 right-3 sm:right-auto z-10 flex items-center justify-between gap-3 rounded-xl bg-white/95 backdrop-blur-md p-3 shadow-lg border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 line-clamp-1">{name}</p>
            <p className="text-[11px] text-zinc-500 line-clamp-1">{address}</p>
          </div>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
        >
          <Navigation className="h-3.5 w-3.5" />
          <span>{t.getDirections}</span>
        </a>
      </div>
    </div>
  );
}
