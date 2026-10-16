// components/AirlineLogo.tsx - Ultra-crisp vector brand logos for Bangladesh & International Carriers
import React from "react";

interface AirlineLogoProps {
  airlineCode: string;
  airlineName?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const AirlineLogo: React.FC<AirlineLogoProps> = ({
  airlineCode,
  airlineName = "",
  size = "md",
  className = "",
}) => {
  const code = (airlineCode || "").toUpperCase().trim();
  const name = airlineName.toLowerCase();

  const sizeClasses = {
    sm: "w-6 h-6 text-[10px]",
    md: "w-8 h-8 text-xs",
    lg: "w-11 h-11 text-sm",
  }[size];

  // 1. Biman Bangladesh Airlines (BG)
  if (code === "BG" || name.includes("biman")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-600 ${className}`}
        title="Biman Bangladesh Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6" fill="currentColor">
          <circle cx="16" cy="16" r="14" fill="#047857" />
          <circle cx="16" cy="16" r="6" fill="#DC2626" />
          <path
            d="M8 17 C12 11, 20 10, 26 13 C22 15, 17 18, 11 21 Z"
            fill="#FFFFFF"
          />
          <path
            d="M14 9 C18 12, 23 15, 27 18"
            stroke="#FDE047"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // 2. US-Bangla Airlines (BS)
  if (code === "BS" || name.includes("us-bangla")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-sky-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-sky-500 ${className}`}
        title="US-Bangla Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#0284C7" />
          <path
            d="M6 22 L14 10 L18 10 L12 22 Z"
            fill="#FFFFFF"
          />
          <path
            d="M14 22 L22 10 L26 10 L20 22 Z"
            fill="#F59E0B"
          />
          <circle cx="21" cy="9" r="2.5" fill="#EF4444" />
        </svg>
      </div>
    );
  }

  // 3. NOVOAIR (VQ)
  if (code === "VQ" || name.includes("novoair")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-amber-600 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-400 ${className}`}
        title="NOVOAIR"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#D97706" />
          <circle cx="16" cy="16" r="10" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <path d="M11 21 L16 11 L21 21 Z" fill="#FDE047" />
          <circle cx="16" cy="16" r="3" fill="#B45309" />
        </svg>
      </div>
    );
  }

  // 4. Air Astra (2A)
  if (code === "2A" || name.includes("air astra")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-yellow-500 text-zinc-950 flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-yellow-300 ${className}`}
        title="Air Astra"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#EAB308" />
          <path
            d="M16 6 L19 13 L26 16 L19 19 L16 26 L13 19 L6 16 L13 13 Z"
            fill="#18181B"
          />
          <circle cx="16" cy="16" r="3" fill="#EAB308" />
        </svg>
      </div>
    );
  }

  // 5. Emirates (EK)
  if (code === "EK" || name.includes("emirates")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-rose-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-rose-500 ${className}`}
        title="Emirates"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#BE123C" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="900"
            fontFamily="sans-serif"
            letterSpacing="0.5"
          >
            EK
          </text>
          <path d="M7 8 H25" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 6. Qatar Airways (QR)
  if (code === "QR" || name.includes("qatar")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-purple-950 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-purple-800 ${className}`}
        title="Qatar Airways"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#581C87" />
          <circle cx="16" cy="16" r="10" fill="#7E22CE" />
          <path
            d="M12 11 L16 19 L20 11 M14 22 H18"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // 7. Saudia (SV)
  if (code === "SV" || name.includes("saudia")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-950 text-amber-300 flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-700 ${className}`}
        title="Saudia"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#064E3B" />
          <path
            d="M16 8 V20 M12 12 H20 M10 22 C14 18, 18 18, 22 22"
            stroke="#FDE047"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // 8. Singapore Airlines (SQ)
  if (code === "SQ" || name.includes("singapore")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-blue-950 text-amber-300 flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-blue-800 ${className}`}
        title="Singapore Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#172554" />
          <path
            d="M8 19 L16 10 L24 19 L20 19 L16 14 L12 19 Z"
            fill="#F59E0B"
          />
          <path d="M16 14 V24" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 9. Kuwait Airways (KU)
  if (code === "KU" || name.includes("kuwait")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-cyan-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-cyan-600 ${className}`}
        title="Kuwait Airways"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#164E63" />
          <path
            d="M8 20 C13 13, 19 13, 24 16 C20 18, 16 20, 10 22 Z"
            fill="#38BDF8"
          />
          <circle cx="16" cy="11" r="2.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 10. Air Arabia (G9)
  if (code === "G9" || name.includes("air arabia")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-red-600 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-400 ${className}`}
        title="Air Arabia"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#DC2626" />
          <path
            d="M10 20 C14 12, 20 11, 24 14 C21 16, 17 18, 12 21 Z"
            fill="#FFFFFF"
          />
          <circle cx="20" cy="12" r="2" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  // 11. Malaysia Airlines (MH)
  if (code === "MH" || name.includes("malaysia")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-blue-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-blue-600 ${className}`}
        title="Malaysia Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#1E40AF" />
          <path
            d="M16 7 L23 18 L19 18 L16 13 L13 18 L9 18 Z"
            fill="#EF4444"
          />
          <circle cx="16" cy="22" r="2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 12. Gulf Air (GF)
  if (code === "GF" || name.includes("gulf")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-amber-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-amber-600 ${className}`}
        title="Gulf Air"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#78350F" />
          <path
            d="M10 18 C14 10, 20 9, 24 12 C20 15, 16 18, 11 20 Z"
            fill="#F59E0B"
          />
          <circle cx="18" cy="10" r="2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  // 13. IndiGo (6E)
  if (code === "6E" || name.includes("indigo")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-indigo-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-indigo-500 ${className}`}
        title="IndiGo"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#4338CA" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            6E
          </text>
        </svg>
      </div>
    );
  }

  // 14. Jazeera Airways (J9)
  if (code === "J9" || name.includes("jazeera")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-cyan-600 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-cyan-400 ${className}`}
        title="Jazeera Airways"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#0891B2" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            J9
          </text>
        </svg>
      </div>
    );
  }

  // 15. SriLankan Airlines (UL)
  if (code === "UL" || name.includes("srilankan")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-teal-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-teal-600 ${className}`}
        title="SriLankan Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#115E59" />
          <path
            d="M10 21 C15 12, 22 11, 25 15 C21 17, 16 19, 11 21 Z"
            fill="#2DD4BF"
          />
          <circle cx="21" cy="12" r="2.5" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  // 16. Thai Airways (TG)
  if (code === "TG" || name.includes("thai")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-purple-800 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-purple-600 ${className}`}
        title="Thai Airways"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#6B21A8" />
          <path
            d="M10 20 C14 12, 21 11, 24 15 C21 17, 16 19, 11 21 Z"
            fill="#F59E0B"
          />
          <circle cx="19" cy="12" r="2" fill="#E879F9" />
        </svg>
      </div>
    );
  }

  // 17. Flydubai (FZ)
  if (code === "FZ" || name.includes("flydubai")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-orange-600 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-orange-400 ${className}`}
        title="Flydubai"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#EA580C" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            FZ
          </text>
        </svg>
      </div>
    );
  }

  // 18. Turkish Airlines (TK)
  if (code === "TK" || name.includes("turkish")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-red-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-red-500 ${className}`}
        title="Turkish Airlines"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#B91C1C" />
          <circle cx="16" cy="16" r="9" fill="#FFFFFF" />
          <path
            d="M12 16 C14 13, 18 13, 20 15 C18 17, 15 18, 12 16 Z"
            fill="#B91C1C"
          />
        </svg>
      </div>
    );
  }

  // 19. Cathay Pacific (CX)
  if (code === "CX" || name.includes("cathay")) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-emerald-900 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-emerald-700 ${className}`}
        title="Cathay Pacific"
      >
        <svg viewBox="0 0 32 32" className="w-5/6 h-5/6">
          <rect width="32" height="32" rx="8" fill="#064E3B" />
          <path
            d="M8 18 C14 11, 21 11, 25 15 C21 17, 16 18, 9 20 Z"
            fill="#34D399"
          />
        </svg>
      </div>
    );
  }

  // Default / Generic Carrier
  return (
    <div
      className={`${sizeClasses} rounded-xl bg-sky-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-sky-500 ${className}`}
      title={airlineName || airlineCode}
    >
      <span className="font-mono font-black">{code.slice(0, 2) || "FL"}</span>
    </div>
  );
};
