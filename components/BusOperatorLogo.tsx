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

  // Default Fallback Logo
  const initial = (operatorName || operatorCode || "B").substring(0, 2).toUpperCase();
  return (
    <div
      className={`${sizeClasses} rounded-xl bg-indigo-700 text-white flex items-center justify-center font-black shadow-xs shrink-0 relative overflow-hidden border border-indigo-500 font-mono ${className}`}
    >
      <span>{initial}</span>
    </div>
  );
};
