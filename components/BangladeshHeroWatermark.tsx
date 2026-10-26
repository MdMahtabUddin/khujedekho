// components/BangladeshHeroWatermark.tsx
// Artistic Watermark Backdrop: Map of Bangladesh, 64 District Constellation, & Iconic Monuments (Sangsad Bhaban, Sriti Shoudho, Shaheed Minar)
"use client";

import React, { useId } from "react";

// Complete dataset of all 64 districts in Bangladesh with geographic layout coordinates (viewBox 0 0 1000 700)
const ALL_64_DISTRICTS = [
  // ঢাকা বিভাগ (১৩ জেলা)
  { id: "dhaka", name: "ঢাকা", x: 505, y: 350, hub: true },
  { id: "gazipur", name: "গাজীপুর", x: 505, y: 310, hub: false },
  { id: "narayanganj", name: "নারায়ণগঞ্জ", x: 525, y: 380, hub: false },
  { id: "tangail", name: "টাঙ্গাইল", x: 460, y: 280, hub: false },
  { id: "narsingdi", name: "নরসিংদী", x: 555, y: 320, hub: false },
  { id: "manikganj", name: "মানিকগঞ্জ", x: 450, y: 345, hub: false },
  { id: "munshiganj", name: "মুন্সীগঞ্জ", x: 515, y: 410, hub: false },
  { id: "faridpur", name: "ফরিদপুর", x: 425, y: 395, hub: false },
  { id: "gopalganj", name: "গোপালগঞ্জ", x: 425, y: 465, hub: false },
  { id: "madaripur", name: "মাদারীপুর", x: 470, y: 445, hub: false },
  { id: "rajbari", name: "রাজবাড়ী", x: 405, y: 360, hub: false },
  { id: "shariatpur", name: "শরীয়তপুর", x: 495, y: 455, hub: false },
  { id: "kishoreganj", name: "কিশোরগঞ্জ", x: 575, y: 260, hub: false },

  // চট্টগ্রাম বিভাগ (১১ জেলা)
  { id: "chattogram", name: "চট্টগ্রাম", x: 740, y: 510, hub: true },
  { id: "coxsbazar", name: "কক্সবাজার", x: 785, y: 615, hub: false },
  { id: "cumilla", name: "কুমিল্লা", x: 610, y: 395, hub: false },
  { id: "feni", name: "ফেনী", x: 655, y: 445, hub: false },
  { id: "brahmanbaria", name: "ব্রাহ্মণবাড়িয়া", x: 620, y: 335, hub: false },
  { id: "noakhali", name: "নোয়াখালী", x: 610, y: 490, hub: false },
  { id: "chandpur", name: "চাঁদপুর", x: 560, y: 450, hub: false },
  { id: "lakshmipur", name: "লক্ষ্মীপুর", x: 580, y: 495, hub: false },
  { id: "rangamati", name: "রাঙ্গামাটি", x: 800, y: 455, hub: false },
  { id: "khagrachhari", name: "খাগড়াছড়ি", x: 770, y: 395, hub: false },
  { id: "bandarban", name: "বান্দরবান", x: 815, y: 550, hub: false },

  // সিলেট বিভাগ (৪ জেলা)
  { id: "sylhet", name: "সিলেট", x: 740, y: 185, hub: true },
  { id: "moulvibazar", name: "মৌলভীবাজার", x: 755, y: 245, hub: false },
  { id: "habiganj", name: "হবিগঞ্জ", x: 675, y: 250, hub: false },
  { id: "sunamganj", name: "সুনামগঞ্জ", x: 665, y: 170, hub: false },

  // রাজশাহী বিভাগ (৮ জেলা)
  { id: "rajshahi", name: "রাজশাহী", x: 280, y: 300, hub: true },
  { id: "bogura", name: "বগুড়া", x: 385, y: 220, hub: false },
  { id: "pabna", name: "পাবনা", x: 350, y: 350, hub: false },
  { id: "sirajganj", name: "সিরাজগঞ্জ", x: 425, y: 285, hub: false },
  { id: "naogaon", name: "নওগাঁ", x: 295, y: 235, hub: false },
  { id: "natore", name: "নাটোর", x: 330, y: 305, hub: false },
  { id: "chapainawabganj", name: "চাঁপাইনবাবগঞ্জ", x: 230, y: 270, hub: false },
  { id: "joypurhat", name: "জয়পুরহাট", x: 340, y: 180, hub: false },

  // খুলনা বিভাগ (১০ জেলা)
  { id: "khulna", name: "খুলনা", x: 385, y: 535, hub: true },
  { id: "jashore", name: "যশোর", x: 330, y: 465, hub: false },
  { id: "satkhira", name: "সাতক্ষীরা", x: 315, y: 550, hub: false },
  { id: "bagerhat", name: "বাগেরহাট", x: 435, y: 555, hub: false },
  { id: "kushtia", name: "কুষ্টিয়া", x: 310, y: 380, hub: false },
  { id: "jhenaidah", name: "ঝিনাইদহ", x: 320, y: 425, hub: false },
  { id: "chuadanga", name: "চুয়াডাঙ্গা", x: 265, y: 410, hub: false },
  { id: "meherpur", name: "মেহেরপুর", x: 245, y: 370, hub: false },
  { id: "narail", name: "নড়াইল", x: 385, y: 475, hub: false },
  { id: "magura", name: "মাগুরা", x: 355, y: 435, hub: false },

  // বরিশাল বিভাগ (৬ জেলা)
  { id: "barishal", name: "বরিশাল", x: 485, y: 525, hub: true },
  { id: "patuakhali", name: "পটুয়াখালী", x: 495, y: 590, hub: false },
  { id: "bhola", name: "ভোলা", x: 565, y: 560, hub: false },
  { id: "pirojpur", name: "পিরোজপুর", x: 425, y: 540, hub: false },
  { id: "barguna", name: "বরগুনা", x: 450, y: 620, hub: false },
  { id: "jhalakathi", name: "ঝালকাঠি", x: 455, y: 520, hub: false },

  // রংপুর বিভাগ (৮ জেলা)
  { id: "rangpur", name: "রংপুর", x: 345, y: 130, hub: true },
  { id: "dinajpur", name: "দিনাজপুর", x: 285, y: 120, hub: false },
  { id: "gaibandha", name: "গাইবান্ধা", x: 410, y: 170, hub: false },
  { id: "kurigram", name: "কুড়িগ্রাম", x: 430, y: 110, hub: false },
  { id: "lalmonirhat", name: "লালমনিরহাট", x: 380, y: 80, hub: false },
  { id: "nilphamari", name: "নীলফামারী", x: 315, y: 80, hub: false },
  { id: "panchagarh", name: "পঞ্চগড়", x: 255, y: 40, hub: false },
  { id: "thakurgaon", name: "ঠাকুরগাঁও", x: 245, y: 85, hub: false },

  // ময়মনসিংহ বিভাগ (৪ জেলা)
  { id: "mymensingh", name: "ময়মনসিংহ", x: 505, y: 215, hub: true },
  { id: "jamalpur", name: "জামালপুর", x: 440, y: 190, hub: false },
  { id: "netrokona", name: "নেত্রকোণা", x: 575, y: 195, hub: false },
  { id: "sherpur", name: "শেরপুর", x: 475, y: 170, hub: false },
];

export function BangladeshHeroWatermark() {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle Bangladesh Map Glow Gradients */}
          <linearGradient id={`map-contour-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#0d9488" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id={`map-stroke-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.15" />
          </linearGradient>

          {/* Sriti Shoudho Gradient */}
          <linearGradient id={`sriti-monument-grad-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#0d9488" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#022c22" stopOpacity="0.05" />
          </linearGradient>

          {/* Sangsad Bhaban Gradient */}
          <linearGradient id={`sangsad-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#047857" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.2" />
          </linearGradient>

          {/* Shaheed Minar Radiant Sun Gradient */}
          <radialGradient id={`shaheed-sun-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#dc2626" stopOpacity="0.65" />
            <stop offset="80%" stopColor="#b91c1c" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0" />
          </radialGradient>

          {/* Shaheed Minar Columns */}
          <linearGradient id={`shaheed-pillar-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#334155" stopOpacity="0.1" />
          </linearGradient>

          {/* River Paths Gradient */}
          <linearGradient id={`river-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
          </linearGradient>

          {/* Radial Beacon Pulse */}
          <radialGradient id={`beacon-glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>

          {/* Fog Layer at bottom to blend with content */}
          <linearGradient id={`hero-fog-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#022c22" stopOpacity="0" />
            <stop offset="60%" stopColor="#022c22" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#021c16" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* 1. LAYER 1: Geographic Watermark Contour of Bangladesh */}
        <g className="transition-opacity duration-1000">
          {/* Bangladesh Outer Boundary Silhouette */}
          <path
            d="M 255,40 
               C 270,35 295,45 320,70
               C 340,90 380,75 410,95
               C 440,110 460,115 480,140
               C 510,165 550,175 600,185
               C 650,165 710,150 750,170
               C 780,185 810,215 790,265
               C 775,295 725,310 680,315
               C 660,335 680,380 730,410
               C 780,440 830,470 820,530
               C 810,570 840,630 810,670
               C 790,695 750,650 720,600
               C 680,560 640,545 610,560
               C 580,580 540,640 480,660
               C 440,670 410,630 380,635
               C 340,640 310,610 300,560
               C 290,520 310,480 300,430
               C 285,385 240,360 230,310
               C 220,270 240,240 270,210
               C 290,170 260,130 240,85
               Z"
            fill={`url(#map-contour-grad-${uid})`}
            stroke={`url(#map-stroke-grad-${uid})`}
            strokeWidth="1.75"
            strokeDasharray="4 2"
            className="filter drop-shadow-[0_0_15px_rgba(52,211,153,0.15)]"
          />

          {/* Major River Arteries Watermark (Padma, Jamuna, Meghna Delta) */}
          <path
            d="M 430,115 C 435,180 430,240 460,290 C 480,330 520,380 540,430 C 560,490 570,570 560,650"
            fill="none"
            stroke={`url(#river-grad-${uid})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.4"
          />
          <path
            d="M 330,345 C 380,360 450,370 490,390 C 530,410 570,470 610,560"
            fill="none"
            stroke={`url(#river-grad-${uid})`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.3"
          />
          <path
            d="M 680,180 C 670,240 640,310 610,380 C 590,430 580,480 590,560"
            fill="none"
            stroke={`url(#river-grad-${uid})`}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeOpacity="0.3"
          />

          {/* Geographic Longitude/Latitude Grid Coordinates (Subtle Watermark) */}
          <line x1="200" y1="200" x2="850" y2="200" stroke="#34d399" strokeOpacity="0.05" strokeDasharray="3 6" />
          <line x1="200" y1="350" x2="850" y2="350" stroke="#34d399" strokeOpacity="0.07" strokeDasharray="3 6" />
          <line x1="200" y1="500" x2="850" y2="500" stroke="#34d399" strokeOpacity="0.05" strokeDasharray="3 6" />
          <line x1="350" y1="50" x2="350" y2="650" stroke="#34d399" strokeOpacity="0.05" strokeDasharray="3 6" />
          <line x1="500" y1="50" x2="500" y2="650" stroke="#34d399" strokeOpacity="0.07" strokeDasharray="3 6" />
          <line x1="650" y1="50" x2="650" y2="650" stroke="#34d399" strokeOpacity="0.05" strokeDasharray="3 6" />
          <line x1="800" y1="50" x2="800" y2="650" stroke="#34d399" strokeOpacity="0.05" strokeDasharray="3 6" />
        </g>

        {/* 2. LAYER 2: 64 Districts Constellation Nodes & Typography */}
        <g className="transition-all duration-700">
          {ALL_64_DISTRICTS.map((dist) => (
            <g key={dist.id} className="group/node">
              {/* Outer Pulsing Aura for Divisional Hubs */}
              {dist.hub && (
                <circle
                  cx={dist.x}
                  cy={dist.y}
                  r="8"
                  fill="#34d399"
                  opacity="0.15"
                  className="animate-pulse"
                />
              )}

              {/* Pin Center Dot */}
              <circle
                cx={dist.x}
                cy={dist.y}
                r={dist.hub ? "2.75" : "1.6"}
                fill={dist.hub ? "#34d399" : "#6ee7b7"}
                opacity={dist.hub ? "0.85" : "0.45"}
              />

              {/* District Bangla Name Watermark Typography */}
              <text
                x={dist.x + 3.5}
                y={dist.y + 2.5}
                fontSize={dist.hub ? "9" : "7"}
                fontFamily="system-ui, -apple-system, sans-serif"
                fontWeight={dist.hub ? "800" : "500"}
                fill={dist.hub ? "#a7f3d0" : "#6ee7b7"}
                opacity={dist.hub ? "0.75" : "0.32"}
                className="select-none pointer-events-none"
              >
                {dist.name}
              </text>
            </g>
          ))}
        </g>

        {/* 3. LAYER 3: Iconic Landmarks Silhouette Panorama (Sriti Shoudho, Sangsad Bhaban, Shaheed Minar) */}
        {/* Placed at the bottom edge (Y: 480 to 700) */}
        <g className="transition-all duration-1000">
          {/* ========================================================= */}
          {/* A. LEFT: জাতীয় স্মৃতিসৌধ (National Martyrs' Monument - Savar) */}
          {/* Distinctive 7-Tier Ascending Triangular Wings */}
          {/* ========================================================= */}
          <g id="sriti-shoudho-vector" transform="translate(40, 390)">
            {/* Soft Ambient Radiance behind the Memorial Peak */}
            <circle cx="140" cy="110" r="90" fill="#34d399" opacity="0.08" filter="blur(20px)" />

            {/* Central Soaring Apex Spire (Tier 7 - The Tallest Peak) */}
            <polygon
              points="140,40 148,270 132,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />

            {/* Tier 6 Wings */}
            <polygon
              points="140,80 162,270 150,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.9"
              strokeOpacity="0.6"
            />
            <polygon
              points="140,80 118,270 130,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.9"
              strokeOpacity="0.6"
            />

            {/* Tier 5 Wings */}
            <polygon
              points="140,115 178,270 164,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <polygon
              points="140,115 102,270 116,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />

            {/* Tier 4 Wings */}
            <polygon
              points="140,150 195,270 180,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.7"
              strokeOpacity="0.45"
            />
            <polygon
              points="140,150 85,270 100,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.7"
              strokeOpacity="0.45"
            />

            {/* Tier 3 Wings */}
            <polygon
              points="140,185 212,270 197,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />
            <polygon
              points="140,185 68,270 83,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />

            {/* Tier 2 Wings */}
            <polygon
              points="140,215 228,270 214,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.5"
              strokeOpacity="0.35"
            />
            <polygon
              points="140,215 52,270 66,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.5"
              strokeOpacity="0.35"
            />

            {/* Tier 1 Wings (Widest Base) */}
            <polygon
              points="140,240 245,270 230,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.5"
              strokeOpacity="0.3"
            />
            <polygon
              points="140,240 35,270 50,270"
              fill={`url(#sriti-monument-grad-${uid})`}
              stroke="#34d399"
              strokeWidth="0.5"
              strokeOpacity="0.3"
            />

            {/* Stepped Brick Base & Water Body */}
            <rect x="25" y="270" width="230" height="4" fill="#065f46" opacity="0.6" />
            <line x1="15" y1="274" x2="265" y2="274" stroke="#34d399" strokeWidth="1" strokeOpacity="0.5" />

            {/* Architectural Water Reflection Line */}
            <polygon points="140,278 144,300 136,300" fill="#34d399" opacity="0.15" />
            <text x="140" y="292" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7" opacity="0.6">
              জাতীয় স্মৃতিসৌধ
            </text>
          </g>

          {/* ========================================================= */}
          {/* B. CENTER: জাতীয় সংসদ ভবন (Jatiya Sangsad Bhaban) */}
          {/* Louis Kahn's Monolithic Modernist Geometry */}
          {/* ========================================================= */}
          <g id="sangsad-bhaban-vector" transform="translate(360, 440)">
            {/* Center Octagonal Core / Assembly Chamber */}
            <polygon
              points="140,25 190,25 210,65 190,195 140,195 120,65"
              fill={`url(#sangsad-grad-${uid})`}
              stroke="#10b981"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />

            {/* Central High Concrete Ribbon Roof */}
            <rect x="125" y="20" width="80" height="8" rx="2" fill="#34d399" opacity="0.5" />
            <line x1="120" y1="28" x2="210" y2="28" stroke="#34d399" strokeWidth="1" strokeOpacity="0.8" />

            {/* Iconic Giant Circular Cutouts (Kahn's Architectural Signature) */}
            <circle cx="165" cy="85" r="22" fill="#022c22" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="165" cy="85" r="16" fill="#047857" opacity="0.25" />

            {/* Triangular Vent Cutout */}
            <polygon points="165,130 185,165 145,165" fill="#022c22" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.75" />

            {/* Left Flanking Cylindrical Block */}
            <rect x="40" y="65" width="70" height="130" rx="3" fill="#064e3b" opacity="0.4" stroke="#10b981" strokeWidth="1" strokeOpacity="0.5" />
            {/* Left Circular Port */}
            <circle cx="75" cy="115" r="16" fill="#022c22" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.7" />
            <polygon points="75,145 90,175 60,175" fill="#022c22" stroke="#34d399" strokeWidth="0.8" strokeOpacity="0.5" />

            {/* Far Left Stepped Wing */}
            <rect x="0" y="100" width="35" height="95" rx="2" fill="#047857" opacity="0.3" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
            <circle cx="18" cy="140" r="9" fill="#022c22" stroke="#34d399" strokeWidth="1" strokeOpacity="0.6" />

            {/* Right Flanking Cylindrical Block */}
            <rect x="220" y="65" width="70" height="130" rx="3" fill="#064e3b" opacity="0.4" stroke="#10b981" strokeWidth="1" strokeOpacity="0.5" />
            {/* Right Circular Port */}
            <circle cx="255" cy="115" r="16" fill="#022c22" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.7" />
            <polygon points="255,145 270,175 240,175" fill="#022c22" stroke="#34d399" strokeWidth="0.8" strokeOpacity="0.5" />

            {/* Far Right Stepped Wing */}
            <rect x="295" y="100" width="35" height="95" rx="2" fill="#047857" opacity="0.3" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.4" />
            <circle cx="312" cy="140" r="9" fill="#022c22" stroke="#34d399" strokeWidth="1" strokeOpacity="0.6" />

            {/* Crescent Lake Plinth (ক্রিসেন্ট লেক ওয়াটারফ্রন্ট) */}
            <rect x="-10" y="195" width="350" height="6" fill="#065f46" opacity="0.8" />
            <line x1="-20" y1="202" x2="360" y2="202" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.6" />

            <text x="165" y="218" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7" opacity="0.6">
              জাতীয় সংসদ ভবন
            </text>
          </g>

          {/* ========================================================= */}
          {/* C. RIGHT: কেন্দ্রীয় শহীদ মিনার (Central Shaheed Minar) */}
          {/* Tilted Center Column, Stepped Columns & Radiant Red Sun */}
          {/* ========================================================= */}
          <g id="shaheed-minar-vector" transform="translate(740, 420)">
            {/* Radiant Red Sun Disc (রক্তিম সূর্য) Rising Behind Pylons */}
            <circle
              cx="110"
              cy="105"
              r="48"
              fill={`url(#shaheed-sun-${uid})`}
              className="animate-pulse"
              style={{ animationDuration: "4s" }}
            />

            {/* Stepped Central Vertical Column (Center Pylon Tilted Forward) */}
            <polygon
              points="102,40 118,40 122,215 98,215"
              fill={`url(#shaheed-pillar-${uid})`}
              stroke="#f8fafc"
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            {/* Top Forward Cantilever / Canopy Head */}
            <polygon
              points="92,40 128,40 124,55 96,55"
              fill="#f8fafc"
              opacity="0.85"
            />

            {/* Left Inner Pylon */}
            <polygon
              points="78,75 90,75 92,215 76,215"
              fill={`url(#shaheed-pillar-${uid})`}
              stroke="#f8fafc"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <polygon points="72,75 96,75 94,85 74,85" fill="#f8fafc" opacity="0.75" />

            {/* Left Outer Pylon */}
            <polygon
              points="52,105 64,105 66,215 50,215"
              fill={`url(#shaheed-pillar-${uid})`}
              stroke="#f8fafc"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <polygon points="48,105 68,105 66,113 50,113" fill="#f8fafc" opacity="0.65" />

            {/* Right Inner Pylon */}
            <polygon
              points="130,75 142,75 144,215 128,215"
              fill={`url(#shaheed-pillar-${uid})`}
              stroke="#f8fafc"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <polygon points="124,75 148,75 146,85 126,85" fill="#f8fafc" opacity="0.75" />

            {/* Right Outer Pylon */}
            <polygon
              points="156,105 168,105 170,215 154,215"
              fill={`url(#shaheed-pillar-${uid})`}
              stroke="#f8fafc"
              strokeWidth="0.8"
              strokeOpacity="0.5"
            />
            <polygon points="152,105 172,105 170,113 154,113" fill="#f8fafc" opacity="0.65" />

            {/* Red Altar Stepped Podium Base (বেদী) */}
            <polygon
              points="30,215 190,215 200,225 20,225"
              fill="#dc2626"
              opacity="0.7"
              stroke="#ef4444"
              strokeWidth="1"
              strokeOpacity="0.75"
            />
            <rect x="10" y="225" width="200" height="4" fill="#991b1b" opacity="0.8" />
            <line x1="0" y1="229" x2="220" y2="229" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.5" />

            <text x="110" y="244" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fca5a5" opacity="0.7">
              কেন্দ্রীয় শহীদ মিনার
            </text>
          </g>
        </g>

        {/* 4. LAYER 4: Atmospheric Base Fog & Vignette to guarantee pristine foreground contrast */}
        <rect x="0" y="320" width="1000" height="380" fill={`url(#hero-fog-${uid})`} />
      </svg>
    </div>
  );
}
