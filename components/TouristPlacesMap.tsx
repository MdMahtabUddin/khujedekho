// components/TouristPlacesMap.tsx - Leaflet map for GhureDekho places.
// Loaded lazily (next/dynamic, ssr: false) only when the visitor opens
// map view, so Leaflet + its CSS stay out of the initial page bundle.
"use client";

import React, { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export interface MapPlace {
  id: string;
  nameBn: string;
  districtBn: string;
  lat: number;
  lng: number;
  /** Short origin-aware duration/distance chip text. */
  chip: string | null;
  /** Verified place photo (public path), shown in the popup card. */
  photoSrc: string | null;
}

interface TouristPlacesMapProps {
  places: MapPlace[];
  origin: { lat: number; lng: number; label: string };
  onSelect: (id: string) => void;
}

const pinSvg = (fill: string, size: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="white" stroke-width="1.4"><path d="M12 21.5s-7.5-6.1-7.5-11.3A7.5 7.5 0 0 1 12 2.7a7.5 7.5 0 0 1 7.5 7.5C19.5 15.4 12 21.5 12 21.5z"/><circle cx="12" cy="10.2" r="2.7" fill="white" stroke="none"/></svg>`;

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string
  );

export default function TouristPlacesMap({ places, origin, onSelect }: TouristPlacesMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const layerRef = useRef<unknown>(null);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      if (!mapRef.current) {
        const map = L.map(containerRef.current, { scrollWheelZoom: true });
        // Esri World Street Map tiles (free, no API key; OSM tile servers
        // block some referers). Attribution per Esri terms.
        L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
          {
            attribution:
              "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), MapmyIndia, &copy; OpenStreetMap contributors",
            maxZoom: 18,
          }
        ).addTo(map);
        layerRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
        // Popup "বিস্তারিত দেখুন" button -> open the detail modal.
        map.on("popupopen", (e: { popup: { getElement: () => HTMLElement | undefined } }) => {
          const el = e.popup.getElement();
          const btn = el?.querySelector<HTMLButtonElement>("[data-place-id]");
          btn?.addEventListener("click", () => {
            const id = btn.getAttribute("data-place-id");
            if (id) onSelectRef.current(id);
          });
        });
      }

      const map = mapRef.current as import("leaflet").Map;
      const layer = layerRef.current as import("leaflet").LayerGroup;
      layer.clearLayers();

      const placeIcon = L.divIcon({
        className: "ghuredekho-pin",
        html: pinSvg("#EA580C", 30),
        iconSize: [30, 30],
        iconAnchor: [15, 28],
        popupAnchor: [0, -26],
      });
      const originIcon = L.divIcon({
        className: "ghuredekho-pin",
        html: pinSvg("#18181B", 34),
        iconSize: [34, 34],
        iconAnchor: [17, 32],
        popupAnchor: [0, -30],
      });

      L.marker([origin.lat, origin.lng], { icon: originIcon, zIndexOffset: 1000 })
        .addTo(layer)
        .bindPopup(
          `<div style="font-family:inherit;min-width:140px"><strong>${escapeHtml(origin.label)}</strong><br/><span style="color:#71717a;font-size:12px">আপনার যাত্রা শুরুর জায়গা</span></div>`
        );

      const bounds: [number, number][] = [[origin.lat, origin.lng]];
      places.forEach((place) => {
        bounds.push([place.lat, place.lng]);
        L.marker([place.lat, place.lng], { icon: placeIcon, title: place.nameBn })
          .addTo(layer)
          .bindPopup(
            `<div style="font-family:inherit;width:210px">` +
              (place.photoSrc
                ? `<img src="${escapeHtml(place.photoSrc)}" alt="" style="width:100%;height:104px;object-fit:cover;border-radius:12px;margin-bottom:8px" />`
                : "") +
              `<strong style="font-size:14px;line-height:1.35">${escapeHtml(place.nameBn)}</strong><br/>` +
              `<span style="color:#71717a;font-size:12px">${escapeHtml(place.districtBn)} জেলা</span>` +
              (place.chip
                ? `<br/><span style="color:#C2410C;font-size:12px;font-weight:700">${escapeHtml(place.chip)}</span>`
                : "") +
              `<br/><button data-place-id="${escapeHtml(place.id)}" style="margin-top:8px;background:#EA580C;color:#fff;border:0;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:800;cursor:pointer">বিস্তারিত দেখুন</button>` +
              `</div>`
          );
      });

      if (bounds.length > 1) {
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 10 });
      } else {
        map.setView([origin.lat, origin.lng], 8);
      }
      // Container may have just become visible; make Leaflet re-measure.
      setTimeout(() => map.invalidateSize(), 60);
    })();
    return () => {
      cancelled = true;
    };
  }, [places, origin]);

  // Tear the map down on unmount so re-opening starts clean.
  useEffect(
    () => () => {
      const map = mapRef.current as import("leaflet").Map | null;
      map?.remove();
      mapRef.current = null;
      layerRef.current = null;
    },
    []
  );

  return (
    <div
      ref={containerRef}
      role="application"
      aria-label="দর্শনীয় স্থানের ম্যাপ"
      className="relative isolate z-0 h-[62vh] min-h-[380px] w-full overflow-hidden rounded-[1.75rem] border border-zinc-200/80 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] dark:border-zinc-800 [&_.ghuredekho-pin]:bg-transparent [&_.ghuredekho-pin]:border-0"
    />
  );
}
