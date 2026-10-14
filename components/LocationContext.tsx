// components/LocationContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface LocationContextType {
  userLocation: Coordinates | null;
  locationName: string;
  detecting: boolean;
  error: string | null;
  detectLocation: () => void;
  setUserLocation: (coords: Coordinates, name?: string) => void;
}

const LocationContext = createContext<LocationContextType>({
  userLocation: null,
  locationName: "",
  detecting: false,
  error: null,
  detectLocation: () => {},
  setUserLocation: () => {},
});

// City / Division approximation by coordinates
function getApproximatedCity(lat: number, lng: number): string {
  // Rough bounding boxes for major divisions
  if (lat >= 23.4 && lat <= 24.2 && lng >= 90.1 && lng <= 90.7) {
    if (lat >= 23.72 && lat <= 23.76 && lng >= 90.36 && lng <= 90.39) {
      return "ধানমন্ডি, ঢাকা";
    }
    return "ঢাকা (Dhaka)";
  }
  if (lat >= 22.1 && lat <= 22.6 && lng >= 91.6 && lng <= 92.1) {
    return "চট্টগ্রাম (Chattogram)";
  }
  if (lat >= 24.7 && lat <= 25.1 && lng >= 91.7 && lng <= 92.1) {
    return "সিলেট (Sylhet)";
  }
  if (lat >= 24.2 && lat <= 24.5 && lng >= 88.4 && lng <= 88.8) {
    return "রাজশাহী (Rajshahi)";
  }
  if (lat >= 22.7 && lat <= 23.0 && lng >= 89.4 && lng <= 89.7) {
    return "খুলনা (Khulna)";
  }
  return "বাংলাদেশ (GPS অবস্থান)";
}

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [userLocation, setUserLocationState] = useState<Coordinates | null>(null);
  const [locationName, setLocationName] = useState<string>("");
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detectLocation = useCallback(() => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setDetecting(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        const approxCity = getApproximatedCity(coords.latitude, coords.longitude);
        const name = `${approxCity} (GPS)`;
        setUserLocationState(coords);
        setLocationName(name);

        try {
          const payload = JSON.stringify({ coords, name });
          localStorage.setItem("kholaache_user_location", payload);
          sessionStorage.setItem("kholaache_user_location", payload);
        } catch {
          // ignore storage error
        }
        setDetecting(false);
      },
      (err) => {
        console.warn("Geolocation access denied or timed out:", err.message);
        // Fallback to central Dhanmondi, Dhaka for smooth demonstration
        const fallback = { latitude: 23.7465, longitude: 90.3800 };
        const name = "ধানমন্ডি, ঢাকা (আনুমানিক)";
        setUserLocationState(fallback);
        setLocationName(name);
        setDetecting(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, []);

  useEffect(() => {
    // 1. Try reading saved location from storage
    try {
      const saved =
        localStorage.getItem("kholaache_user_location") ||
        sessionStorage.getItem("kholaache_user_location");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.coords) {
          setUserLocationState(parsed.coords);
          setLocationName(parsed.name || "আমার বর্তমান অবস্থান");
          return;
        }
      }
    } catch {
      // ignore
    }

    // 2. Check if geolocation permission is already granted in the browser
    if (typeof window !== "undefined" && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: "geolocation" as PermissionName })
        .then((status) => {
          if (status.state === "granted") {
            detectLocation();
          }
        })
        .catch(() => {
          // ignore
        });
    }
  }, [detectLocation]);

  const setUserLocation = (coords: Coordinates, name = "নির্বাচিত অবস্থান") => {
    setUserLocationState(coords);
    setLocationName(name);
    try {
      const payload = JSON.stringify({ coords, name });
      localStorage.setItem("kholaache_user_location", payload);
      sessionStorage.setItem("kholaache_user_location", payload);
    } catch {
      // ignore
    }
  };

  return (
    <LocationContext.Provider
      value={{
        userLocation,
        locationName,
        detecting,
        error,
        detectLocation,
        setUserLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useUserLocation() {
  return useContext(LocationContext);
}
