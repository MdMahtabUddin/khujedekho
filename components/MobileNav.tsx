// components/MobileNav.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useAuth } from "./AuthContext";
import { Home, Search, MapPin, Bookmark, User, ShieldCheck, Store } from "lucide-react";

export function MobileNav() {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const { user } = useAuth();

  const navItems = [
    {
      label: t.navHome,
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: t.navSearch,
      href: "/search",
      icon: Search,
      isActive: pathname.startsWith("/search"),
    },
    {
      label: t.navNearby,
      href: "/search?openStatus=open",
      icon: MapPin,
      isActive: pathname.includes("openStatus=open"),
    },
    {
      label: t.navFavorites,
      href: "/favorites",
      icon: Bookmark,
      isActive: pathname.startsWith("/favorites"),
    },
    {
      label: user?.role === "ADMIN" ? "Admin" : user?.role === "OWNER" ? "Owner" : t.navProfile,
      href: user?.role === "ADMIN" ? "/sentu" : user?.role === "OWNER" ? "/owner/dashboard" : user ? "/favorites" : "/login",
      icon: user?.role === "ADMIN" ? ShieldCheck : user?.role === "OWNER" ? Store : User,
      isActive: pathname === "/login" || pathname === "/sentu" || pathname.startsWith("/owner"),
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95 safe-area-pb">
      <div className="grid grid-cols-5 h-16 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-1 min-h-[44px] active:scale-95 transition-all ${
                item.isActive
                  ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              <Icon className={`h-5 w-5 ${item.isActive ? "scale-110" : ""}`} />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
