"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/feed", label: "Feed", icon: "dynamic_feed" },
  { href: "/publish", label: "Publish", icon: "add_circle", highlight: true },
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/leaderboard", label: "Leaderboard", icon: "leaderboard" },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Hide bottom nav on specific authentication paths if necessary
  if (pathname?.startsWith("/auth/")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-surface-container/95 backdrop-blur-lg border-t border-outline-variant h-16 flex items-center justify-around px-2 pb-safe">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        if (tab.highlight) {
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center justify-center -mt-5"
              aria-label={tab.label}
            >
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {tab.icon}
                </span>
              </div>
              <span className="text-[10px] font-medium mt-1 text-on-surface-variant">
                {tab.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center w-14 h-full transition-colors ${
              isActive
                ? "text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-medium mt-1 truncate max-w-full">
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
