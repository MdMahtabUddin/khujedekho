// lib/shohozData.ts - Official Shohoz Scraped Real-time Intercity Bus Telemetry & Operator Matrix
import rawData from "./shohozScrapedData.json";

export interface ShohozScheduleItem {
  tripId: number;
  operator: string;
  busDesc: string;
  busType: "AC" | "Non AC";
  departureTime: string;
  arrivalTime: string;
  fare: number;
  seatsAvailable: number;
  boardingPoints: string[];
  droppingPoints: string[];
}

export interface ShohozRoute {
  id: string;
  fromEn: string;
  fromBn: string;
  toEn: string;
  toBn: string;
  routeTitle: string;
  totalTrips: number;
  minFare: number;
  maxFare: number;
  operators: string[];
  schedules: ShohozScheduleItem[];
}

export interface ShohozOperator {
  id: number | string;
  name: string;
  logoUrl: string | null;
  routesCount: number;
  busTypes: string[];
  popularRoutes: string[];
}

export interface ShohozTelemetryStats {
  totalTrips: number;
  totalRoutes: number;
  totalOperators: number;
  lowestFare: number;
  highestFare: number;
  lastUpdated: string;
}

export const SHOHOZ_ROUTES: ShohozRoute[] = (rawData.routes as ShohozRoute[]) || [];
export const SHOHOZ_OPERATORS: ShohozOperator[] = (rawData.operators as ShohozOperator[]) || [];

export const SHOHOZ_STATS: ShohozTelemetryStats = {
  totalTrips: SHOHOZ_ROUTES.reduce((sum, r) => sum + (r.totalTrips || 0), 0),
  totalRoutes: SHOHOZ_ROUTES.length,
  totalOperators: SHOHOZ_OPERATORS.length,
  lowestFare: Math.min(...SHOHOZ_ROUTES.map(r => r.minFare).filter(f => f > 0)),
  highestFare: Math.max(...SHOHOZ_ROUTES.map(r => r.maxFare)),
  lastUpdated: rawData.timestamp || new Date().toISOString(),
};

/**
 * Filter Shohoz routes by origin and destination query
 */
export function searchShohozRoutes(origin?: string, destination?: string): ShohozRoute[] {
  let list = SHOHOZ_ROUTES;
  if (origin && origin.trim()) {
    const q = origin.toLowerCase().trim();
    list = list.filter(
      r => r.fromEn.toLowerCase().includes(q) || r.fromBn.includes(q)
    );
  }
  if (destination && destination.trim()) {
    const q = destination.toLowerCase().trim();
    list = list.filter(
      r => r.toEn.toLowerCase().includes(q) || r.toBn.includes(q)
    );
  }
  return list;
}

/**
 * Get all schedules matching an operator
 */
export function getShohozSchedulesByOperator(operatorName: string): { route: ShohozRoute; schedule: ShohozScheduleItem }[] {
  const result: { route: ShohozRoute; schedule: ShohozScheduleItem }[] = [];
  const target = operatorName.toLowerCase().trim();

  for (const r of SHOHOZ_ROUTES) {
    for (const s of r.schedules) {
      if (s.operator.toLowerCase().includes(target)) {
        result.push({ route: r, schedule: s });
      }
    }
  }
  return result;
}
