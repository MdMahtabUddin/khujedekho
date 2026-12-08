// lib/ambulanceLiveTracking.ts - Emergency Ambulance Live Readiness, Dispatch & Proximity Engine
// Covering Dhaka, Chattogram and Sylhet Divisions & Districts

export interface LiveAmbulanceUnit {
  id: string;
  nameBn: string;
  category: "ICU_VENTILATOR" | "CARDIAC_AC" | "FREEZING" | "AIR_HELICOPTER" | "BASIC_NON_AC";
  categoryBn: string;
  baseHospitalOrAreaBn: string;
  cityDivisionBn: string;
  districtBn: string;
  currentLiveStatus: "প্রস্তুত (Ready Now)" | "কল আসছে (On Call)" | "রোগী নিয়ে চলমান (In Transit)" | "স্ট্যান্ডবাই (Standby)";
  statusBadgeColor: string;
  estArrivalMins: number; // e.g. 5-10 mins
  driverOrDoctorNameBn: string;
  primaryPhone: string;
  hotlineEmergency: string;
  hasVentilator: boolean;
  hasOxygenCylinder: boolean;
  hasDefibrillator: boolean;
  fareEstimateBn: string;
}

export const LIVE_AMBULANCE_FLEET: LiveAmbulanceUnit[] = [];
// FAKE-DATA AUDIT (2026-12): the previous 18 "live" units were fabricated —
// invented driver/doctor names, pattern-generated phone numbers (e.g.
// 01713-000000, 01712-445566) and permanently hardcoded "Ready Now" statuses
// presented as a real live fleet. They were removed. This list must only be
// repopulated with real, verified ambulance operators; until then the UI
// shows an honest empty state and points users to 999 / official dispatchers.
