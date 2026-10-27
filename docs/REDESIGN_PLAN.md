# KhujeDekho (খুঁজে দেখো) — Architecture Audit & Comprehensive Redesign Plan

> **Date:** October 27, 2026  
> **Author:** Senior Product Designer + Full-Stack Engineer  
> **Platform Target:** Mid-range Android phones, slow 3G/4G cellular networks, Vercel edge deployment.  
> **Target Metrics:** Lighthouse 90+ (Performance, Accessibility, SEO), 100% Truthful Trust Signals, WCAG AA compliant.

---

## Executive Summary

KhujeDekho (খুঁজে দেখো) is a high-utility, Bangla-first civic discovery and transit platform for Bangladesh. Over recent sprints, several features were rapidly implemented. While rich in functionality (local buses, MRT-6 metro, hospital rates, house rents, market off-days, holidays), the codebase has accumulated:
1. **Hardcoded fake trust signals** (fabricated vote counts, hardcoded "15 minutes ago confirmed open", "updated today", and unearned "owner verified" tags).
2. **Contradictory state machines** (metro status simultaneously reporting "closed today" and "running on schedule").
3. **Accessibility bottlenecks** (`maximum-scale=1` blocking mobile pinch-to-zoom).
4. **Mobile UX frictions** (giant 100+ item native `<select>` dropdowns without fuzzy Banglish autocomplete).
5. **Medical advice safety gaps** (Aspirin golden-hour guidance without bleeding/allergy contraindications; unsafe ENT advice regarding ear foreign bodies).

This document forms **PHASE 0 (Audit & Planning)**. In accordance with project governance, **no application code has been modified in this phase**.

---

## 1. Codebase Architecture & Structure

```
kholaache/
├── app/                               # Next.js 16 App Router (54 static/dynamic routes)
│   ├── layout.tsx                     # Global HTML root, metadata, viewport, GA, PWA register
│   ├── page.tsx                       # Homepage (Hero, Live Alerts, Market Status, Bus Finder, etc.)
│   ├── api/                           # Backend API endpoints
│   │   ├── businesses/                # GET/POST listings, status computation, geo-filtering
│   │   │   └── [slug]/
│   │   │       ├── claim/             # Business ownership claim
│   │   │       ├── status/            # Real-time status lookup
│   │   │       └── verify/            # Community verification votes
│   │   ├── polls/vote/                # In-memory community polling
│   │   ├── reports/                   # Business error reporting
│   │   └── live-header-telemetry/     # Weather & prayer times proxy
│   ├── business/[slug]/               # Business detail page with hours & map
│   ├── buses/                         # Intercity 64-district bus directory & tolls
│   ├── metro/                         # MRT Line-6 16-station tracker & fare calculator
│   ├── house-rent/                    # Dhaka 10-zone house rent & sub-area directory
│   ├── holidays/                      # Bangladesh 2026-2027 gazetted holidays calendar
│   ├── market-holidays/               # Dhaka markets weekly off-day schedule
│   ├── hospitals/                     # Specialized hospital OPD & emergency beds
│   ├── search/                        # Multi-facet civic search engine
│   └── ...                            # Electricity, gas-water, bajaar, flights, launches
├── components/                        # UI Components
│   ├── BusinessCard.tsx               # Place listing card (contains voting & trust signals)
│   ├── DhakaLocalBusFinder.tsx        # Dhaka local bus route & fare finder
│   ├── DhakaLiveAlertTicker.tsx       # Top rolling alert ticker
│   ├── AnimatedHero.tsx               # Primary search console & rotating highlights
│   ├── Navbar.tsx                     # Header navigation & civic mega dropdown
│   ├── TransitFourTabsHub.tsx         # Metro, bus, train, launch unified widget
│   ├── HealthcarePricingSection.tsx   # Symptoms & hospital emergency cost calculator
│   └── PublicReactionSection.tsx     # City rankings and reaction polls
├── lib/                               # Core Domain Engines & Data Tables
│   ├── db.ts                          # In-memory / JSON persisted database store
│   ├── openingHours.ts                # Real-time open/closed calculation engine (Asia/Dhaka)
│   ├── metroLiveTracking.ts           # MRT-6 scheduled train headway & station arrival engine
│   ├── dhakaCityBusesData.ts          # 64+ Dhaka local bus routes, stops & fare tables
│   ├── districtBusCompaniesData.ts    # 64-district intercity bus operators & terminal info
│   ├── healthcarePricingData.ts       # 14 acute symptoms, hospital mappings & diagnostic fares
│   ├── bangladeshDateHelper.ts        # Official gazetted holiday list & Bangla date formatter
│   └── searchHelper.ts                # Multi-script query parser (Bangla, English, Banglish)
└── docs/                              # Project documentation & engineering plans
```

---

## 2. Data Sources & Real vs Simulated Flow

| Feature / Domain | Data Source | Nature of Data | Update Mechanism |
| :--- | :--- | :--- | :--- |
| **Business Directory** | `lib/seedBusinesses.ts`, `lib/db.ts` | Static Seed + In-Memory Store | Seeded at runtime; updated via `/api/businesses` |
| **Open / Closed Status** | `lib/openingHours.ts` | Real-time Mathematical Calculation | Evaluated on-demand based on BST clock (`Asia/Dhaka`) |
| **Metro (MRT-6)** | `lib/metroLiveTracking.ts` | Algorithmic Schedule Simulation | DMTCL official timetable computed against current BST minute |
| **Dhaka Bus Routes** | `lib/dhakaCityBusesData.ts` | Static Verified Registry | Curated BRTA & city transport fare matrix |
| **64-District Buses** | `lib/districtBusCompaniesData.ts`| Static Verified Registry | Terminal counters & company records |
| **Govt Holidays** | `lib/bangladeshDateHelper.ts` | Official Gazette (2026-2027) | Public Administration Ministry gazette |
| **Weather & Prayer** | `app/api/live-header-telemetry` | Live External REST APIs | Open-Meteo & Aladhan (cached 5m via edge headers) |
| **Bajaar / Kitchen Market** | `components/CityLiveHub.tsx` | Static Baseline with TCB Rates | TCB daily price monitoring bulletin |
| **House Rent Guide** | `app/house-rent/page.tsx` | Market Survey Dataset | Field-surveyed rent ranges across 10 Dhaka zones |

---

## 3. How "Open Now" and Votes Are Computed

### 3.1 "Open Now" Engine (`lib/openingHours.ts`)
The function `getBusinessStatus(business, openingHours, specialHours, currentTimeOverride)` evaluates status in 5 steps:
1. **Suspension Check:** If `business.status === "SUSPENDED"`, returns `TEMPORARILY_CLOSED`.
2. **Special Holidays Check:** Evaluates `specialHours` where `startDate <= today <= endDate`. If marked closed (e.g. Eid), returns `HOLIDAY_CLOSED`.
3. **Overnight Shift Rollover:** Checks if yesterday had an overnight slot (e.g. opened Sunday 22:00, closes Monday 03:00) that is currently active.
4. **Current Day Slots:** Evaluates slots for `currentDayOfWeek` (0 = Sunday to 6 = Saturday).
   - If current minute $\in [\text{openTime}, \text{closeTime}]$, returns `OPEN` (or `CLOSING_SOON` if $\le 45$ minutes remain).
   - If before first slot, returns `OPENING_SOON` (if $\le 45$ mins) or `CLOSED` with opening time.
5. **The Missing Data Flaw (Crucial):**
   - When a business has **no opening hours recorded** (`openingHours.length === 0`), the engine currently falls through to line 409 and returns:
     ```typescript
     return {
       status: "CLOSED",
       isOpen: false,
       nextChange: "Closed for today",
       banglaReason: "আজ বন্ধ"
     }
     ```
   - **Problem:** When hours are unknown, the system falsely informs citizens that the place is closed today! Under the Global Rules, it **must** return `"UNKNOWN"` (`"অজানা / যাচাই করা হয়নি"`).

### 3.2 Community Voting & Verifications
- **On `BusinessCard.tsx` (Lines 48–75):**
  - State initialized with `const [confirmCount, setConfirmCount] = useState<number>(3);`.
  - When a user clicks "হ্যাঁ" (Yes):
    ```typescript
    setConfirmCount((c) => c + 1);
    localStorage.setItem(`kholaache_vote_${business.id}`, choice);
    ```
  - **Problem:** No network call is made to the server. The vote count is purely local, starts at a fake `3` for every business in Bangladesh, and has no timestamp or expiration.
- **On `app/business/[slug]/page.tsx` (Lines 384–415):**
  - Connects to `/api/businesses/[slug]/verify` which saves a `BusinessVerification` to `db.ts`.
  - However, the business card in listings does not read from this verified server state.

---

## 4. Comprehensive Audit of Fake & Hardcoded Trust Signals

The following table lists every instance of hardcoded or fabricated trust signals found in the codebase:

| Location (File & Lines) | Current Hardcoded / Fake Pattern | Why It Violates Trust | Required Fix (Phase 1) |
| :--- | :--- | :--- | :--- |
| **`components/BusinessCard.tsx`**<br>`Line 48` | `const [confirmCount, setConfirmCount] = useState<number>(3);` | Every single business across Bangladesh displays an initial fake count of 3 confirmations. | Initialize to `0` or `null`. Only display community confirmation text if real votes exist in `db` or verified history. |
| **`components/BusinessCard.tsx`**<br>`Lines 388–392` | `১৫ মিনিট আগে ${confirmCount} জন খোলা নিশ্চিত করেছেন`<br>(`15m ago ${confirmCount} users confirmed open`) | Fabricated claim that 3 people confirmed this business open 15 minutes ago. | If verified within last 24h, show actual time ago and real count. If no recent verification, show `"আজকের তথ্য এখনও নিশ্চিত করা হয়নি"`. |
| **`components/BusinessCard.tsx`**<br>`Line 394` | `<span ...>লাইভ ভোট</span>` | Displays "Live Vote" badge even when 0 real votes have occurred. | Only render the badge if at least 1 verified user vote exists today. |
| **`components/BusinessCard.tsx`**<br>`Line 409` | `<span>আপডেট: আজ</span>` | Hardcodes "Updated: Today" for every single listing, even if imported months ago without review. | Display `business.lastVerifiedAt` formatted as date/time. If absent, display `"হালনাগাদ: অনির্ধারিত"`. |
| **`components/BusinessCard.tsx`**<br>`Lines 405–407` | `"তথ্যসূত্র: মালিকপক্ষ কর্তৃক সরাসরি নিশ্চিত"` / `"তথ্যসূত্র: মাঠপর্যায়ে তথ্য যাচাই"` | Inferred from `business.ownerVerified` which is seeded `true` on unverified mock data. | Only show "মালিকপক্ষ কর্তৃক নিশ্চিত" if `business.ownerVerified === true` and verified claim exists. |
| **`components/BusinessCard.tsx`**<br>`Lines 420–423` | `business.confidenceScore === "HIGH" ? "উচ্চ নির্ভরযোগ্য" : "যাচাইকৃত তথ্য"` | Claims unverified seed data is "High Reliability" or "Verified Data". | If unverified, display `"অযাচাইকৃত তালিকা"`. Show "উচ্চ নির্ভরযোগ্য" only if multiple real community verifications or official records exist. |
| **`components/TransitFourTabsHub.tsx`**<br>`Line 94` | `{metroStatus?.isOpen ? "🟢 ট্রেন চলাচল স্বাভাবিক..." : "🔴 মেট্রোরেল আজ বন্ধ / শিডিউলে সচল"}` | **Direct Contradiction:** States that Metro is both "closed today" (আজ বন্ধ) and "running on schedule" (শিডিউলে সচল) in the exact same label! | Disambiguate into one clear single status: `"🟢 ট্রেন চলাচল স্বাভাবিক"` during operating hours, and `"🔴 এই মুহূর্তে মেট্রো সেবা বন্ধ (খুলবে আগামীকাল সকাল ৭:১০)"` outside operating hours. |
| **`components/DhakaLiveAlertTicker.tsx`**<br>`Lines 94–97` | When closed: `"মেট্রোরেল আজ নির্ধারিত শিডিউলে চলবে • লাইভ আপডেট দেখুন"` | When closed at night or Friday morning, implies the trains are currently running on schedule. | Change to clear operating window: `"মেট্রোরেল এখন বন্ধ • পরবর্তী ট্রিপ শুরু: [সময়]"`. |
| **`app/page.tsx`**<br>`Lines 50–210` | `POPULAR_FALLBACK_LISTINGS`: hardcoded `liveStatus: { isOpen: true, status: "OPEN" }` | Hardcodes `isOpen: true` for Bashundhara City, Jamuna Future Park, New Market, etc., even if viewing at 3:00 AM or Tuesday (off-day). | Compute live status dynamically via `getBusinessStatus()` using actual `openingHours` rather than static `isOpen: true`. |
| **`app/layout.tsx`**<br>`Line 177` | `maximumScale: 1` inside `export const viewport: Viewport` | Blocks mobile pinch-to-zoom on Android/iOS, breaking accessibility for visually impaired citizens. | Remove `maximumScale: 1` to allow standard pinch-to-zoom up to 5x. |
| **`app/layout.tsx`**<br>`Lines 35–94` | `keywords: [...]` with 60+ repeated terms | Outdated SEO keyword stuffing that search engines penalize. | Remove `keywords` array from metadata. |
| **`components/DhakaLocalBusFinder.tsx`**<br>`Lines 174–189 & 207–220` | Native `<select>` elements with 100+ raw items (`DHAKA_BUS_AREAS`) | Impossible to scroll comfortably on mobile screens; lacks search filter and Banglish transliteration. | Replace with clean searchable combobox/autocomplete supporting Bangla and Banglish (e.g. typing "mirpur 10" or "মিরপুর ১০"). |
| **`lib/healthcarePricingData.ts`**<br>`Line 189` | Golden hour tip: `"সাথে সাথে ১টি অ্যাসপিরিন (Disprin 300mg) পানিতে গুলে চিবিয়ে খাওয়াতে পারেন।"` | Dangerous medical gap: omits contraindications (allergy to aspirin, bleeding disorders, gastrointestinal ulcer, hemorrhagic stroke risk). | Add explicit medical safety warning: `"সতর্কতা: অ্যাসপিরিনে অ্যালার্জি বা রক্তক্ষরণের ঝুঁকি থাকলে খাওয়াবেন না। অবিলম্বে ৯৯৯ অথবা ডাক্তারের শরণাপন্ন হোন।"`. |
| **`lib/healthcarePricingData.ts`**<br>`Line 321` | Golden hour tip: `"গলায় কাঁটা ফুটলে শক্ত ভাত চিবিয়ে খাওয়ার চেয়ে কলা খাওয়া বা জোর করে খোঁচানো থেকে বিরত থেকে..."` and `"কানে পোকা ঢুকলে কয়েক ফোঁটা অলিভ অয়েল বা সরিষার তেল দিয়ে..."` | Confusing advice; putting unsterile oil in ear with perforated eardrum can cause infection or permanent hearing damage. | Rewrite into clear numbered emergency steps: 1. Do not swallow dry rice balls or poke with fingers; 2. Sip water; 3. If foreign body in ear/throat causes acute pain, visit NIENT emergency. |
| **`app/api/notices/route.ts`**<br>`Lines 18–60` | In-memory mock notices with static `timeAgo: "১২ মিনিট আগে"`, `upvotes: 41` | Fabricated social activity. | Replace mock notices with real submissions or clear "ডেমো নোটিশ" label until real community feed is enabled. |
| **`lib/seedBusinesses.ts`**<br>`Lines 42, 69, 96, 123` | Hardcoded `ownerVerified: true` and `confidenceScore: "HIGH"` | Marks unverified businesses as verified by owner. | Set `ownerVerified: false` unless an actual verified claim exists in `db.claims`. |

---

## 5. Phase-by-Phase Execution Roadmap

```mermaid
flowchart TD
    P0["PHASE 0: AUDIT (Done)<br/>docs/REDESIGN_PLAN.md"] -->|User Approval| P1["PHASE 1: TRUST & BUG FIXES<br/>Remove fake signals, fix Metro contradiction,<br/>viewport zoom, bus autocomplete, medical cautions"]
    P1 -->|Build + Lint + Tests Passed| P2["PHASE 2: DESIGN SYSTEM & HOMEPAGE<br/>WCAG AA #047857 text, dark mode, Noto Sans Bengali,<br/>compact app-like home, 999 CTA, card redesign"]
    P2 -->|Build + Lint + Tests Passed| P3["PHASE 3: EMERGENCY MODE & SMART SEARCH<br/>/emergency screen, 999 1-tap, offline PWA,<br/>Banglish typo-tolerant search, status pins"]
    P3 -->|Build + Lint + Tests Passed| P4["PHASE 4: SEO & CIVIC GROWTH<br/>Dynamic landing pages, clean JSON-LD, dynamic OG images,<br/>district notifications, embeddable market widget"]
```

### Phase 1: Trust Signals & Bug Fixes (Next Step Upon Approval)
1. **Purge Fake Trust Signals:**
   - Update `components/BusinessCard.tsx`: remove default `confirmCount = 3`, remove `"আপডেট: আজ"` unless verified today, remove `"১৫ মিনিট আগে... নিশ্চিত করেছেন"` unless real record exists.
   - For unverified data, display `"অযাচাইকৃত তালিকা"` and `"আজকের স্থিতি এখনও নিশ্চিত করা হয়নি"`.
   - Update `lib/openingHours.ts`: if `openingHours` is empty, return `status: "UNKNOWN"`, `banglaReason: "অজানা / যাচাই করা হয়নি"`.
   - Update `app/page.tsx`: calculate live status for fallback listings via `getBusinessStatus()`.
2. **Resolve Metro Status Contradiction:**
   - In `components/TransitFourTabsHub.tsx` & `components/DhakaLiveAlertTicker.tsx`, eliminate the paradoxical `"মেট্রোরেল আজ বন্ধ / শিডিউলে সচল"`.
   - Implement single unambiguous status:
     - Operational hours: `🟢 ট্রেন চলাচল স্বাভাবিক (উত্তরা ⇋ মতিঝিল)`
     - Closed hours: `🔴 এই মুহূর্তে মেট্রোরেল বন্ধ • পরবর্তী ট্রিপ: [সময়]` with official source attribution `(উৎস: DMTCL)`.
3. **Accessibility Viewport Fix:**
   - In `app/layout.tsx`, remove `maximumScale: 1` from `viewport`.
4. **Searchable Bus Autocomplete:**
   - In `components/DhakaLocalBusFinder.tsx`, replace the two native `<select>` dropdowns with a custom combobox supporting search in Bangla (`মিরপুর`) and Banglish (`mirpur`), complete with a dedicated swap button.
5. **Rate-Limited Voting & Error Reporting:**
   - Rate limit in `BusinessCard.tsx` using `localStorage` timestamp (1 vote per device per business per 60 minutes).
   - Add a `"ভুল তথ্য জানান"` (Report Error) button on every business card that opens a streamlined modal connecting to `POST /api/reports`.
6. **Medical Advice Corrections:**
   - In `lib/healthcarePricingData.ts`, add caution lines to cardiac emergency advice regarding aspirin contraindications and 999 notification.
   - Rewrite ENT foreign body advice into clear, medically validated numbered steps.

### Phase 2: Design System & Streamlined Homepage
- Define CSS tokens for spacing, radii, shadows, and color palette (Brand Emerald with WCAG AA compliant text color `#047857`).
- Subset and preload `Noto Sans Bengali` / `Hind Siliguri`.
- Streamline homepage into a clean, compact, app-like screen:
  - Sticky search header.
  - Prominent red `🚨 জরুরি ৯৯৯` quick-action button.
  - 8 core action tiles (এখন খোলা, আমার কাছে, হাসপাতাল, ২৪/৭ ফার্মেসি, বাস রুট, মেট্রোরেল, মার্কেট ছুটি, কাঁচাবাজার).
  - Compact horizontal carousels for active listings.
  - Move long static directories to dedicated sub-pages or lazy accordions.

### Phase 3: Emergency Mode & Intelligent Search
- Dedicated `/emergency` screen with 1-tap call for 999, nearby 24/7 emergency rooms sorted by distance, ambulance dispatch numbers, and location sharing via WhatsApp/SMS.
- Advanced search with typo-tolerant Bangla/Banglish fuzzy matching, category filters, distance sorting, and an empty state that allows citizens to submit missing places.

### Phase 4: SEO, PWA & Growth Features
- Programmatic SEO landing pages for high-intent search terms (`/pharmacy/24-hours-dhaka`, `/markets-closed-today`).
- Rich Schema.org JSON-LD (`LocalBusiness`, `OpeningHoursSpecification`, `EmergencyService`).
- PWA offline caching via Service Worker.
- Embeddable "আজ কোন মার্কেট বন্ধ?" widget for third-party news sites and blogs.
- "Notify me when my district goes live" notification modal for upcoming divisions.

---

## 6. Verification & Quality Gates

Each subsequent phase will undergo:
1. `npm run build` (Next.js production build verification across all 54 routes).
2. TypeScript compilation & lint check (`npm run lint`).
3. Viewport and mobile responsiveness checks.
4. Changed file summary provided to user before requesting approval for the next phase.

---

**End of Phase 0 Audit.**  
*Awaiting your approval to proceed to Phase 1.*
