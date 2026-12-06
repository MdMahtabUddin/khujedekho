# KhujeDekho (খুঁজে দেখো) — khujedekho

> **"সঠিক সময়ে সঠিক ঠিকানায়"** — যাওয়ার আগে দেখে নিন।
> A production-quality, mobile-first civic super-app and public service platform for Bangladesh.

---

## 🌟 Key Features

1. **Real-Time Asia/Dhaka Open/Closed Engine (`lib/openingHours.ts`)**
   - Calculates exact status in Bangladesh Standard Time (`UTC+6`).
   - Supports overnight shifts (e.g., Old Dhaka kabab shops open `18:00 – 03:00`).
   - Supports multiple intervals & split shifts (e.g., lunch `12:00 – 16:00` and dinner `18:30 – 22:30`).
   - Supports Friday Jummah breaks (`12:30 PM – 2:00 PM`) and Friday afternoon opening schedules.
   - Supports 24/7 round-the-clock emergency pharmacies and eateries.
   - Supports temporary closures (e.g., building renovation) and Bangladesh holiday schedules (Eid, Pohela Boishakh, Victory Day).
   - Dynamic statuses: `OPEN`, `CLOSED`, `OPENING_SOON`, `CLOSING_SOON`, `TEMPORARILY_CLOSED`, `HOLIDAY_CLOSED`.

2. **Community Verification System**
   - One-click citizen voting: *"Is this business currently open right now?"* `[YES, IT'S OPEN 🟢]` / `[NO, IT'S CLOSED 🔴]`.
   - Reputation weighting system (regular users, trusted contributors, verified owners/admins).
   - Live social proof: *"12 people confirmed this business is open today"*, *"Last verified 18 minutes ago"*.

3. **Business Owner Claim & Management**
   - Business owners can claim their business with trade license / proof.
   - Admin approval workflow.
   - Dedicated Owner Portal (`/owner/dashboard`):
     - Edit weekly hours for each day of the week.
     - Add special notices and holiday closures.
     - Real-time visitor analytics (views, search appearances, direction clicks, phone clicks, peak days/hours).

4. **Full Admin Dashboard (`/admin`)**
   - High-level platform statistics (total listings, verified places, pending owner claims, reports).
   - Business management: Activate, Suspend, Verify, or Delete businesses.
   - Owner Claims queue: Approve or reject ownership requests.
   - Inaccurate information reports queue: Resolve or dismiss community error reports.
   - National Holiday Calendar.

5. **Search & Exploration (`/search`)**
   - Instant search across shop name, category, district, area, and address.
   - Live filters: Open Now, Closed, Category, District, Area, Verified only.
   - Sorting: Relevance, Open Now first, Verified first, Alphabetical.

6. **Bilingual Support (বাংলা + English)**
   - 1-click language switcher (`বাং | EN`).
   - Dual Bangla and English business names, categories, addresses, and status indicators.

7. **OpenStreetMap / Leaflet Maps**
   - Zero paid API dependencies.
   - Interactive OpenStreetMap integration with pin markers and one-click directions.

8. **PWA & Mobile-First**
   - Bottom mobile navigation bar (Home, Search, Nearby, Saved, Profile).
   - `manifest.json` configured for standalone mobile installation.
   - Lightweight, optimized for low-bandwidth mobile connections.

9. **SEO Optimized**
   - Dynamic meta tags, OpenGraph, and Twitter Cards.
   - `LocalBusiness` JSON-LD structured data on all business pages.
   - Auto-generated `sitemap.xml` and `robots.txt`.

---

## 🔑 Test / Demo Credentials

The database is pre-seeded with 3 roles ready for testing:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| 👑 **Administrator** | `admin@kholaache.com` | `admin123` | Full administrative control, verify businesses, approve claims, review reports |
| 🏬 **Business Owner** | `owner@aarong.com` | `owner123` | Claimed owner of **Aarong Dhanmondi**, can edit hours, special closures, analytics |
| 🙋 **Citizen Contributor** | `user@kholaache.com` | `user123` | Can vote open/closed, submit reports, suggest new businesses, save favorites |

*Note: The login page includes quick 1-click credential buttons for instant testing.*

---

## 🗄️ Pre-Seeded Bangladesh Businesses (3k+ Total)

Realistic business data spanning all divisions:
- **Dhaka**: New Market, Bashundhara City Shopping Mall, Jamuna Future Park, Aarong (Dhanmondi & Uttara), Lazz Pharma (24/7 Kalabagan), Tamanna Pharmacy (24/7 Mirpur), Bismillah Kabab (Overnight Nazira Bazar), Star Kabab & Restaurant (Dhanmondi Jummah break), Sultan's Dine (Bailey Road split hours), Agrani Bank Motijheel, Dutch-Bangla Bank Gulshan, Multiplan Computer City, Chandrima Super Market (currently under renovation), Persona Beauty Care, Meena Bazar, Agora, etc.
- **Chattogram**: Sanmar Ocean City, Mimi Super Market, Mezban Haile Aiyun, Al-Madina Pharmacy (24/7 Agrabad), Barcode Cafe, Islami Bank Agrabad.
- **Sylhet**: Al Hamra Shopping City, Pansi Restaurant (24/7 Zindabazar), Woondaal King Kebab, Popular Medical Hall (24/7).
- **Rajshahi**: Rajshahi New Market Shaheb Bazar, Chili's Restaurant, Royal Pharmacy.
- **Khulna**: Khulna New Market Shibbari, Safe Care Pharmacy (24/7), Tiger Garden Restaurant.
- **Barishal, Rangpur, Mymensingh**: Bismillah Pharmacy (Barishal), Jahaj Company Shopping Complex (Rangpur), Ganginarpar Cloth Market (Mymensingh).

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Mapping**: Leaflet & OpenStreetMap
- **Authentication**: JWT Cookies + Bcrypt password hashing
- **Data Layer**: Thread-safe persistent JSON repository (`lib/db.ts`) with Prisma Schema blueprint (`prisma/schema.prisma`)

---

## 🚀 Getting Started

### 1. Installation

```bash
cd kholaache
npm install
```

### 2. Environment Variables

Create `.env.local` (already provided):

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=kholaache-super-secret-jwt-key-dhaka-2026
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Build & Run

**Development Mode**:
```bash
npm run dev
```

**Production Mode**:
```bash
npm run build
npm run start
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` — Register a new citizen or business owner account.
- `POST /api/auth/login` — Sign in and receive session cookie.
- `GET /api/auth/me` — Get current logged-in user profile.
- `POST /api/auth/logout` — Clear session cookie.

### Businesses & Search
- `GET /api/businesses` — Search & list businesses (parameters: `q`, `category`, `division`, `district`, `area`, `openStatus`, `verified`, `sort`, `limit`).
- `POST /api/businesses` — Suggest/add a new business with opening hours.
- `GET /api/businesses/:slug` — Business detail with live status, weekly table, special hours, and community confirmations.
- `GET /api/businesses/:slug/status` — Real-time opening engine status calculation.
- `POST /api/businesses/:slug/verify` — Submit community vote (`isOpen: true/false`, optional comment).
- `POST /api/businesses/:slug/claim` — Submit ownership claim request.

### Community & Feedback
- `POST /api/reports` — Report incorrect information / closures.
- `GET /api/favorites` — Fetch user's saved businesses with live status.
- `POST /api/favorites` — Bookmark or remove a business from favorites.

### Admin & Owner
- `GET /api/admin/stats` — Dashboard counts and pending moderation queues.
- `PUT /api/admin/businesses/:id` — Update status or toggle verification.
- `DELETE /api/admin/businesses/:id` — Remove business listing.
- `PUT /api/admin/claims/:id` — Approve or reject business owner claims.
- `PUT /api/admin/reports/:id` — Resolve or dismiss error reports.
- `GET /api/owner/businesses` — Fetch businesses managed by current owner.
- `PUT /api/owner/hours` — Update weekly opening hours and add special notices.
- `GET /api/owner/analytics` — Business page views, search appearances, and click metrics.

---

## 📱 Mobile Preview & PWA

Accessing KholaAche from mobile devices renders a native-like experience with bottom navigation (`হোম`, `খুঁজুন`, `কাছাকাছি`, `পছন্দ`, `প্রোফাইল`), large touch buttons for one-click calling and directions, and instant voting.
