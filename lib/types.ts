// lib/types.ts - Core TypeScript interfaces for KholaAche

export type Role = "USER" | "OWNER" | "ADMIN";
export type BusinessStatus = "ACTIVE" | "PENDING" | "SUSPENDED";
export type ConfidenceLevel = "HIGH" | "MEDIUM" | "LOW";
export type OpenStatus = "OPEN" | "CLOSED" | "OPENING_SOON" | "CLOSING_SOON" | "TEMPORARILY_CLOSED" | "HOLIDAY_CLOSED";

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  passwordHash: string;
  role: Role;
  phone?: string;
  avatar?: string;
  contributionCount: number;
  reputationScore: number;
  isVerified: boolean;
  createdAt: string;
}

export interface Division {
  id: string;
  name: string;
  banglaName: string;
  slug: string;
}

export interface District {
  id: string;
  divisionId: string;
  name: string;
  banglaName: string;
  slug: string;
}

export interface Area {
  id: string;
  districtId: string;
  name: string;
  banglaName: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  banglaName: string;
  slug: string;
  icon: string;
  description?: string;
}

export interface OpeningHourSlot {
  id: string;
  businessId: string;
  dayOfWeek: number; // 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
  isClosed: boolean;
  openTime?: string; // HH:mm (24h)
  closeTime?: string; // HH:mm (24h)
  slotNumber: number; // 1 or 2 for split shifts
  note?: string; // e.g., "Friday Jummah break 12:30 PM - 2:00 PM"
}

export interface SpecialHour {
  id: string;
  businessId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  title: string;
  banglaTitle: string;
  isClosed: boolean;
  openTime?: string;
  closeTime?: string;
  reasonType: "EID" | "FRIDAY" | "HOLIDAY" | "RENOVATION" | "EMERGENCY" | "CUSTOM";
  note?: string;
}

export interface Holiday {
  id: string;
  name: string;
  banglaName: string;
  date: string; // YYYY-MM-DD
  year: number;
  isRecurring: boolean;
  description?: string;
}

export interface BusinessVerification {
  id: string;
  businessId: string;
  userId?: string;
  userName?: string;
  isOpen: boolean;
  userReputationWeight: number;
  comment?: string;
  createdAt: string;
}

export interface BusinessReport {
  id: string;
  businessId: string;
  userId?: string;
  userEmail?: string;
  reportType: "WRONG_HOURS" | "PERMANENTLY_CLOSED" | "TEMPORARILY_CLOSED" | "WRONG_PHONE" | "WRONG_ADDRESS" | "DOES_NOT_EXIST" | "DUPLICATE" | "OTHER";
  details: string;
  status: "PENDING" | "RESOLVED" | "DISMISSED";
  createdAt: string;
  updatedAt?: string;
}

export interface OwnerClaim {
  id: string;
  businessId: string;
  userId: string;
  applicantName: string;
  applicantPhone: string;
  businessEmail?: string;
  proofDescription: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reviewNote?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Favorite {
  id: string;
  userId: string;
  businessId: string;
  createdAt: string;
}

export interface BusinessAnalytics {
  id: string;
  businessId: string;
  date: string;
  views: number;
  searchImpressions: number;
  directionClicks: number;
  phoneClicks: number;
}

export interface Business {
  id: string;
  name: string;
  banglaName: string;
  slug: string;
  description?: string;
  banglaDescription?: string;
  categoryId: string;
  divisionId: string;
  districtId: string;
  areaId: string;
  address: string;
  banglaAddress?: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  googleMapsUrl?: string;
  status: BusinessStatus;
  verified: boolean;
  ownerVerified: boolean;
  confidenceScore: ConfidenceLevel;
  ownerId?: string;
  transit?: TransitInfo;
  createdAt: string;
  updatedAt: string;
  lastVerifiedAt?: string;
}

export interface TransitInfo {
  busStops: string;
  metroStation?: string;
  popularBuses: string;
  busFare: string;
  cngFare: string;
  lastMileTransit: string;
  directionTips?: string;
}

export interface BusinessStatusResult {
  status: OpenStatus;
  isOpen: boolean;
  opensAt: string | null;
  closesAt: string | null;
  nextChange: string;
  reason: string;
  banglaReason: string;
  todayHoursDisplay: string;
  banglaTodayHoursDisplay: string;
  isSpecialToday: boolean;
  currentDayOfWeek: number;
  currentDhakaTime: string;
}

export interface PollItem {
  id: string;
  name: string;
  banglaName: string;
  categorySlug: string;
  description?: string;
  banglaDescription?: string;
  votes: number;
  badge?: string;
  businessSlug?: string;
  address?: string;
}

export interface PollCategory {
  id: string;
  title: string;
  banglaTitle: string;
  subtitle: string;
  banglaSubtitle: string;
  icon: string;
  slug: string;
  totalVotes: number;
  items: PollItem[];
}

export interface GuestVote {
  id: string;
  pollCategoryId: string;
  itemId: string;
  voterToken: string;
  createdAt: string;
}
