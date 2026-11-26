"use client";

import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { DistrictSummary } from "@/lib/postCodesData";
import { getDistrictGeo } from "@/lib/districtCoords";
import { Compass, LocateFixed } from "lucide-react";

interface GeoPostCodeMapProps {
  districts: DistrictSummary[];
  fromDistrict: string;
  toDistrict: string;
  onSelectDistrict: (districtBn: string) => void;
}

export default function GeoPostCodeMap({
  districts,
  fromDistrict,
  toDistrict,
  onSelectDistrict,
}: GeoPostCodeMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerGroupRef = useRef<any>(null);
  const [ready, setReady] = useState(false);

  // Initialize Leaflet once with bundled local CSS
  useEffect(() => {
    let mounted = true;
    let resizeObs: ResizeObserver | null = null;

    async function init() {
      const L = (await import("leaflet")).default;
      if (!mounted || !containerRef.current) return;
      if ((containerRef.current as any)._leaflet_id) return;

      const map = L.map(containerRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([23.75, 90.35], 7);

      // 100% Free OpenStreetMap standard tiles
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const group = L.layerGroup().addTo(map);
      mapRef.current = map;
      layerGroupRef.current = group;

      // Ensure tiles fill container properly after layout settles
      setTimeout(() => map.invalidateSize(), 200);
      if (typeof ResizeObserver !== "undefined" && containerRef.current) {
        resizeObs = new ResizeObserver(() => {
          map.invalidateSize();
        });
        resizeObs.observe(containerRef.current);
      }

      setReady(true);
    }

    init();
    return () => {
      mounted = false;
      if (resizeObs) resizeObs.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  // Re-render markers & real free OSRM road route when fromDistrict / toDistrict changes
  useEffect(() => {
    if (!ready || !mapRef.current || !layerGroupRef.current) return;

    let cancelled = false;
    async function draw() {
      const L = (await import("leaflet")).default;
      if (cancelled || !layerGroupRef.current || !mapRef.current) return;

      const group = layerGroupRef.current;
      group.clearLayers();

      const fromGeo = getDistrictGeo(fromDistrict);
      const toGeo = getDistrictGeo(toDistrict);

      // Fetch real road polyline via 100% free OSRM API (with straight-line fallback)
      if (fromDistrict !== toDistrict) {
        let routeLatLngs: [number, number][] = [
          [fromGeo.lat, fromGeo.lon],
          [toGeo.lat, toGeo.lon],
        ];
        try {
          const osrmRes = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${fromGeo.lon},${fromGeo.lat};${toGeo.lon},${toGeo.lat}?overview=simplified&geometries=geojson`,
            { signal: AbortSignal.timeout(3500) }
          );
          if (osrmRes.ok) {
            const osrmJson = await osrmRes.json();
            const coords = osrmJson?.routes?.[0]?.geometry?.coordinates;
            if (Array.isArray(coords) && coords.length > 1) {
              routeLatLngs = coords.map((c: [number, number]) => [c[1], c[0]]);
            }
          }
        } catch {
          // Fallback to direct line
        }

        if (cancelled || !layerGroupRef.current) return;

        L.polyline(routeLatLngs, {
          color: "#93c5fd",
          weight: 9,
          opacity: 0.6,
        }).addTo(group);

        L.polyline(routeLatLngs, {
          color: "#2563eb",
          weight: 4.5,
          opacity: 0.95,
        }).addTo(group);
      }

      // Draw 64 district markers
      districts.forEach((d) => {
        const g = getDistrictGeo(d.districtBn);
        const isDest = d.districtBn === toDistrict;
        const isOrigin = d.districtBn === fromDistrict && fromDistrict !== toDistrict;

        if (isDest) {
          const pin = L.divIcon({
            className: "gmap-dest-pin",
            html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
              <div style="background:#dc2626;color:#fff;font-weight:800;font-size:11px;padding:3px 8px;border-radius:999px;border:2px solid #fff;box-shadow:0 4px 12px rgba(220,38,38,.45);white-space:nowrap;">📍 ${d.districtBn} (${d.headPostCode})</div>
              <div style="width:10px;height:10px;background:#dc2626;border:2px solid #fff;border-radius:50%;margin-top:2px;"></div>
            </div>`,
            iconSize: [0, 0],
            iconAnchor: [0, 0],
          });
          L.marker([g.lat, g.lon], { icon: pin, zIndexOffset: 900 })
            .addTo(group)
            .on("click", () => onSelectDistrict(d.districtBn));
        } else if (isOrigin) {
          const pin = L.divIcon({
            className: "gmap-orig-pin",
            html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
              <div style="background:#059669;color:#fff;font-weight:800;font-size:11px;padding:3px 8px;border-radius:999px;border:2px solid #fff;box-shadow:0 4px 12px rgba(5,150,105,.45);white-space:nowrap;">🟢 যাত্রা: ${d.districtBn}</div>
              <div style="width:10px;height:10px;background:#059669;border:2px solid #fff;border-radius:50%;margin-top:2px;"></div>
            </div>`,
            iconSize: [0, 0],
            iconAnchor: [0, 0],
          });
          L.marker([g.lat, g.lon], { icon: pin, zIndexOffset: 800 })
            .addTo(group)
            .on("click", () => onSelectDistrict(d.districtBn));
        } else {
          L.circleMarker([g.lat, g.lon], {
            radius: 5,
            fillColor: "#18181b",
            color: "#ffffff",
            weight: 1.5,
            fillOpacity: 0.8,
          })
            .bindTooltip(`${d.districtBn} (${d.headPostCode})`, { direction: "top" })
            .addTo(group)
            .on("click", () => onSelectDistrict(d.districtBn));
        }
      });

      // Frame map cleanly on route or destination
      if (fromDistrict !== toDistrict) {
        const bounds = L.latLngBounds([
          [fromGeo.lat, fromGeo.lon],
          [toGeo.lat, toGeo.lon],
        ]);
        mapRef.current.fitBounds(bounds, { padding: [55, 55], maxZoom: 10 });
      } else {
        mapRef.current.setView([toGeo.lat, toGeo.lon], 9, { animate: true });
      }
    }

    draw();
    return () => {
      cancelled = true;
    };
  }, [ready, districts, fromDistrict, toDistrict, onSelectDistrict]);

  const handleResetView = () => {
    if (mapRef.current) {
      mapRef.current.setView([23.75, 90.35], 7, { animate: true });
    }
  };

  return (
    <div className="relative w-full h-[460px] lg:h-[580px] rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm bg-zinc-100 dark:bg-zinc-900">
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Floating Top Controls */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 z-[400] flex items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-100 shadow-md border border-zinc-200/80 dark:border-zinc-700">
          <Compass className="h-3.5 w-3.5 text-blue-600" />
          <span>যেকোনো জেলার পিনে ক্লিক করুন</span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 shadow-md border border-zinc-200/80 dark:border-zinc-700 hover:bg-zinc-50 cursor-pointer"
        >
          <LocateFixed className="h-3.5 w-3.5 text-emerald-600" />
          <span>সারা বাংলাদেশ</span>
        </button>
      </div>
    </div>
  );
}
