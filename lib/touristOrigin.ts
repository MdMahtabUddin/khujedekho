// lib/touristOrigin.ts - Origin-aware distance/time estimates for GhureDekho.
//
// Every place in touristPlacesData.ts carries real coordinates in its
// googleMapsUrl (?q=lat,lng). District origins come from districtCoords.ts
// (64 district towns). Estimates are deliberately honest approximations:
//   straight-line (haversine) -> road distance (x1.3 winding factor)
//   -> time at a realistic average speed by distance band.
// They are labelled "আনুমানিক" everywhere in the UI and are never a
// substitute for the curated Dhaka travel info or live schedules.

import { DISTRICT_GEO_META } from "./districtCoords";
import type { TouristPlace } from "./touristPlacesData";

export interface LatLng {
  lat: number;
  lng: number;
}

export interface OriginDistrict {
  districtBn: string;
  nameEn: string;
  lat: number;
  lng: number;
}

/** The 64 districts, de-duplicated (districtCoords has one spelling alias). */
export const ORIGIN_DISTRICTS: OriginDistrict[] = (() => {
  const seen = new Set<string>();
  const list: OriginDistrict[] = [];
  Object.values(DISTRICT_GEO_META).forEach((d) => {
    if (seen.has(d.nameEn)) return;
    seen.add(d.nameEn);
    list.push({ districtBn: d.districtBn, nameEn: d.nameEn, lat: d.lat, lng: d.lon });
  });
  return list.sort((a, b) => a.districtBn.localeCompare(b.districtBn, "bn"));
})();

export const DEFAULT_ORIGIN = "ঢাকা";

/**
 * Coordinates for the 44 places whose googleMapsUrl is a name query
 * instead of ?q=lat,lng. Sources: OpenStreetMap/Nominatim and Wikipedia
 * place/upazila coordinates (validated against the place's district),
 * plus a few approximate-area entries for well-known spots. The other
 * 98 places carry exact coordinates in their googleMapsUrl. Six places
 * with no verifiable coordinate fall back to their district town.
 */
const PLACE_COORD_OVERRIDES: Record<string, LatLng> = {
  "tourist-amjhupi-neelkuthi-meherpur": { lat: 23.7412, lng: 88.6782 }, // Amjhupi Neelkuthi, Amjhupi Rd, মেহেরপুর সদর উপজেলা, মেহেরপুর
  "tourist-boga-lake-bandarban": { lat: 21.9803, lng: 92.4701 }, // Boga lake, বগালেক পাড়া, রুমা উপজেলা, বান্দরবান পার্বত্য জেল
  "tourist-botanical-garden-mirpur": { lat: 23.8253, lng: 90.3486 }, // জাতীয় উদ্ভিদ উদ্যান, পল্লবী ২, পল্লবী, ঢাকা, ঢাকা মহানগর, ঢা
  "tourist-carew-darshana-chuadanga": { lat: 23.6167, lng: 88.7833 }, // Wikipedia: Damurhuda Upazila
  "tourist-chilmari-port-kurigram": { lat: 25.5667, lng: 89.6917 }, // Wikipedia: Chilmari Upazila
  "tourist-dalal-bazar-zamindar-bari-lakshmipur": { lat: 22.9683, lng: 90.8044 }, // Dalal Bazar Zamindar Bari, Lakshmipur-Raipur Road, লক্ষ্মীপু
  "tourist-dubalhati-rajbari-naogaon": { lat: 24.9, lng: 88.75 }, // Wikipedia: Naogaon District
  "tourist-gabkhan-bridge-jhalokati": { lat: 22.6413, lng: 90.1791 }, // গাবখান সেতু, ঝালকাঠী, ঝালকাঠি সদর উপজেলা, ঝালকাঠি জেলা, বরিশ
  "tourist-gandhi-ashram-jamalpur": { lat: 24.9667, lng: 89.8333 }, // Wikipedia: Melandaha Upazila
  "tourist-gazi-kalu-mazar-jhenaidah": { lat: 23.4139, lng: 89.1333 }, // Wikipedia: Kaliganj Upazila, Jhenaidah
  "tourist-goalanda-ghat-rajbari": { lat: 23.7333, lng: 89.7617 }, // Wikipedia: Goalanda Upazila
  "tourist-haringhata-barguna": { lat: 22.1508, lng: 90.1264 }, // Wikipedia: Barguna District
  "tourist-jacob-tower-bhola": { lat: 22.1862, lng: 90.759 }, // Wikipedia: Jakob Tower
  "tourist-khan-jahan-ali-mazar-bagerhat": { lat: 22.661, lng: 89.7584 }, // Wikipedia: Mausoleum of Khan Jahan Ali
  "tourist-lalmai-hills-cumilla": { lat: 23.3533, lng: 91.1318 }, // Wikipedia: Lalmai Chandi Temple
  "tourist-madhabpur-lake-moulvibazar": { lat: 24.281, lng: 91.8173 }, // Madhabpur lake, মাধবপুর, কমলগঞ্জ উপজেলা, মৌলভীবাজার জেলা, সি
  "tourist-moju-chowdhury-hat-lakshmipur": { lat: 22.8739, lng: 90.7839 }, // Wikipedia: Moju Chowdhury Hat
  "tourist-nilsagar-nilphamari": { lat: 25.95, lng: 88.95 }, // Wikipedia: Nilphamari District
  "tourist-nuhash-polli-gazipur": { lat: 24.1613, lng: 90.3637 }, // নুহাশ পল্লী, গাজীপুর সদর উপজেলা, গাজীপুর জেলা, ঢাকা বিভাগ, ব
  "tourist-rabindra-kuthibari-shahjadpur": { lat: 24.1752, lng: 89.5939 }, // Wikipedia: Shahjadpur Kachharibari
  "tourist-ranisankail-rajbari-thakurgaon": { lat: 25.8883, lng: 88.2517 }, // Wikipedia: Ranisankail Upazila
  "tourist-shakuni-lake-madaripur": { lat: 23.1667, lng: 90.2083 }, // Wikipedia: Madaripur
  "tourist-sureshwar-dargah-shariatpur": { lat: 23.3, lng: 90.4 }, // Wikipedia: Naria Upazila
  "tourist-vasu-bihar-bogura": { lat: 24.9828, lng: 89.2978 }, // Wikipedia: Vasu Vihara
  "tourist-baro-shibalaya-joypurhat": { lat: 25.1, lng: 89.02 }, // approximate area
  "tourist-begum-rokeya-pairaband-rangpur": { lat: 25.55, lng: 89.28 }, // approximate area
  "tourist-chinamati-pahar-netrokona": { lat: 25.12, lng: 90.68 }, // approximate area
  "tourist-curzon-hall-dhaka": { lat: 23.7271, lng: 90.4025 }, // approximate area
  "tourist-gadkhali-flower-garden-jashore": { lat: 23.1, lng: 89.08 }, // approximate area
  "tourist-guliakhali-beach-sitakunda": { lat: 22.63, lng: 91.65 }, // approximate area
  "tourist-hajachora-falls-khagrachhari": { lat: 23.13, lng: 91.99 }, // approximate area
  "tourist-jazira-padma-bridge-shariatpur": { lat: 23.442, lng: 90.262 }, // approximate area
  "tourist-kazi-kazi-tea-panchagarh": { lat: 26.42, lng: 88.52 }, // approximate area
  "tourist-khoiyachora-falls-mirsharai": { lat: 22.79, lng: 91.62 }, // approximate area
  "tourist-kuriana-guava-pirojpur": { lat: 22.72, lng: 90.08 }, // approximate area
  "tourist-malnichhara-tea-garden-sylhet": { lat: 24.92, lng: 91.87 }, // approximate area
  "tourist-sundarbans-shyamnagar-satkhira": { lat: 22.26, lng: 89.11 }, // approximate area
  "tourist-titas-river-brahmanbaria": { lat: 23.957, lng: 91.112 }, // approximate area
};

/** Place coordinates: override table, then googleMapsUrl, then district town. */
export function placeCoords(place: TouristPlace): LatLng | null {
  const override = PLACE_COORD_OVERRIDES[place.id];
  if (override) return override;
  const m = place.googleMapsUrl.match(/[?&]q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (m) {
    const lat = parseFloat(m[1]);
    const lng = parseFloat(m[2]);
    if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng };
  }
  const district = DISTRICT_GEO_META[place.districtBn];
  return district ? { lat: district.lat, lng: district.lon } : null;
}

export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export interface TravelEstimate {
  /** Straight-line distance, km. */
  straightKm: number;
  /** Estimated road distance, km (straight-line x winding factor). */
  roadKm: number;
  /** Estimated one-way travel time, hours. */
  hours: number;
}

/**
 * Honest rough estimate: road ≈ straight-line × 1.3 (× 1.35 for short
 * local trips), average speed 25 km/h local / 38 km/h medium /
 * 46 km/h long highway. Calibrated against known routes
 * (Dhaka–Chattogram ≈ 6h, Dhaka–Cox's Bazar ≈ 9h, Dhaka–Sylhet ≈ 5.5h).
 */
export function estimateTravel(from: LatLng, to: LatLng): TravelEstimate {
  const straightKm = haversineKm(from, to);
  const roadKm = straightKm * (straightKm < 25 ? 1.35 : 1.3);
  const speed = roadKm < 30 ? 25 : roadKm < 150 ? 38 : 46;
  const hours = Math.max(roadKm / speed, straightKm < 3 ? 0.25 : 0);
  return { straightKm, roadKm, hours };
}

/** Bengali possessive for district names: ঢাকা→ঢাকার, চট্টগ্রাম→চট্টগ্রামের. */
export function possessiveBn(name: string): string {
  return /[াীি]$/.test(name) ? `${name}র` : `${name}ের`;
}
