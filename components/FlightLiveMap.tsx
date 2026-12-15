// components/FlightLiveMap.tsx
// Live map of HSIA-board flights that have a real ADS-B position.
// Loaded lazily (next/dynamic, ssr: false). Markers are the aircraft's
// actual broadcast position/heading — never interpolated.
"use client";

import React, { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { DAC } from "@/lib/flightPositions";

export interface MapFlight {
  /** flightNumber + direction, unique key. */
  id: string;
  flightNumber: string;
  label: string;
  lat: number;
  lon: number;
  trackDeg: number | null;
  onGround: boolean;
  popupHtml: string;
}

interface FlightLiveMapProps {
  flights: MapFlight[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const planeSvg = (fill: string, rotateDeg: number) =>
  `<div style="transform:rotate(${rotateDeg}deg);width:30px;height:30px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 4px rgba(2,32,54,.45))"><svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="${fill}" stroke="white" stroke-width="0.9"><path d="M21.5 15.5v-2l-8.5-5V3.2a1.2 1.2 0 0 0-2.4 0v5.3l-8.5 5v2l8.5-2.6v5l-2.3 1.6v1.5l3.5-1 3.5 1v-1.5l-2.3-1.6v-5l8.5 2.6z"/></svg></div>`;

const dacSvg = `<div style="display:flex;flex-direction:column;align-items:center;gap:1px"><span style="background:#0284c7;color:#fff;font:800 10px/1 system-ui;padding:3px 7px;border-radius:999px;border:1.5px solid #fff;box-shadow:0 2px 6px rgba(2,32,54,.4)">DAC · ঢাকা</span><span style="width:8px;height:8px;border-radius:50%;background:#0284c7;border:2px solid #fff;box-shadow:0 1px 4px rgba(2,32,54,.4)"></span></div>`;

export default function FlightLiveMap({
  flights,
  selectedId,
  onSelect,
}: FlightLiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const layerRef = useRef<import("leaflet").LayerGroup | null>(null);
  const markersRef = useRef<Map<string, import("leaflet").Marker>>(new Map());
  const onSelectRef = useRef(onSelect);
  const fittedRef = useRef(false);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      if (!mapRef.current) {
        const map = L.map(containerRef.current, {
          scrollWheelZoom: false,
          attributionControl: true,
        });
        // Esri World Street Map tiles (free, no API key; same choice
        // as the GhureDekho map). Attribution per Esri terms.
        L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
          {
            attribution:
              "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), MapmyIndia, &copy; OpenStreetMap contributors",
            maxZoom: 18,
          }
        ).addTo(map);
        map.setView([DAC.lat, DAC.lon], 6);
        layerRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
      }

      const map = mapRef.current;
      const layer = layerRef.current as import("leaflet").LayerGroup;
      layer.clearLayers();
      markersRef.current.clear();

      const dacMarker = L.marker([DAC.lat, DAC.lon], {
        icon: L.divIcon({
          className: "khujedekho-dac-marker",
          html: dacSvg,
          iconSize: [76, 34],
          iconAnchor: [38, 32],
        }),
        interactive: false,
        zIndexOffset: 500,
      });
      dacMarker.addTo(layer);

      const bounds: Array<[number, number]> = [[DAC.lat, DAC.lon]];
      for (const f of flights) {
        const selected = f.id === selectedId;
        const marker = L.marker([f.lat, f.lon], {
          icon: L.divIcon({
            className: "khujedekho-plane-marker",
            html: planeSvg(
              f.onGround ? "#64748b" : selected ? "#e11d48" : "#0284c7",
              f.trackDeg ?? 0
            ),
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          }),
          title: f.label,
          zIndexOffset: selected ? 1000 : 0,
        });
        marker.bindPopup(f.popupHtml, { maxWidth: 280 });
        marker.on("click", () => onSelectRef.current(f.id));
        marker.addTo(layer);
        markersRef.current.set(f.id, marker);
        bounds.push([f.lat, f.lon]);
      }

      if (!fittedRef.current && flights.length > 0) {
        map.fitBounds(L.latLngBounds(bounds).pad(0.18), { maxZoom: 7 });
        fittedRef.current = true;
      }

      if (selectedId) {
        const marker = markersRef.current.get(selectedId);
        const flight = flights.find((f) => f.id === selectedId);
        if (marker && flight) {
          map.flyTo([flight.lat, flight.lon], Math.max(map.getZoom(), 7), {
            duration: 0.8,
          });
          marker.openPopup();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [flights, selectedId]);

  return (
    <div
      ref={containerRef}
      className="h-[340px] w-full overflow-hidden rounded-[1.5rem] ring-1 ring-zinc-200 dark:ring-zinc-800 sm:h-[420px]"
      role="img"
      aria-label="Live flight positions map"
    />
  );
}
