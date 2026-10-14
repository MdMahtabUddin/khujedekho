// lib/geo.ts - Geolocation and Distance Utilities for Bangladesh
import { toBanglaDigits } from "./openingHours";

/**
 * Calculates Great Circle distance between two GPS coordinates using Haversine formula
 * Returns distance in kilometers (km)
 */
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 0;

  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;

  return Math.round(d * 10) / 10; // Round to 1 decimal place (e.g. 1.4 km)
}

/**
 * Formats distance into friendly string in Bangla or English
 * e.g., "৮৫০ মিটার" or "১.৪ কিমি"
 */
export function formatDistance(distanceKm: number, banglaOrLang: boolean | "bn" | "en" = false): string {
  if (distanceKm <= 0) return "";
  const bangla = typeof banglaOrLang === "string" ? banglaOrLang === "bn" : Boolean(banglaOrLang);

  if (distanceKm < 1) {
    const meters = Math.round(distanceKm * 1000);
    return bangla ? `${toBanglaDigits(meters)} মিটার` : `${meters} m`;
  }

  const rounded = distanceKm.toFixed(1);
  return bangla ? `${toBanglaDigits(rounded)} কিমি` : `${rounded} km`;
}
