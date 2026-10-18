// components/BusOperatorLogo.tsx - Ultra-crisp vector brand logos for Bangladesh Intercity Bus Operators
import React from "react";

interface BusOperatorLogoProps {
  operatorCode?: string;
  operatorName?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const BusOperatorLogo: React.FC<BusOperatorLogoProps> = ({
  operatorCode = "",
  operatorName = "",
  size = "md",
  className = "",
}) => {
  const code = (operatorCode || "").toUpperCase().trim();
  const name = operatorName.toLowerCase();

  const sizeClasses = {
    sm: "w-6 h-6 text-[10px]",
    md: "w-8 h-8 text-xs",
    lg: "w-11 h-11 text-sm",
  }[size];

  // 1. Green Line Paribahan (GL)
  if (code === "GL" || name.includes("green line") || name.includes("গ্রিন লাইন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-500 ${className}`}
        title="Green Line Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6" fill="currentColor">
          <rect width="32" height="32" rx="8" fill="#047857" />
          <path d="M6 18 C10 11, 22 10, 26 14 C22 16, 17 19, 10 21 Z" fill="#FFFFFF" />
          <path d="M10 22 L24 22" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="11" cy="22" r="2.5" fill="#15803D" stroke="#FEF08A" strokeWidth="1" />
          <circle cx="21" cy="22" r="2.5" fill="#15803D" stroke="#FEF08A" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // 2. Shohagh Paribahan (SH)
  if (code === "SH" || name.includes("shohagh") || name.includes("সোহাগ")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-blue-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-blue-600 ${className}`}
        title="Shohagh Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#1E40AF" />
          <path d="M5 16 C10 10, 22 10, 27 16 C22 22, 10 22, 5 16 Z" fill="#DC2626" />
          <path d="M10 16 L22 16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" fill="#FACC15" />
        </svg>
      </div>
    );
  }

  // 3. Hanif Enterprise (HN)
  if (code === "HN" || name.includes("hanif") || name.includes("হানিফ")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-red-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-500 ${className}`}
        title="Hanif Enterprise"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#B91C1C" />
          <path d="M8 8 L12 8 L12 14 L20 14 L20 8 L24 8 L24 24 L20 24 L20 18 L12 18 L12 24 L8 24 Z" fill="#FEF08A" />
        </svg>
      </div>
    );
  }

  // 4. Shyamoli Paribahan / NR Travels (SM / SP)
  if (code === "SM" || code === "SP" || name.includes("shyamoli") || name.includes("শ্যামলী")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-sky-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-sky-600 ${className}`}
        title="Shyamoli Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#0369A1" />
          <path d="M6 13 C12 8, 20 8, 26 13 C20 16, 12 16, 6 13 Z" fill="#38BDF8" />
          <path d="M6 19 C12 14, 20 14, 26 19 C20 22, 12 22, 6 19 Z" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 5. Ena Transport (EN)
  if (code === "EN" || name.includes("ena") || name.includes("এনা")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-orange-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-orange-500 ${className}`}
        title="Ena Transport"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#C2410C" />
          <path d="M8 9 L24 9 L24 13 L14 13 L14 15 L22 15 L22 18 L14 18 L14 20 L24 20 L24 24 L8 24 Z" fill="#FFFFFF" />
          <circle cx="24" cy="11" r="2" fill="#FACC15" />
        </svg>
      </div>
    );
  }

  // 6. Saintmartin Travels (ST)
  if (code === "ST" || name.includes("saintmartin") || name.includes("সেন্টমার্টিন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-teal-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-teal-600 ${className}`}
        title="Saintmartin Travels"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#115E59" />
          <circle cx="16" cy="12" r="5" fill="#F59E0B" />
          <path d="M6 22 C11 18, 17 18, 26 22 L26 25 L6 25 Z" fill="#2DD4BF" />
        </svg>
      </div>
    );
  }

  // 7. Desh Travels (DS)
  if (code === "DS" || name.includes("desh") || name.includes("দেশ")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-amber-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-700 ${className}`}
        title="Desh Travels"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#78350F" />
          <path d="M9 8 L18 8 C23 8, 25 11, 25 16 C25 21, 23 24, 18 24 L9 24 Z M13 11 L13 21 L17 21 C20 21, 21 19, 21 16 C21 13, 20 11, 17 11 Z" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 8. Nabil Paribahan (NB)
  if (code === "NB" || name.includes("nabil") || name.includes("নাবিল")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-purple-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-purple-700 ${className}`}
        title="Nabil Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#581C87" />
          <path d="M8 8 L13 8 L20 18 L20 8 L24 8 L24 24 L19 24 L12 14 L12 24 L8 24 Z" fill="#E9D5FF" />
          <circle cx="21" cy="9" r="1.5" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 9. London Express (LX)
  if (code === "LX" || name.includes("london") || name.includes("লন্ডন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-zinc-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-zinc-700 ${className}`}
        title="London Express"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <path d="M7 10 L12 10 L12 20 L21 20 L21 24 L7 24 Z" fill="#F59E0B" />
          <path d="M17 10 L25 18 M25 10 L17 18" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 10. Tuba Line (TB)
  if (code === "TB" || name.includes("tuba") || name.includes("তুবা")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-rose-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-rose-600 ${className}`}
        title="Tuba Line"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#9F1239" />
          <path d="M7 8 L25 8 L25 12 L18 12 L18 24 L14 24 L14 12 L7 12 Z" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 11. Sakura Paribahan (SK) - Barishal, Kuakata, Patuakhali
  if (code === "SK" || name.includes("sakura") || name.includes("সাকুরা")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-pink-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-pink-600 ${className}`}
        title="Sakura Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#9D174D" />
          <circle cx="16" cy="14" r="5" fill="#F472B6" />
          <path d="M16 6 C17 10, 22 13, 26 14 C22 15, 17 18, 16 22 C15 18, 10 15, 6 14 C10 13, 15 10, 16 6 Z" fill="#FDE047" />
          <circle cx="16" cy="14" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 12. SR Travels (SR) - Bogura, Rangpur, Dinajpur, Panchagarh
  if (code === "SR" || name.includes("sr travels") || name.includes("এসআর")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-slate-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-500 ${className}`}
        title="SR Travels"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <path d="M7 10 C7 8, 14 8, 14 11 C14 14, 7 14, 7 18 C7 21, 14 21, 14 19 M18 10 L18 21 M22 10 C25 10, 26 12, 26 15 C26 17, 24 18, 22 18 L25 21" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    );
  }

  // 13. Soudia Coach Service (SD) - Chattogram, Cox's Bazar, Bandarban, Rangamati
  if (code === "SD" || name.includes("soudia") || name.includes("সৌদিয়া") || name.includes("সৌদিয়া")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-600 ${className}`}
        title="Soudia Coach Service"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#064E3B" />
          <path d="M16 6 L20 14 L28 15 L22 21 L24 29 L16 24 L8 29 L10 21 L4 15 L12 14 Z" fill="#FBBF24" />
          <circle cx="16" cy="17" r="3" fill="#064E3B" />
        </svg>
      </div>
    );
  }

  // 14. Akota Paribahan (AK) - North Bengal, Bogura, Naogaon
  if (code === "AK" || name.includes("akota") || name.includes("একতা")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-blue-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-blue-500 ${className}`}
        title="Akota Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#1E3A8A" />
          <path d="M6 16 L26 16 M18 8 L26 16 L18 24" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="16" r="3" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 15. Unique Service (UQ) - Chattogram, Cox's Bazar, Cumilla
  if (code === "UQ" || name.includes("unique") || name.includes("ইউনিক")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-red-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-600 ${className}`}
        title="Unique Service"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#7F1D1D" />
          <path d="M8 8 L8 18 C8 22, 12 25, 16 25 C20 25, 24 22, 24 18 L24 8" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="16" cy="14" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 16. Tungipara Express (TE) - Khulna, Gopalganj, Bagerhat, Mongla
  if (code === "TE" || name.includes("tungipara") || name.includes("টুঙ্গিপাড়া") || name.includes("টুঙ্গিপাড়া")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-teal-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-teal-600 ${className}`}
        title="Tungipara Express"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#134E4A" />
          <path d="M7 9 L25 9 L25 13 L18 13 L18 23 L14 23 L14 13 L7 13 Z" fill="#2DD4BF" />
          <circle cx="21" cy="19" r="2.5" fill="#FACC15" />
        </svg>
      </div>
    );
  }

  // 17. Royal Coach (RC) - Cox's Bazar, Sylhet, Noakhali
  if (code === "RC" || name.includes("royal") || name.includes("রয়েল") || name.includes("রয়েল")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-purple-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-400 ${className}`}
        title="Royal Coach"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#3B0764" />
          <path d="M6 21 L8 12 L13 16 L16 10 L19 16 L24 12 L26 21 Z" fill="#F59E0B" />
          <circle cx="16" cy="9" r="1.5" fill="#FFFFFF" />
          <rect x="7" y="22" width="18" height="2" rx="1" fill="#FEF08A" />
        </svg>
      </div>
    );
  }

  // 18. Eagle Paribahan (EG) - Jashore, Benapole, Satkhira, Kushtia
  if (code === "EG" || name.includes("eagle") || name.includes("ঈগল")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-sky-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-sky-500 ${className}`}
        title="Eagle Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#082F49" />
          <path d="M6 14 C12 8, 20 8, 26 14 C21 16, 17 20, 16 26 C15 20, 11 16, 6 14 Z" fill="#F59E0B" />
          <circle cx="16" cy="14" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 19. Star Line Special (SL) - Feni, Noakhali, Maijdee, Sonapur
  if (code === "SL" || name.includes("star line") || name.includes("স্টার লাইন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-blue-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-400 ${className}`}
        title="Star Line Special"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#172554" />
          <path d="M16 6 L19 13 L26 13 L21 18 L23 25 L16 21 L9 25 L11 18 L6 13 L13 13 Z" fill="#FACC15" />
          <circle cx="16" cy="16" r="2" fill="#172554" />
        </svg>
      </div>
    );
  }

  // 20. BRTC Intercity AC (BR) - Bangladesh Road Transport Corporation
  if (code === "BR" || code === "BRTC" || name.includes("brtc") || name.includes("বিআরটিসি")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-500 ${className}`}
        title="BRTC Intercity"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#065F46" />
          <circle cx="16" cy="16" r="10" fill="#DC2626" />
          <path d="M16 8 L18 14 L24 14 L19 18 L21 24 L16 20 L11 24 L13 18 L8 14 L14 14 Z" fill="#FEF08A" />
        </svg>
      </div>
    );
  }

  // 21. Dolphin Line (DL) - Kuakata, Barishal, Patuakhali
  if (code === "DL" || name.includes("dolphin") || name.includes("ডলফিন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-cyan-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-cyan-500 ${className}`}
        title="Dolphin Line"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#164E63" />
          <path d="M6 18 C12 11, 20 11, 26 17 C21 17, 16 21, 10 23 Z" fill="#22D3EE" />
          <circle cx="10" cy="16" r="1.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 22. SB Super Deluxe (SB) - Kushtia, Meherpur, Chuadanga, Jashore
  if (code === "SB" || name.includes("sb super") || name.includes("এসবি")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-red-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-500 ${className}`}
        title="SB Super Deluxe"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#450A0A" />
          <path d="M8 10 C8 8, 14 8, 14 11 C14 14, 8 14, 8 18 C8 21, 14 21, 14 19 M17 10 L23 10 C25 10, 26 12, 26 14 C26 16, 24 17, 21 17 C24 17, 26 18, 26 20 C26 22, 24 23, 21 23 L17 23 Z" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }

  // 23. Grameen Travels (GM) - Rajshahi, Chapainawabganj, Natore
  if (code === "GM" || name.includes("grameen") || name.includes("গ্রামীণ") || name.includes("গ্রামীন")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-green-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-green-500 ${className}`}
        title="Grameen Travels"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#14532D" />
          <circle cx="16" cy="14" r="5" fill="#FACC15" />
          <path d="M6 24 C10 19, 22 19, 26 24 Z" fill="#22C55E" />
        </svg>
      </div>
    );
  }

  // 24. Al-Hamra Paribahan (AH) - Sylhet, Sreemangal, Sunamganj
  if (code === "AH" || name.includes("al-hamra") || name.includes("আল হামরা") || name.includes("আল-হামরা")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-500 ${className}`}
        title="Al-Hamra Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#022C22" />
          <path d="M16 7 C18 10, 18 15, 14 19 C10 23, 14 26, 17 26 C12 26, 8 21, 10 15 C11 11, 13 8, 16 7 Z" fill="#F59E0B" />
          <circle cx="21" cy="13" r="2" fill="#FEF08A" />
        </svg>
      </div>
    );
  }

  // 25. Chaklader Paribahan (CK) - Barishal, Pirojpur, Swarupkathi
  if (code === "CK" || name.includes("chaklader") || name.includes("চাকলাদার")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-teal-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-teal-500 ${className}`}
        title="Chaklader Paribahan"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#042F2E" />
          <path d="M22 11 C20 8, 14 8, 10 12 C6 16, 8 22, 13 24 C17 25, 21 23, 23 20" stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }

  // Default Fallback Logo (Highway Emerald)
  const initial = (operatorName || operatorCode || "B").substring(0, 2).toUpperCase();
  return (
    <div
      className={`${sizeClasses} rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-600 font-mono ${className}`}
    >
      <span>{initial}</span>
    </div>
  );
};
